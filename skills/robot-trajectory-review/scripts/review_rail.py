"""Validate workshop rail.py logs and match fixed/feedback runs. Standard library, no simulation."""
import argparse
from collections import defaultdict
import json
import math
from pathlib import Path
import sys

FIELDS=('t','center','tip','target','gap')
DX={'push20':20,'push60':60,'stop':0}
TOL=15

def check(ok,msg):
    if not ok: raise ValueError(msg)
def finite(v):
    return type(v) in (float,int) and abs(v)<1e12 and math.isfinite(v)
def close(a,b):
    return abs(a-b)<0.0021
def state(v,where):
    check(isinstance(v,dict) and all(finite(v.get(k)) for k in FIELDS),where+' invalid state')
    check(v['t']>=0 and close(v['target']-v['center'],v['gap']),where+' time/gap mismatch')
def same(x,y):
    return all(close(x[k],y[k]) for k in FIELDS)
def inspect(r,ref,steps=False):
    check(isinstance(r,dict),'expected object')
    for k in ('case','mode','reason'):
        check(isinstance(r.get(k),str) and r[k].strip(),'missing '+k)
    seq=r.get('steps')
    check(isinstance(seq,list) and 1<=len(seq)<=11,'expected 1..11 steps with stop')
    check(r['reason'] in ('stop','budget','limit'),'unknown reason')
    check(type(r.get('success')) is bool,'missing success flag')
    damp=r.get('damping')
    check(damp is None or finite(damp) and damp>=0,'invalid damping')
    changes=[]; flags=[]; prev=None; over=[]; times=[]
    for i,s in enumerate(seq,1):
        pos='step '+str(i)+' '
        check(isinstance(s,dict),pos+'expected object')
        a=s.get('before'); b=s.get('after'); act=s.get('tool')
        state(a,pos+'before');state(b,pos+'after')
        if prev is not None: check(same(prev,a),pos+'discontinuous states')
        check(isinstance(act,str) and act in DX,pos+'unknown tool')
        dx=DX[act]
        check((dx==0)==(i==len(seq)),pos+'missing or nonterminal stop')
        check(close(b['tip']-a['tip'],dx) and b['tip']<=480.001,pos+'tip mismatch or limit')
        check(close(b['t']-a['t'],dx/200+.3 if dx else 0),pos+'time mismatch')
        if dx==0: check(same(a,b),pos+'stop changed state')
        ms=s.get('plan_ms')
        if ms is not None:
            check(finite(ms) and ms>=0,pos+'invalid plan_ms')
            times.append(ms)
        if not close(a['target'],b['target']):
            changes.append([i,b['t'],a['target'],b['target']])
        if b['gap'] < -TOL:
            over.append(i)
        if dx and b['tip']<a['center']-32-.0021 and b['center']>a['center']+.0021:
            flags.append({'step':i,'tip_after':b['tip'],'left_edge_before':round(a['center']-32,3),
                         'block_dx':round(b['center']-a['center'],3),'dt':round(b['t']-a['t'],3)})
        if b['center']<a['center']-.0021: raise ValueError(pos+'reverse motion: check protocol')
        prev=b
    start=seq[0]['before']; end=r.get('final')
    state(end,'final')
    check(same(end,prev),'final inconsistent with stop')
    if r['reason']=='budget': check(len(seq)==11,'budget before push 10')
    if r['reason']=='limit':
        check(len(seq)<11 and end['tip']+60>480,'no possible push could have triggered limit')
    expected=abs(end['gap'])<=TOL and r['reason']=='stop'
    check(expected==r['success'],'success mismatch: computed '+str(expected))
    after_last_change=changes[-1][0] if changes else 0
    irreversible=next((n for n in over if n>=after_last_change),None)
    item=dict(ref=ref,case=r['case'],mode=r['mode'],damping=damp,start=start,
              target_changes=changes,action_count=len(seq),terminal_step=len(seq),reason=r['reason'],
              final=end,success=expected,first_overshoot=over[0] if over else None,
              overshoot_after_final_target=irreversible,check_coasting=flags,plan_ms_count=len(times))
    if steps:item['steps']=seq
    # Same visible configuration only. No pairing across unknown environment metadata.
    ids={k:r[k] for k in ('seed','pair_id','trial_id','init_state_id','scenario_id','env_version') if k in r}
    config=[r['case'],damp,[start[k] for k in FIELDS],changes,ids]
    key=json.dumps(config,sort_keys=True,ensure_ascii=False,allow_nan=False)
    return key,item

def compare(a,b):
    first_obs=first_action=first_out=None
    for i,(x,y) in enumerate(zip(a['steps'],b['steps']),1):
        if not same(x['before'],y['before']) and not first_obs:first_obs=i
        if not same(x['after'],y['after']) and not first_out:first_out=i
        if x['tool']!=y['tool'] and not first_action:
            first_action=dict(step=i,at=[x['before']['t'],y['before']['t']],
                              fixed=x['tool'],feedback=y['tool'],same_before=same(x['before'],y['before']))
    return dict(fixed=a['ref'],feedback=b['ref'],first_action_difference=first_action,
                first_before_difference=first_obs,first_after_difference=first_out,
                result=('both_pass' if a['success'] else 'recovered') if b['success'] else
                       ('regressed' if a['success'] else 'both_fail'))

def analyze(records,steps=False):
    output=dict(runs=[],pairs=[],unpaired=[],invalid=[])
    groups=defaultdict(list)
    for ref,r in records:
        try:
            key,item=inspect(r,ref,True)
            output['runs'].append(item)
            groups[key].append(item)
        except (ValueError,TypeError) as exc:
            output['invalid'].append([ref,str(exc)])
    for group in groups.values():
        by_mode={r['mode']:r for r in group}
        if len(group)==2 and set(by_mode)=={'fixed','feedback'} and group[0]['damping'] is not None:
            output['pairs'].append(compare(by_mode['fixed'],by_mode['feedback']))
        else: output['unpaired'].append([r['ref'] for r in group])
    if not steps:
        for r in output['runs']:r.pop('steps')
    return output

def reject_constant(value):
    raise ValueError('non-finite value: '+value)

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('paths',type=Path,nargs='+')
    p.add_argument('--steps',action='store_true')
    args=p.parse_args()
    items=[];bad=[]
    for n,path in enumerate(args.paths,1):
        label=str(n)+':'+path.name
        try:
            raw=json.loads(path.read_text(encoding='utf-8-sig'),parse_constant=reject_constant)
            if isinstance(raw,dict):raw=[raw]
            check(isinstance(raw,list) and raw,'expected nonempty array or single run')
            items.extend((label+'#'+str(i),r) for i,r in enumerate(raw,1))
        except (OSError,ValueError,RecursionError) as exc:bad.append([label,str(exc)])
    out=analyze(items,args.steps)
    out['invalid'].extend(bad)
    print(json.dumps(out,ensure_ascii=False,allow_nan=False,indent=2))
    return 1 if out['invalid'] else 0

if __name__=='__main__':
    sys.exit(main())
