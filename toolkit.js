
// Each workbench is mounted once per page load. Temporary experiment inputs never leave the tab.
const kitList=[
 ['camera','像素定位','从图像像素到机械臂坐标','在模拟俯视图上选一个点，调整深度和相机朝向，观察同一像素在基座坐标系中的位置。','相机 内参 外参 坐标变换 深度 calibration RGB-D 视觉 grounding',[3],
 '<path d="M3 9V4h5m8 0h5v5m0 6v5h-5M8 20H3v-5"/><circle cx="12" cy="12" r="4"/><path d="M12 11v2m-1-1h2"/>',
 ['OpenCV · 针孔相机模型','https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html'],['Modern Robotics · 齐次变换','https://modernrobotics.northwestern.edu/nu-gm-book-resource/3-3-1-homogeneous-transformation-matrices/']],
 ['action','动作解码','看懂 VLA 输出的动作块','粘贴一个七维向量或整段动作，查看每一维对应的位移、旋转与夹爪指令。','VLA action chunk 动作块 归一化 反归一化 denormalization 7D 夹爪 控制频率',[9,10],
 '<path d="M3 6h5m4 0h9M3 12h11m4 0h3M3 18h3m4 0h11"/><circle cx="10" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
 ['OpenVLA · 动作解码源码','https://github.com/openvla/openvla/blob/main/prismatic/extern/hf/modeling_prismatic.py'],['SmolVLA · 权重配置','https://huggingface.co/lerobot/smolvla_libero/blob/main/config.json']],
 ['agent','工具调用','调试一次 Agent 决策','让模型或自己选择下一步工具。执行前校验 JSON 和观测版本，执行后由环境独立判断结果。','LLM function calling JSON 技能白名单 状态 工具 重规划 记忆 Harness',[6,7,8,12],
 '<path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16"/>',
 ['SayCan · 技能可行性','https://arxiv.org/abs/2204.01691'],['Inner Monologue · 环境反馈','https://arxiv.org/abs/2207.05608']],
 ['trace','轨迹诊断','定位任务从哪一步开始偏离','载入工坊的 MuJoCo 轨迹或本机实验日志，逐步查看真实位移、目标变化和模型耗时。','trace 轨迹 JSON MuJoCo 失败分析 日志 回放 排障 延迟 P95',[4,8,15],
 '<path d="M2 12h5l3-8 4 16 3-8h5"/>',
 ['MuJoCo · Python 接口','https://mujoco.readthedocs.io/en/3.3.7/python.html'],['LeRobot · 在线数据集查看器','https://huggingface.co/spaces/lerobot/visualize_dataset']],
 ['eval','A/B 评测','两版策略差在哪里？','输入相同初态下的逐局结果，找出新救回的任务和新引入的失败，量化成功率的不确定性。','配对 评测 置信区间 回归 Wilson 成功率 A/B CSV LIBERO',[14,16],
 '<path d="M3 3v18h18M7 16V9m6 7V5m6 11v-4"/>',
 ['NIST · Wilson 区间','https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm'],['LeRobot · 配对实验讨论','https://github.com/huggingface/lerobot/issues/4614']],
 ['quiz','算法自测','检查决策、训练与评测假设','从你的熟悉领域出发，判断一个工程方案是否成立。答完可复习错题，或回到对应课程。','自测 闪卡 术语 社招 面试 转岗 迁移 记忆 VLA 强化学习',[0,2,17],
 '<path d="m2 9 10-5 10 5-10 5zM6 12v5q6 5 12 0v-5M22 9v7"/>',
 ['Gemini Robotics-ER · 完成检测','https://deepmind.google/blog/gemini-robotics-er-1-6/'],['LIBERO-Plus · 鲁棒性','https://arxiv.org/abs/2510.13626']]
].map(([key,label,title,sub,keywords,lessonIds,path,...links])=>({key,label,title,sub,keywords,lessonIds,path,links}))
const benchCache=new Map()
const benchMeta=key=>kitList.find(t=>t.key===key)||kitList[0]
const benchURL=key=>'#tools/'+key
function benchIcon(t,i){return `<span class="benchIcon a${i}"><svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${t.path}</svg></span>`}
function benchSearch(q){
 if(!q)return ''
 const hits=kitList.filter(t=>matches([t.label,t.title,t.sub,t.keywords,'站内练习'].join(' '),q))
 return hits.length?`<h3>站内练习</h3>${hits.map(t=>`<a href="${benchURL(t.key)}" class="lessonLink">${benchIcon(t,kitList.indexOf(t))}${t.label} · ${t.title}</a>`).join('')}`:''
}
function relatedBench(i){
 return kitList.filter(t=>t.lessonIds.includes(i)).map(t=>`<a href="${benchURL(t.key)}">${t.label}练习</a>`).join('')
}
function toolkit(){
 const t=benchMeta(location.hash.split('/')[1])
 return `<div class="kit"><div class="benchHead"><div><a href="#lab" class="original">实战工坊</a><h1>站内练习</h1></div><div class="localNotice">${icon('box',17)}在浏览器本地计算，输入不会上传</div></div>
 <div class="benchMenu" aria-label="切换练习">${kitList.map((u,i)=>`<a class="a${i}" href="${benchURL(u.key)}" ${t===u?'aria-current="page"':''}>${benchIcon(u,i)}${u.label}</a>`).join('')}</div>
 <article class="panel bench" id="benchHost"></article>
 <section class="panel benchRelated"><div><h3>相关课程</h3>${t.lessonIds.map(i=>lessonLink(lessons[i])).join('')}</div><div><h3>技术文档与原文</h3>${t.links.map(([name,url])=>`<a href="${url}" class="lessonLink" rel="noopener noreferrer" target="_blank">${icon('link',18)}${name}</a>`).join('')}</div></section></div>`
}
function mountBench(){
 const t=benchMeta(location.hash.split('/')[1])
 const host=$('#benchHost')
 document.title=t.label+' · 站内练习 · 具身研习所'
 if(!benchCache.has(t.key)){
  const root=document.createElement('div')
  root.innerHTML=`<div class="benchTitle"><h2>${t.title}</h2><button class="muted" data-reset>${icon('refresh',16)}重置</button></div><p class="benchDesc">${t.sub}</p><div class="benchContent"></div>`
  host.append(root)
  const box=root.querySelector('.benchContent')
  root.querySelector('[data-reset]').onclick=()=>{benchCache.delete(t.key);host.replaceChildren();mountBench();notify('已恢复示例')}
  ;({camera:cameraBench,action:actionBench,agent:agentBench,trace:traceBench,eval:evalBench,quiz:quizBench})[t.key](box,t)
  benchCache.set(t.key,root)
 }else host.append(benchCache.get(t.key))
}
const fnum=(v,n=2)=>Number(v.toFixed(n)).toString()
const symbol=(n,d=1)=>(n>0?'+':'')+fnum(n,d)
const asNumber=(el,lo,hi)=>{const x=el.valueAsNumber;if(!Number.isFinite(x)||x<lo||x>hi)throw Error(`${el.getAttribute('aria-label')} 需在 ${lo} 到 ${hi} 之间`);return x}
function benchNum(id,name,v,lo,hi,unit=''){
 return `<label class="benchField"><span>${name}</span><span><input type="number" min="${lo}" max="${hi}" step="any" aria-label="${name}" id="${id}" value="${v}"><small>${unit}</small></span></label>`
}
const benchResult=(name,value,unit='')=>`<div><small>${name}</small><b>${value} <em>${unit}</em></b></div>`
function benchData(name,text,kind='text/plain'){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([text],{type:kind+';charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1200)
}
async function benchCopy(s){
 try{await navigator.clipboard.writeText(s);notify('已复制')}
 catch{pop('复制内容',`<textarea class="fallbackCopy" aria-label="待复制内容" readonly>${esc(s)}</textarea>`);$('.fallbackCopy').select()}
}
function benchNote(t,text){
 const i=t.lessonIds[0],section=`【${t.label}】\n${text}`
 if(state.notes[i]?.includes(section)){notify('这条记录已在课程笔记中');return}
 state.notes[i]=[state.notes[i],section].filter(Boolean).join('\n\n')
 persist();notify(`已追加到第 ${i+1} 节课笔记`)
}
function benchButtons(copy,save='写入笔记'){
 return `<div class="benchBtns"><button class="primary" data-clip>${icon('copy',16)}${copy}</button><button class="secondary" data-memo>${icon('note',16)}${save}</button></div>`
}
// R_base_cam = R_z(yaw) diag(1,-1,-1), column vectors, translation in millimetres.
function projection({u,v,z,fx,fy,cx,cy,yaw,tx,ty,tz}){
 const x=(u-cx)*z/fx,y=(v-cy)*z/fy,r=yaw*Math.PI/180,c=Math.cos(r),s=Math.sin(r)
 return {cam:[x,y,z],base:[tx+c*x+s*y,ty+s*x-c*y,tz-z]}
}
function cameraBench(box,t){
 const points=[[430,126,'橙色方块'],[200,238,'蓝色圆柱'],[320,180,'画面中心']]
 const g=(id)=>box.querySelector('#'+id)
 box.innerHTML=`<div class="benchGrid">
 <div class="camColumn">
 <div class="camDisplay"><svg viewBox="0 0 640 360" id="camView" aria-label="640 × 360 模拟相机，点击取点或用方向键移动十字线" tabindex="0" role="group">
 <defs><pattern id="fineGrid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#c8d3df" stroke-width="1.2" opacity=".58"/></pattern>
 <linearGradient id="camBG" x2=".8" y2="1"><stop stop-color="#f4f7fa"/><stop offset="1" stop-color="#dfe6ed"/></linearGradient>
 <linearGradient id="warmCube" x2=".95" y2="1"><stop stop-color="#ffbe63"/><stop offset="1" stop-color="#ff641c"/></linearGradient>
 <linearGradient id="coolBlock" x2=".8" y2=".7"><stop stop-color="#aedcff"/><stop offset="1" stop-color="#4283ed"/></linearGradient>
 <linearGradient id="metal" x2=".4" y2="1"><stop stop-color="white"/><stop offset=".4" stop-color="#e0e4ea"/><stop offset="1" stop-color="#b8c6d1"/></linearGradient>
 <filter id="camShade" x="-35%" y="-35%" width="190%" height="190%"><feDropShadow dx="6" dy="11" stdDeviation="7" flood-color="#213048" flood-opacity=".26"/></filter></defs>
 <rect width="640" height="360" fill="url(#camBG)"/><rect width="640" height="360" fill="url(#fineGrid)"/>
 <g opacity=".7" stroke="#7c8999" stroke-width="2" fill="none"><path d="M18 40V18h22m560 0h22v22m0 280v22h-22m-560 0H18v-22"/><path d="M310 180h20m-10-10v20"/></g>
 <g filter="url(#camShade)" transform="translate(430 126) rotate(16)"><rect x="-53" y="-48" width="106" height="106" rx="13" fill="#d45113"/><rect x="-53" y="-53" width="106" height="106" rx="12" fill="url(#warmCube)" stroke="#ffefd4" stroke-width="2"/><path d="M-38-46H30" stroke="white" opacity=".45" stroke-width="3" stroke-linecap="round"/></g>
 <g filter="url(#camShade)"><ellipse cx="200" cy="246" rx="49" ry="48" fill="#295dae"/><circle cx="200" cy="238" r="49" fill="url(#coolBlock)" stroke="#d9f0ff" stroke-width="2"/><circle cx="200" cy="238" r="41" fill="none" stroke="#2975df" opacity=".48"/></g>
 <g transform="translate(80,100) rotate(32)" filter="url(#camShade)"><path fill="#394353" d="M-122-31H-22V31H-122z"/><path fill="url(#metal)" stroke="#a5b2c4" stroke-width="2" d="M-61-65H9L43-47V-33H-12V33H43V47L9 65H-61Z"/><rect x="4" y="-49" width="50" height="18" fill="#384150" rx="4"/><rect x="4" y="31" width="50" height="18" fill="#384150" rx="4"/><circle cx="-44" r="35" fill="url(#metal)" stroke="#f5f6fa" stroke-width="3"/><circle cx="-44" r="20" fill="#343e4b"/><circle cx="-44" r="11" fill="#ff8841"/></g>
 <g font-size="14" font-family="monospace" fill="#555f70"><text x="32" y="333">CAM 01 · 640 × 360</text></g>
 <g id="axis" transform="translate(560 285)"><path stroke="#e55342" stroke-width="3" d="M0 0H38m-7-5 7 5-7 5" fill="none"/><path stroke="#188761" stroke-width="3" d="M0 0v-38m-5 7 5-7 5 7" fill="none"/><text x="45" y="6" fill="#c73725">X</text><text x="-6" y="-45" fill="#077657">Y</text><circle r="4" fill="#46505f"/></g>
 <g id="cursorXY"><path stroke="#334156" stroke-width="1.4" stroke-dasharray="5 5" fill="none" d="M-640 0H640M0-360V360" opacity=".68"/>
 <circle r="13" fill="none" stroke="white" stroke-width="5"/><circle r="13" fill="none" stroke="#242d3d" stroke-width="2"/><circle r="3.7" fill="#222c39" stroke="white" stroke-width="1.6"/></g>
 <g id="pointLabel"><rect x="-58" y="-14" width="116" height="28" rx="7" fill="#1e2735"/><text id="pixTag" y="5" text-anchor="middle" fill="white" font-size="15" font-family="monospace"></text></g></svg></div>
 <div class="pickers">${points.map(([x,y,n],i)=>`<button data-pick="${i}">${n}</button>`).join('')}</div>
 <div class="numgrid">${benchNum('pu','像素 u',430,0,639,'px')}${benchNum('pv','像素 v',126,0,359,'px')}</div>
 <label class="rangeLine">光轴深度<input type="range" id="pz" min="100" max="1500" step="1" value="600"><output></output></label>
 <label class="rangeLine">相机偏航<input type="range" id="pyaw" min="-180" max="180" step="1" value="0"><output></output></label>
 </div>
 <div class="benchRight">
 <div id="projectionOut" aria-live="polite"></div>
 <details class="kitDetail"><summary>内参与相机安装位置</summary>
 <div class="numgrid">${[['fx','焦距 fx',600,1,5000],['fy','焦距 fy',600,1,5000],['cx','主点 cx',320,0,639],['cy','主点 cy',180,0,359],['tx','基座系 X',350,-5000,5000],['ty','基座系 Y',0,-5000,5000],['tz','基座系 Z',720,-5000,5000]].map(([id,n,v,l,h])=>benchNum('p'+id,n,v,l,h,id.startsWith('t')?'mm':'px')).join('')}</div></details>
 <details class="kitDetail"><summary>计算公式与 NumPy 代码</summary><p>针孔模型，假设图像已去畸变。相机垂直向下，零偏航时图像向右为基座 +X，向下为 −Y。偏航为相机绕基座 +Z 旋转的角度。Z 是沿光轴的深度。示意图固定，取点时深度需另行给定。</p><pre id="pyCamera"></pre></details>
 ${benchButtons('复制 Python')}</div></div>`
 let code='',memo=''
 function update(){
  try{
   const p={}
   for(const field of box.querySelectorAll('input')){
    const key=field.id.slice(1)
    p[key]=asNumber(field,+field.min,+field.max)
    if(field.type==='range')field.nextElementSibling.value=field.value+(key==='yaw'?'°':' mm')
   }
   const {cam,base}=projection(p)
   g('cursorXY').setAttribute('transform',`translate(${p.u},${p.v})`)
   g('pointLabel').setAttribute('transform',`translate(${Math.max(63,Math.min(577,p.u))},${p.v<50?p.v+38:p.v-34})`)
   g('pixTag').textContent=`${fnum(p.u,1)}, ${fnum(p.v,1)}`
   g('axis').setAttribute('transform',`translate(560 285) rotate(${p.yaw})`)
   box.querySelectorAll('[data-pick]').forEach((b,i)=>b.setAttribute('aria-pressed',points[i][0]===p.u&&points[i][1]===p.v))
   const xyz=(v)=>v.map((x,i)=>benchResult('XYZ'[i],fnum(x),'mm')).join('')
   g('projectionOut').innerHTML=`<h3>相机坐标</h3><div class="resultsLine">${xyz(cam)}</div><h3>基座坐标</h3><div class="resultsLine emph">${xyz(base)}</div>
   <div class="benchHint"><b>为什么要量深度？</b><p>在当前深度，横向偏差 10 px 对应 ${fnum(10*p.z/p.fx)} mm。${base[2]<0?'当前点低于基座原点，检查深度和相机高度。':'把偏航调到 90°，再看 X 和 Y 怎样变化。'}</p></div>`
   code=`import numpy as np
u, v, z = ${p.u}, ${p.v}, ${p.z}  # px, px, mm
fx, fy, cx, cy = ${p.fx}, ${p.fy}, ${p.cx}, ${p.cy}
pc = np.array([(u-cx)*z/fx, (v-cy)*z/fy, z])
a = np.deg2rad(${p.yaw})
c, s = np.cos(a), np.sin(a)
R = np.array([[c,s,0], [s,-c,0], [0,0,-1]])
t = np.array([${p.tx}, ${p.ty}, ${p.tz}])
print(R @ pc + t)  # mm`
   memo=`相机参数 ${JSON.stringify(p)}\n相机系 [${cam.map(x=>fnum(x))}] mm，基座系 [${base.map(x=>fnum(x))}] mm`
  }catch(e){g('projectionOut').innerHTML=`<p class="invalid">${esc(e.message)}</p>`;code=''}
  g('pyCamera').textContent=code
  box.querySelectorAll('.benchBtns button').forEach(b=>b.disabled=!code)
 }
 function pick(x,y){g('pu').value=Math.max(0,Math.min(639,Math.round(x)));g('pv').value=Math.max(0,Math.min(359,Math.round(y)));update()}
 const svg=g('camView')
 svg.onclick=e=>{const a=svg.getBoundingClientRect();pick(640*(e.clientX-a.x)/a.width,360*(e.clientY-a.y)/a.height)}
 svg.onkeydown=e=>{const delta={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(delta){e.preventDefault();pick(+g('pu').value+delta[0],+g('pv').value+delta[1])}}
 box.querySelectorAll('[data-pick]').forEach((b,i)=>b.onclick=()=>pick(...points[i]))
 box.oninput=update;box.querySelector('[data-clip]').onclick=()=>benchCopy(code);box.querySelector('[data-memo]').onclick=()=>benchNote(t,memo);update()
}


function vector7(v,label,normalized=false){
 if(!Array.isArray(v)||v.length!==7||!v.every(x=>Number.isFinite(x)&&Math.abs(x)<=1e6))throw Error(label+' 应为 7 个有限数值，单项绝对值不超过 10⁶。')
 if(normalized&&v.some(x=>x< -1||x>1))throw Error(label+' 的归一化值需在 −1 到 1 之间，已停止解码。')
 return v
}
function decodeChunk(json,low,high){
 const x=JSON.parse(json), rows=Array.isArray(x?.[0])?x:[x]
 if(rows.length>512)throw Error('单次最多支持 512 步。')
 const lo=vector7(JSON.parse(low),'下界'),hi=vector7(JSON.parse(high),'上界')
 if(lo.some((a,i)=>a>=hi[i]))throw Error('每一维的上界均应大于下界。')
 return rows.map((v,i)=>({raw:vector7(v,'第 '+(i+1)+' 步',true),value:v.map((a,j)=>lo[j]+(a+1)/2*(hi[j]-lo[j]))}))
}
function actionBench(box,t){
 const g=id=>box.querySelector('#'+id)
 const rows=[[.8,.2,-.75,0,.2,0,-1],[.5,.4,-.9,0,0,.2,-1],[.15,.15,-.5,0,-.2,0,-1],[0,0,0,0,0,0,1],[0,0,.9,0,0,0,1],[0,-.1,.95,0,0,0,1]]
 const names=['ΔX','ΔY','ΔZ','ΔRx','ΔRy','ΔRz','夹爪']
 box.innerHTML=`<div class="benchGrid">
 <div><label class="benchLabel" for="chunkIn">归一化动作 · JSON</label>
 <textarea id="chunkIn" class="benchInput" rows="7" spellcheck="false">[${rows.map(r=>JSON.stringify(r)).join(',\n ')}]</textarea>
 <div class="pickers"><button data-chunk="0">抓取动作块</button><button data-chunk="1">单步动作</button><button data-chunk="2">测试越界</button></div>
 <details class="kitDetail"><summary>自定义七维上下界</summary><p>按位置增量（米）、旋转向量分量（弧度）、夹爪标量顺序填入。示例全部维度采用线性反归一化。</p>
 <label class="benchLabel" for="actMin">下界</label><input class="monoLine" id="actMin" value="[-0.02,-0.02,-0.02,-0.1,-0.1,-0.1,0]">
 <label class="benchLabel" for="actMax">上界</label><input class="monoLine" id="actMax" value="[0.02,0.02,0.02,0.1,0.1,0.1,1]"></details>
 <p class="benchFine">演示约定使用基座系增量，夹爪数值越大越闭合。模型若用均值方差、掩码或不同动作顺序，需先转换。本工具不连接实机。</p>
 </div><div class="benchRight">
 <div id="actResult"></div>
 <label class="rangeLine" id="actSelector">执行前缀<input type="range" min="1" max="6" value="3" id="actK"><output></output></label>
 <label class="rangeLine">执行频率<input type="range" min="1" max="100" value="20" id="actHz"><output></output></label>
 <div id="actTotal"></div>${benchButtons('复制动作 JSON')}</div></div>`
 let decoded='',note=''
 function update(){
  const hz=+g('actHz').value
  g('actHz').nextElementSibling.value=hz+' Hz'
  try{
   const chunk=decodeChunk(g('chunkIn').value,g('actMin').value,g('actMax').value)
   const slider=g('actK')
   slider.max=chunk.length;slider.disabled=chunk.length===1
   const k=+slider.value,r=chunk[k-1]
   slider.nextElementSibling.value=`${k} / ${chunk.length} 步`
   const total=[0,1,2].map(i=>fnum(chunk.slice(0,k).reduce((s,a)=>s+a.value[i],0)*1000,2))
   const view=(v,i)=>i<3?symbol(v*1000,2)+' mm':i<6?symbol(v*180/Math.PI,2)+'°':fnum(v,3)
   g('actResult').innerHTML=`<div class="benchTitle"><h3>第 ${k} 步 · 解码结果</h3><small>输入形状 [${chunk.length}, 7]</small></div>`+
    r.raw.map((v,i)=>`<div class="actBar"><b>${names[i]}</b><small>${v.toFixed(2)}</small><span><i style="left:${50+Math.min(0,v)*50}%;width:${Math.abs(v)*50}%;background:${v<0?'#4677e4':'#ff792a'}"></i></span><strong>${view(r.value[i],i)}</strong></div>`).join('')
   note=`预测 ${chunk.length} 步，消费 ${k} 步后重新观测。${hz} Hz 下执行约 ${fnum(k*1000/hz,1)} ms。前三维指令累计 [${total.join(', ')}] mm。`
   g('actTotal').innerHTML=`<div class="benchHint"><p>${note}</p><small>累计值来自指令求和，实际位移还取决于接触与控制器。</small></div>`
   decoded=JSON.stringify({units:['m','m','m','rad','rad','rad','scalar'],fps:hz,n_action_steps:k,actions:chunk.slice(0,k).map(r=>r.value.map(v=>+v.toPrecision(10)))},null,2)
  }catch(e){
   g('actResult').innerHTML=`<p class="invalid">${e instanceof SyntaxError?'请输入合法 JSON 数组，支持 [7] 或 [T,7]。':esc(e.message)}</p>`
   g('actK').disabled=true;g('actK').nextElementSibling.value='—';g('actTotal').textContent='';decoded=''
  }
  box.querySelectorAll('.benchBtns button').forEach(b=>b.disabled=!decoded)
 }
 box.querySelectorAll('[data-chunk]').forEach((b,i)=>b.onclick=()=>{
  g('chunkIn').value=i===0?g('chunkIn').defaultValue:JSON.stringify(i===1?rows[0]:[1.2,0,0,0,0,0,1]);update();if(!i){g('actK').value=3;update()}
 })
 box.oninput=update;box.querySelector('[data-clip]').onclick=()=>benchCopy(decoded);box.querySelector('[data-memo]').onclick=()=>benchNote(t,note);update()
}


const taskText={normal:'目标保持在 300 mm。',shift:'第 2 次推进后目标前移 80 mm。',retreat:'第 2 次推进后目标退回 100 mm。',slick:'滑轨阻尼降低，方块更容易滑过目标。'}
function railObs(key,history){
 const center=railBranches[key==='slick'?'slick':'standard'][history]
 const target=history.length<2?300:key==='shift'?380:key==='retreat'?100:300
 const distance=[...history].reduce((d,x)=>d+Number(x)*10,0)
 return {center,target,gap:+(target-center).toFixed(3),tip:distance-32,t:+(distance/200+history.length*.3).toFixed(2)}
}
function executeProposal(raw,key,h){
 let a
 try{a=JSON.parse(raw)}catch{throw Error('无法解析 JSON，请用双引号包裹字段和值。')}
 if(!a||Array.isArray(a)||Object.keys(a).sort().join(',')!=='obs,tool'||!Number.isInteger(a.obs))throw Error('只接受 obs 整数和 tool 字符串两个字段。')
 if(a.obs!==h.length)throw Error(`观测已过期或编号错误。当前版本是 ${h.length}，请重新读取状态。`)
 if(!['push20','push60','stop'].includes(a.tool))throw Error('工具不在白名单内，请选择 push20、push60 或 stop。')
 const next=h+(a.tool==='stop'?'':a.tool[4])
 if(h.length===10&&a.tool!=='stop')throw Error('10 次推进预算已用尽，只能停止。')
 if(!Object.hasOwn(railBranches.standard,next))throw Error('推杆将超出 480 mm 行程，本次指令被拦截。')
 return {before:railObs(key,h),after:railObs(key,next),tool:a.tool,plan_ms:null}
}
let manualTrace=null
function agentBench(box,t){
 let key='shift',h='',steps=[],finished=false,rejections=0
 const g=id=>box.querySelector('#'+id)
 box.innerHTML=`<div class="pickers taskModes">${Object.entries(caseNames).map(([k,n])=>`<button data-task="${k}">${n}</button>`).join('')}</div>
 <div class="benchGrid">
 <div><div id="arena"></div>
 <div class="benchHint"><p id="scenario"></p><p>推杆只能向右，最多推进 10 次。方块中心离目标不超过 15 mm 时调用 stop 即可通过。</p></div>
 <div class="benchTitle"><h3>工具执行记录</h3><button class="muted small" id="restart">${icon('refresh',16)}重开本局</button></div><div class="events" id="events"></div></div>
 <div class="benchRight"><div class="benchTitle"><h3>当前观测</h3><button class="small muted" id="copyPrompt">${icon('copy',15)}复制模型提示词</button></div>
 <pre id="obsRaw" class="lightCode"></pre>
 <label class="benchLabel" for="toolIn">动作提议 · JSON</label>
 <textarea rows="2" class="benchInput" id="toolIn" spellcheck="false"></textarea>
 <div class="pickers">${['push20','push60','stop'].map(k=>`<button data-skill="${k}">${k}</button>`).join('')}<button id="rejectTest">错误示例</button></div>
 <div class="response" id="toolMsg" role="status"></div>
 <div class="benchBtns"><button id="applyTool" class="primary">${icon('play',16)}执行一步</button><button id="traceSave" class="secondary">${icon('download',16)}下载轨迹</button></div>
 <a id="diagnose" class="lessonJump" href="#tools/trace" hidden>在轨迹诊断中打开本局</a>
 <p class="benchFine">点工具名填入当前观测编号，或粘贴模型的动作提议。此处 obs 是教学用的防重放字段。状态来自 MuJoCo 预计算的动作分支，未调用在线模型。</p></div></div>`
 function refresh(){
  const v=railObs(key,h),ok=Math.abs(v.gap)<=15
  box.querySelectorAll('[data-task]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.task===key))
  g('scenario').textContent=taskText[key]
  g('obsRaw').textContent=JSON.stringify({obs:h.length,...v},null,2)
  const pos=x=>(x+80)/6.6
  g('arena').innerHTML=`<div class="lane feedback"><div class="panelTitle"><strong>推进 ${h.length} / 10</strong><span>${finished?ok?'任务达标':'未达标':'等待决策'}</span></div>
  <div class="track"><div class="target" style="left:${pos(v.target)}%;width:${30/6.6}%"></div><div class="tipper" style="left:${pos(v.tip)}%;width:${24/6.6}%"></div><div class="block" style="left:${pos(v.center)}%;width:${64/6.6}%"></div></div>
  <div class="laneInfo"><span>中心 ${fnum(v.center)} mm</span><span>目标 ${v.target} mm</span><span>偏差 ${fnum(v.gap)} mm</span></div></div>`
  g('events').innerHTML=steps.map((s,i)=>`<div><small>${i+1}</small><b>${s.tool}</b><span>偏差 ${fnum(s.after.gap,1)} mm</span><small>${s.after.t} s</small></div>`).reverse().join('')||'<small>尚未执行动作，试试 push60。</small>'
  g('toolMsg').classList.remove('invalid')
  g('toolMsg').textContent=finished?`${ok?'已达标':'本局未达标'}，终止偏差 ${fnum(v.gap)} mm，共拦截 ${rejections} 条提议。`:v.gap< -15?'已越过目标，当前工具无法向左纠正。可停止并查看诊断。':ok?'已进入容差，记得显式调用 stop。':steps.length?'已更新观测。使用原提议重试，观察旧指令如何被拦截。':'选择或输入一个动作提议。'
  for(const b of box.querySelectorAll('#applyTool,#rejectTest,#toolIn,#copyPrompt,[data-skill]'))b.disabled=finished
  g('traceSave').disabled=!finished;g('diagnose').hidden=!finished
  if(finished){
   manualTrace={case:key,mode:'manual',steps,reason:'stop',final:v,success:ok,rejections}
   benchCache.delete('trace')
  }
 }
 function fill(tool){g('toolIn').value=JSON.stringify({obs:h.length,tool})}
 function reset(){h='';steps=[];finished=false;rejections=0;fill('push60');refresh()}
 box.querySelectorAll('[data-skill]').forEach(b=>b.onclick=()=>fill(b.dataset.skill))
 box.querySelectorAll('[data-task]').forEach(b=>b.onclick=()=>{if(key!==b.dataset.task){key=b.dataset.task;reset()}})
 g('restart').onclick=reset;g('rejectTest').onclick=()=>fill('push999')
 g('copyPrompt').onclick=()=>benchCopy('你是轨道推块规划器。只能向右推进。单位为 mm，gap = 目标 − 中心。选择 push20、push60 或 stop。容差为 ±15 mm，达到目标或已无法恢复时请 stop。最多推进 10 次。只输出包含 obs（当前观测编号）和 tool（工具名）的 JSON 对象。\n'+g('obsRaw').textContent)
 g('traceSave').onclick=()=>benchData('rail-'+key+'.json',JSON.stringify([manualTrace],null,2),'application/json')
 g('diagnose').onclick=()=>{benchCache.delete('trace')}
 g('applyTool').onclick=()=>{
  if(finished)return
  try{
   const s=executeProposal(g('toolIn').value,key,h)
   steps.push(s)
   if(s.tool==='stop')finished=true
   else h+=s.tool[4]
   refresh()
  }catch(e){rejections++;g('toolMsg').classList.add('invalid');g('toolMsg').textContent=`已拦截 ${rejections} 次 · ${e.message}`}
 }
 reset()
}
function parseTraces(data){
 if(!Array.isArray(data))data=[data]
 if(!data.length||data.length>500)throw Error('请选择含 1 至 500 局的 rail.py JSON 文件。')
 const valid=v=>v&&['center','target','gap','t','tip'].every(k=>Number.isFinite(v[k])&&Math.abs(v[k])<=1e7)&&v.t>=0&&Math.abs(v.target-v.center-v.gap)<.01
 return data.map((r,i)=>{
   const err=()=>{throw Error(`第 ${i+1} 局与 rail.py 输出不符，请检查状态、工具、时序和终止字段。`)}
   if(!Array.isArray(r?.steps)||!r.steps.length||r.steps.length>500||!valid(r.final)||typeof r.success!=='boolean'||typeof r.mode!=='string'||typeof r.case!=='string'||typeof r.reason!=='string')err()
   const same=(x,y)=>['center','target','gap','t','tip'].every(k=>Math.abs(x[k]-y[k])<.01)
   r.steps.forEach((s,j)=>{
    if(!valid(s?.before)||!valid(s.after)||!['push20','push60','stop'].includes(s.tool)||s.before.t>s.after.t||j&&(!same(s.before,r.steps[j-1].after)||r.steps[j-1].tool==='stop')||s.plan_ms!=null&&(!Number.isFinite(s.plan_ms)||s.plan_ms<0||s.plan_ms>1e9))err()
   })
   if(!same(r.steps.at(-1).after,r.final)||r.steps.at(-1).tool!=='stop')err()
   return r
 })
}
function diagnoseRun(run){
 const s=run.steps,changes=s.findIndex(x=>x.after.target!==x.before.target)
 const times=s.map(x=>x.plan_ms).filter(Number.isFinite).sort((a,b)=>a-b)
 const p95=times.length?times[Math.ceil(times.length*.95)-1]:null
 const gap=run.final.gap,pass=Math.abs(gap)<=15&&run.reason==='stop'
 const over=s.findIndex(x=>x.after.gap< -15)
 const clue=run.reason==='limit'?'工具行程达到上限。':run.reason==='budget'?'用尽动作预算，检查是否反复选择了小步。':pass?'停止位置在 ±15 mm 内。':gap< -15?`第 ${over+1} 步后首次越过容差。单向推杆无法回退，检查目标变化与滑行距离。`:'停止时仍未到达。检查旧目标是否失效，以及 stop 的触发条件。'
 const text=(changes>=0?`第 ${changes+1} 步目标从 ${s[changes].before.target} 变为 ${s[changes].after.target} mm。`:'目标未变化。')+clue+(pass!==run.success?' 注意，日志中的成功标记与重新计算结果不符。':'')
 return {text,p95,pass,gap}
}
function tracePlot(r){
 const pts=[r.steps[0].before,...r.steps.map(s=>s.after)],n=pts.length-1
 const all=pts.flatMap(p=>[p.center,p.target])
 const min=Math.min(0,...all),max=Math.max(50,...all),x=i=>50+i*455/n,y=v=>182-152*(v-min)/(max-min)
 const ys=[min,(min+max)/2,max]
 return `<div class="plotHead"><span>位置 · mm</span><b>方块中心</b><b>目标</b></div>
 <svg class="curve" viewBox="0 0 520 214" aria-label="每步结束时的方块中心与目标位置对照" role="img">
 ${ys.map(v=>`<path d="M50 ${y(v)}H505" stroke="#dee4eb"/><text x="42" y="${y(v)+4}" text-anchor="end">${fnum(v,0)}</text>`).join('')}
 <path d="M50 ${y(pts[0].target)}${pts.slice(1).map((p,i)=>`H${x(i+1)}V${y(p.target)}`).join('')}" stroke="#5085de" stroke-width="2.5" stroke-dasharray="6 4" fill="none"/>
 <polyline points="${pts.map((p,i)=>[x(i),y(p.center)].join(',')).join(' ')}" stroke="#fa722a" stroke-linecap="round" fill="none" stroke-width="3"/>
 ${pts.map((p,i)=>i%Math.ceil(n/10)===0||i===n?`<circle cx="${x(i)}" cy="${y(p.center)}" r="4" fill="#fa722a" stroke="white"/><text x="${x(i)}" y="204" text-anchor="middle">${i}</text>`:'').join('')}</svg>`
}
function traceBench(box,t){
 const g=id=>box.querySelector('#'+id)
 let runs=manualTrace?[manualTrace,...traces]:traces,source=manualTrace?'工具调用练习与工坊示例':'实战工坊示例',report=''
 box.innerHTML=`<div class="uploadBar"><label for="runs" class="benchSelect"><select id="runs" aria-label="选择实验轨迹"></select></label><button class="secondary" id="importRun">${icon('file',17)}打开 JSON</button><input type="file" accept=".json,application/json" hidden id="runFile"><button class="muted" id="builtin">载入示例</button></div>
 <p id="fileInfo" class="benchFine" role="status"></p>
 <div class="benchGrid"><div><div id="curve"></div><div id="traceResults"></div></div>
 <div class="benchRight"><div id="insight"></div><div class="tableWrap"><table id="traceTable"></table></div>
 <div class="benchBtns"><button id="saveReport" class="primary">${icon('download',16)}下载诊断报告</button><button id="logMemo" class="secondary">${icon('note',16)}写入笔记</button></div></div></div>
 <details class="kitDetail"><summary>怎样生成自己的轨迹？</summary><p>在 <a href="#lab">实战工坊</a> 获取实验包，按 README 配置好环境后执行 <code>python rail.py --out mine.json</code>。也可以在工具调用练习结束后直接载入本局。支持同结构的单局对象或多局数组，最大 2 MB。按动作序号绘图。P95 用最近秩法，只计入非空的 plan_ms，手动操作没有模型推理时延。</p></details>`
 function show(){
  const r=runs[+g('runs').value],d=diagnoseRun(r)
  const duration=fnum(r.final.t-r.steps[0].before.t,3),tail=d.p95==null?'—':fnum(d.p95,3)
  g('curve').innerHTML=tracePlot(r)
  g('traceResults').innerHTML=`<div class="resultsLine">${benchResult('终止偏差',fnum(d.gap),'mm')}${benchResult('仿真时长',duration,'s')}${benchResult('规划 P95',tail,d.p95==null?'':'ms')}</div>`
  g('insight').innerHTML=`<div class="benchHint"><b>${d.pass?'任务达标':'本局未达标'}</b><p>${esc(d.text)}</p></div>`
  const header=['步','工具','位移 mm','偏差 mm','规划 ms']
  const lines=r.steps.map((s,i)=>[i+1,s.tool,fnum(s.after.center-s.before.center,3),fnum(s.after.gap,3),s.plan_ms==null?'—':fnum(s.plan_ms,3)])
  g('traceTable').innerHTML=`<thead><tr>${header.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${lines.map((l,i)=>`<tr class="${r.steps[i].before.target!==r.steps[i].after.target?'changed':''}">${l.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody>`
  report=`实验来源 ${source}\n${g('runs').selectedOptions[0].textContent} · ${d.pass?'达标':'未达标'}\n终止偏差 ${d.gap} mm，仿真 ${duration} s，规划 P95 ${tail}${tail==='—'?'':' ms'}。\n${d.text}\n\n${[header,...lines].map(l=>l.join('\\t')).join('\n')}`
 }
 function loadRuns(n=0){
  const modes={manual:'手动',fixed:'固定计划',feedback:'规则闭环',llm:'语言模型'}
  g('runs').innerHTML=runs.map((r,i)=>`<option value="${i}">${i+1} · ${Object.hasOwn(caseNames,r.case)?caseNames[r.case]:'自定义场景'} / ${Object.hasOwn(modes,r.mode)?modes[r.mode]:'自定义策略'}${r.case==='shift'&&r.final.target!==380?' · 终点 '+r.final.target+' mm':''}</option>`).join('')
  g('runs').value=n;g('fileInfo').textContent=`${source} · ${runs.length} 局，按工具序号展示。`;g('fileInfo').classList.remove('invalid');show()
 }
 g('runs').onchange=show;g('importRun').onclick=()=>g('runFile').click()
 g('builtin').onclick=()=>{runs=traces;source='实战工坊示例';loadRuns(2)}
 g('runFile').onchange=async e=>{
  const f=e.target.files[0];if(!f)return
  try{
   if(f.size>2*1024*1024)throw Error('文件不能超过 2 MB。')
   const parsed=parseTraces(JSON.parse(await f.text()))
   runs=parsed;source=f.name;loadRuns()
  }catch(err){g('fileInfo').textContent=(err instanceof SyntaxError?'文件不是有效的 JSON。':err.message)+' 下方仍显示上一次的轨迹。';g('fileInfo').classList.add('invalid')}
  e.target.value=''
 }
 g('saveReport').onclick=()=>benchData('rail-diagnosis.txt',report);g('logMemo').onclick=()=>benchNote(t,report)
 loadRuns(manualTrace?0:2)
}


const pairDemo=[
 'id,A,B\ncup-01,1,1\ncup-02,1,0\ncup-03,1,1\ncup-04,0,1\ncup-05,1,1\njar-01,0,1\njar-02,0,0\njar-03,1,1\njar-04,1,0\njar-05,0,1',
 'id,A,B\ntrial1,0,1\ntrial2,1,0\ntrial3,0,0\ntrial4,1,1',
 'id,A,B\ntrial1,0,1\ntrial2,1,1\ntrial3,0,1'
]
function wilson(k,n){
 const z=1.959963984540054,p=k/n,d=1+z*z/n,mid=(p+z*z/(2*n))/d,half=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/d
 return [Math.max(0,mid-half),Math.min(1,mid+half)]
}
function pairedCsv(s){
 if(s.length>1000000)throw Error('请将输入限制在 100 万字符以内。')
 const lines=s.trim().split(/\r?\n/)
 if(/^id\s*,\s*a\s*,\s*b$/i.test(lines[0]))lines.shift()
 if(!lines.length||!lines[0])throw Error('至少需要一条成对记录。')
 if(lines.length>10000)throw Error('单次最多处理 10,000 对。')
 const ids=new Set(),gain=[],loss=[]
 let both=0,neither=0
 lines.forEach((line,i)=>{
  const cols=line.split(',').map(x=>x.trim()),[id,a,b]=cols
  if(cols.length!==3||!id||!(/^[01]$/.test(a)&&/^[01]$/.test(b)))throw Error(`第 ${i+1} 条数据无效。请按 id,A,B 填写，结果只允许 0 或 1。`)
  if(ids.has(id))throw Error(`第 ${i+1} 条的 ID 重复，无法按独立初态配对。`)
  ids.add(id)
  if(a!==b)(a==='1'?loss:gain).push(id)
  else if(a==='1')both++
  else neither++
 })
 const n=lines.length,a=both+loss.length,b=both+gain.length
 return {n,a,b,gain,loss,both,neither,diff:(b-a)*100/n}
}
function evalBench(box,t){
 const g=id=>box.querySelector('#'+id)
 box.innerHTML=`<div class="benchGrid"><div>
 <div class="benchTitle"><label for="abCsv" class="benchLabel">逐局结果 · CSV</label><button class="muted small" id="loadCSV">${icon('file',16)}打开 CSV</button><input type="file" accept=".csv,text/csv" id="csvFile" hidden></div>
 <textarea class="benchInput" rows="11" spellcheck="false" id="abCsv">${pairDemo[0]}</textarea>
 <div class="pickers">${['有升有降','总分相同','小样本'].map((v,i)=>`<button data-pair="${i}">${v}</button>`).join('')}</div>
 <p class="benchFine">一行代表同一初态下的 A 与 B 两次运行。首列填唯一 ID，不含逗号，后两列 1 为成功、0 为失败。示例均为教学数据。仅支持简单的逗号分隔文本。</p>
 <p id="csvError" class="invalid" role="status"></p></div>
 <div class="benchRight"><div id="comparison"></div><div class="benchBtns"><button class="primary" id="pairReport">${icon('download',16)}下载对照报告</button><button class="secondary" id="pairMemo">${icon('note',16)}写入笔记</button></div></div></div>
 <details class="kitDetail"><summary>如何解释这组数字？</summary><p>每组的 Wilson 95% 区间基于二项试验假设，描述该组成功率的不确定性。区间重叠与否无法替代对配对差值的检验。重复相同轨迹、任务相关或训练种子变化会改变结论。优先检查只在 B 中失败的 ID，再按任务、场景和初态分层复核。</p></details>`
 let report=''
 function calc(){
  g('csvError').textContent=''
  try{
   const {n,a,b,gain,loss,both,neither,diff}=pairedCsv(g('abCsv').value)
   const ci=k=>wilson(k,n).map(x=>fnum(x*100,1)+'%').join(' – ')
   const ratio=k=>`${fnum(k/n*100,1)}%`
   const bar=(name,k)=>`<div class="whisker"><div><b>${name} · ${ratio(k)}</b><small>${k} / ${n} 局</small></div><div class="rateBar"><span style="width:${k/n*100}%"></span></div><small>Wilson 95% 区间　${ci(k)}</small></div>`
   const summary=`B 相对 A ${symbol(diff,2)} 个百分点。救回 ${gain.length} 局，新增失败 ${loss.length} 局。`
   const ids=l=>l.length?l.slice(0,15).map(id=>esc(id)).join('、')+(l.length>15?' 等，详见报告':''):'无'
   g('comparison').innerHTML=bar('策略 A',a)+bar('策略 B',b)+`<div class="benchHint"><b>${summary}</b>
   <p>两者都成功 ${both} 局，都失败 ${neither} 局。</p><p>新增失败 ID　${ids(loss)}</p><p>救回 ID　${ids(gain)}</p></div>
   <small>共 ${n} 对。${n<20?'样本较少，优先用来检查流程。':'建议逐项核对初态与评测时长。'}区间针对各组成功率。</small>`
   report=`配对评测 · ${n} 对初态\nA ${a}/${n} (${ratio(a)})，Wilson 95% 区间 ${ci(a)}\nB ${b}/${n} (${ratio(b)})，Wilson 95% 区间 ${ci(b)}\n${summary}\n都成功 ${both}，都失败 ${neither}\n新增失败 ID　${loss.join('、')||'无'}\n救回 ID　${gain.join('、')||'无'}\n区间只描述单组成功率。未检验配对差值显著性。`
  }catch(e){g('comparison').innerHTML=`<p class="invalid">${esc(e.message)}</p>`;report=''}
  g('pairReport').disabled=g('pairMemo').disabled=!report
 }
 box.querySelectorAll('[data-pair]').forEach((b,i)=>b.onclick=()=>{g('abCsv').value=pairDemo[i];calc()})
 g('abCsv').oninput=calc;g('loadCSV').onclick=()=>g('csvFile').click()
 g('csvFile').onchange=async e=>{
   const f=e.target.files[0];if(!f)return
   try{if(f.size>2*1024*1024)throw Error();g('abCsv').value=await f.text();calc()}
   catch{g('csvError').textContent='文件过大或读取失败。请使用 2 MB 内的 UTF-8 文本，当前结果未更改。'}
   e.target.value=''
 }
 g('pairReport').onclick=()=>benchData('paired-eval.txt',report);g('pairMemo').onclick=()=>benchNote(t,report);calc()
}
const kitQuestions=[
 ['GPT-Ada 评测','内部真机图上 GPT-Ada 的平均奖励约为 0.785。怎样写进报告？',['真机成功率为 78.5%','平均奖励约 0.785，先核对奖励定义和生成量','在 50 个任务里成功了 39 个'],1,'平均奖励可能包含部分完成的得分。没有二值判定与试验分母，就不能反推成功次数。',14,'eval'],
 ['GPT-Ada 与 Harness','同一模型在两套执行框架下相差 14 分，下一步怎么找原因？',['把 14 分都归因于相机','直接换模型训练','固定初态、模型和预算，每次只换一项接口或反馈规则'],2,'先看观测、可用工具、失败重试和停止判据。分数差本身无法定位哪项设计有效。',8,'agent'],
 ['VLM 感知','相机里杯子向右移动了 12 个像素，能否给机械臂直接下发基座 +X 方向的位移？',['能，右边对应 X 正方向','先查深度、内参和相机到基座的外参','只要知道图像宽度即可'],1,'像素位移依赖深度与焦距，相机姿态还会改变方向。换一个安装方向，基座系的位移就可能反向。',3,'camera'],
 ['工具调用','夹爪驱动返回执行成功，Agent 接下来应该做什么？',['记为已抓取，继续放置','重复夹紧直到返回超时','用物体高度、相对位姿或其他传感证据验收'],2,'控制器接受了指令，物体仍有可能滑落。成功判据应基于任务的最终物理状态。',0,'agent'],
 ['Agent 记忆','同一个目标的两份相机观测按相反顺序抵达，该相信哪份？',['先确认时钟对齐，再比较采集时间与观测版本','永远选最后收到的消息','把两帧坐标求平均'],0,'网络和推理可能改变消息到达的顺序。还要避免基于旧目标的动作继续执行。',8,'agent'],
 ['推理优化','策略在 20 Hz 下预测 50 步，只执行前 10 步。若不计等待，多久重新观察并规划？',['2.5 秒','0.5 秒','0.2 秒'],1,'时长由实际执行的 10 步决定。50 步是预测时域，同步推理还要另加等待时间。',13,'action'],
 ['数据预处理','模型输出的第一个浮点数是 0.8，能认定它代表前进 0.8 米吗？',['能，动作默认以米计','只需乘相机分辨率','要核对归一化统计、单位、参考系与增量约定'],2,'即便两个策略都输出 7 维张量，也可能使用不同的尺度、参考系与夹爪符号。',9,'action'],
 ['后训练','同一条示教的相邻帧被随机分给训练集和验证集，主要风险是什么？',['近重复画面造成数据泄漏','训练批量一定不够大','模型无法接受多摄像头输入'],0,'至少按完整轨迹切分，再明确是否要求跨物体、场景或采集批次泛化。',11],
 ['强化学习','策略学会反复按按钮刷取工具成功奖励，却始终没有把方块推到目标。怎么改？',['增加每次按钮调用的奖励','让奖励依赖环境中的进度与终态，另记调用结果','把同一条轨迹多跑几遍'],1,'代理优化了容易刷取的代理指标。给重复调用设预算，独立验证终态并检查奖励漏洞。',6,'agent'],
 ['世界模型','两个模型中，一个视频更清晰，另一个对不同动作的结果排序更准。为规划选型先看什么？',['只看分辨率','只看单帧重建误差','同预算下的动作选择质量和闭环任务表现'],2,'画质可能主要由背景决定。规划更关心候选动作的相对后果以及环境执行后的真实结果。',12],
 ['闭环评测','两个策略在配对的 100 局里成功率都是 80%。可以说行为等价吗？',['检查两者各自独有的失败及场景分布','可以，只要成功数相同','只需比较平均推理时间'],0,'总分可能抵消大量进退变化。按相同初态列出新增失败，检查高代价场景是否退化。',14,'eval'],
 ['故障恢复','单向推杆已经超过目标 22 mm，容差 15 mm。此时应如何处理？',['把步长降到 20 mm 再推进','停止并报告当前技能不可恢复','重复上一次动作'],1,'规划器能识别失败，并不意味着现有工具可以逆转它。需要增加反向技能或重新初始化。',7,'trace'],
 ['评测设计','新策略在 3 局中成功 3 局，能否在实验报告里写「稳定达到 100%」？',['只要同一脚本可复现就可以','改写成超过 99% 即可','报告 3/3 与测试设置，增加独立初态并检查置信区间'],2,'小样本只支持有限结论。还要检查种子、分母、重置、超时与人工干预的定义。',16,'eval'],
 ['仿真迁移','图像风格对齐后，真实抓取依旧频繁打滑。下一步优先验证什么？',['对齐接触、阻尼、夹爪反馈与控制时序','只增加提示词长度','只提高相机分辨率'],0,'视觉域匹配无法自动校正接触参数或伺服时序。逐个扰动并记录什么时候最先偏离。',17,'trace']
]
function quizBench(box,t){
 let order=kitQuestions.map((_,i)=>i),pos=0,missed=[],answered=false
 function drawQuestion(){
  answered=false
  const [tag,q,opts,right,why,li,tool]=kitQuestions[order[pos]]
  box.innerHTML=`<div class="quizBox"><div class="benchTitle"><b>${tag}</b><small>第 ${pos+1} / ${order.length} 题</small></div>
  <progress max="${order.length}" value="${pos}"></progress><h3>${q}</h3>
  ${opts.map((s,i)=>`<button data-opt="${i}"><span>${'ABC'[i]}</span>${s}</button>`).join('')}<div id="explainQuiz" role="status"></div></div>`
  const optsUI=box.querySelectorAll('[data-opt]')
  optsUI.forEach((b,i)=>b.onclick=()=>{
   if(answered)return
   answered=true
   if(i!==right){missed.push(order[pos]);b.classList.add('miss')}
   optsUI.forEach(o=>o.disabled=true);optsUI[right].classList.add('pass')
   box.querySelector('progress').value=pos+1
   box.querySelector('#explainQuiz').innerHTML=`<div class="benchHint"><b>${i===right?'回答正确':'再看一下，正确选项为 '+'ABC'[right]}</b><p>${why}</p></div>
   <div class="benchBtns"><button class="primary" data-next>${pos===order.length-1?'查看本轮结果':'下一题'}</button><a href="${lessonURL(li)}">回看课程</a>${tool?`<a href="${benchURL(tool)}">${benchMeta(tool).label}</a>`:''}</div>`
   box.querySelector('[data-next]').onclick=()=>{pos++;if(pos<order.length)drawQuestion();else finish()}
  })
 }
 function finish(){
  const score=`本轮答对 ${order.length-missed.length} / ${order.length} 题`
  box.innerHTML=`<div class="quizBox"><h2>${score}</h2>
  ${missed.length?'<p class="benchFine">建议按下列知识点复习，再重做错题。</p>'+missed.map(i=>lessonLink(lessons[kitQuestions[i][5]])).join(''):'<p>尝试用自己的项目经历解释一次失败与恢复过程。</p>'}
  <div class="benchBtns">${missed.length?'<button class="primary" data-again>只练错题</button>':''}<button class="secondary" data-all>重新开始</button><button class="secondary" data-save>写入笔记</button></div></div>`
  const start=ids=>{order=ids;pos=0;missed=[];drawQuestion()}
  if(missed.length)box.querySelector('[data-again]').onclick=()=>start([...missed])
  box.querySelector('[data-all]').onclick=()=>start(kitQuestions.map((_,i)=>i))
  box.querySelector('[data-save]').onclick=()=>benchNote({...t,lessonIds:[17]},score+'\n'+missed.map(i=>kitQuestions[i][0]+' · '+kitQuestions[i][4]).join('\n'))
 }
 drawQuestion()
}
