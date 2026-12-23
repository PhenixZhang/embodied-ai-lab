"""Replay a workshop push and a matched-duration hold on CPU. Reads only JSON."""
import argparse
from copy import deepcopy
import json
from pathlib import Path
import sys
from review_rail import DX, check, close, inspect, reject_constant

# Same 1-DOF scene as PhenixZhang/embodied-ai-lab rail-lab.zip, revision b89886b.
# Fixed XML, no imported project files or user-provided assets.
SCENE = """
<mujoco model="rail">
 <option timestep=".001" gravity="0 0 0"/>
 <worldbody>
  <body name="pusher" mocap="true" pos="-.044 0 0">
    <geom type="box" size=".012 .03 .03" solref=".004 1"/>
  </body>
  <body name="block">
    <joint type="slide" axis="1 0 0" damping="{damping}"/>
    <geom type="box" size=".032 .032 .032" mass=".1" solref=".004 1"/>
  </body>
 </worldbody>
</mujoco>"""

def trial(mj, record, step):
    check(mj.__version__ == '3.3.7', 'requires workshop version mujoco==3.3.7')
    _, run = inspect(record, 'input', True)
    check(1 <= step < len(run['steps']), 'select a push, counting from 1')
    check(run['damping'] in (4, 0.32), 'unknown workshop damping')
    m = mj.MjModel.from_xml_string(SCENE.format(damping=run['damping']))
    d = mj.MjData(m)
    mj.mj_forward(m, d)
    selected = run['steps'][step-1]
    target = selected['after']['target']  # Replay exogenous goal at this step's end.

    def match(state, expected):
        for value, key in [(state.time,'t'), (state.qpos[0]*1000,'center'),
                           (state.mocap_pos[0,0]*1000+12,'tip')]:
            check(close(value,expected[key]), 'replay mismatch in '+key+'; do not infer causality')

    def advance(state, dx, duration):
        origin = float(state.mocap_pos[0,0])
        count = 0
        for tick in range(1,duration+1):
            state.mocap_pos[0,0] = origin + min(tick,5*dx)*0.0002
            mj.mj_step(m,state)
            count += int(state.ncon > 0)
        return count

    def observe(state):
        center = float(state.qpos[0]*1000)
        return dict(t_s=round(state.time,3), center_mm=round(center,6),
                    velocity_mm_s=round(float(state.qvel[0]*1000),6),
                    gap_mm=round(target-center,6), in_band=abs(target-center)<=15)

    for s in run['steps'][:step-1]:
        match(d,s['before'])
        dx = DX[s['tool']]
        advance(d,dx,dx*5+300)
        match(d,s['after'])
    match(d,selected['before'])
    dx = DX[selected['tool']]
    duration = dx*5+300
    result = dict(mujoco=mj.__version__, step=step, tool=selected['tool'],
                  duration_ms=duration, target_at_end_mm=target,
                  start_velocity_mm_s=round(float(d.qvel[0]*1000),6))
    for label, delta in [('action',dx), ('hold',0)]:
        state = deepcopy(d)
        n = advance(state,delta,duration)
        if label == 'action':
            match(state,selected['after'])
        end = observe(state)
        advance(state,0,1000)
        result[label] = dict(contact_samples_1ms=n, end=end, after_1s=observe(state))
    return result

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('json_path', type=Path)
    p.add_argument('--run', type=int, required=True, help='1-based record within this file')
    p.add_argument('--step', type=int, required=True, help='1-based push in the record')
    a = p.parse_args()
    try:
        import mujoco
        raw = json.loads(a.json_path.read_text(encoding='utf-8-sig'), parse_constant=reject_constant)
        if isinstance(raw,dict):
            raw = [raw]
        check(isinstance(raw,list) and 1<=a.run<=len(raw),'run number out of range')
        result = trial(mujoco,raw[a.run-1],a.step)
        result.update(file=a.json_path.name, run=a.run)
        print(json.dumps(result,ensure_ascii=False,indent=2,allow_nan=False))
    except (ImportError,ValueError,OSError,RuntimeError,RecursionError,TypeError) as e:
        sys.exit(str(e))

if __name__ == '__main__':
    main()
