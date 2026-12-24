
const paths={
refresh:'<path d="M4 5v6h6M4 11a8 8 0 1 1 2 7"/>',
bolt:'<path d="m14 2-10 12h7l-1 8L20 9h-7z"/>',
book:'<path d="M12 6C8 3 5 4 2 4v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4 0-7-1-10 2v14"/>',
search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
save:'<path d="M6 21V5q0-2 2-2h8q2 0 2 2v16l-6-4z"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
layers:'<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
play:'<path fill="currentColor" stroke="none" d="M6 4q0-2 2-1l13 8q1.5 1 0 2L8 21q-2 1-2-1z"/>',
pause:'<path stroke-width="4" d="M8 5v14M16 5v14"/>',
down:'<path d="m6 9 6 6 6-6"/>',
expand:'<path d="m7 4 5 5 5-5M7 14l5 5 5-5"/>',
list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h.8M3 12h.8M3 18h.8"/>',
tick:'<path d="m4 12 5 5L20 6"/>',
note:'<path d="M12 4H5q-2 0-2 2v13q0 2 2 2h13q2 0 2-2v-7M10 11l8-8q1-1 2 0l1 1q1 1 0 2l-8 8-4 1z"/>',
close:'<path d="m6 6 12 12M6 18 18 6"/>',
link:'<path d="m10 14 4-4M9 7l2-2a5 5 0 1 1 8 7l-3 3m-1 2-2 2a5 5 0 1 1-8-7l3-3"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4q0-1-2-1H5Q3 3 3 5v8q0 2 2 2"/>',
download:'<path d="M4 15v5h16v-5M12 3v12m-5-5 5 5 5-5"/>',
box:'<path d="m12 2 9 5v10l-9 5-9-5V7zm0 20V12l9-5m-9 5L3 7m4-2 10 5"/>',
folder:'<path d="M3 19V5q0-1 2-1h5l2 3h8q1 0 1 2v10q0 1-2 1H5q-2 0-2-1Z"/>',
star:'<path d="M12 2c1 7 3 9 10 10-7 1-9 3-10 10-1-7-3-9-10-10 7-1 9-3 10-10Z" fill="currentColor" stroke="none"/>',
chart:'<path d="M4 19v-6m7 6V5m7 14V9" stroke-width="3"/>',
flag:'<path d="M5 21V4c6-4 8 4 15 0v10c-7 4-9-4-15 0"/>',
file:'<path d="M5 3h9l5 5v13H5zM14 3v6h5M9 13h6M9 17h5"/>',
lab:'<path d="M8 3h8M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8"/>',
route:'<path d="M8 6h9a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h9"/><circle cx="5" cy="6" r="3"/><circle cx="19" cy="18" r="3"/>'
}
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)]
const icon=(name,size=18)=>`<svg class="ico ${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const idx=n=>('0'+(n+1)).slice(-2)
const navs={home:'算法地图',industry:'行业观察',tools:'学习工具',lab:'实战工坊',library:'资料库'}
const titles={...navs,courses:'课程归档',fast:'5 小时上手',jobs:'岗位地图',saved:'我的收藏'}
const KEY='embodied.lab.user.1'
let state={done:[],saved:[],notes:{},last:0}
try{Object.assign(state,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
const fastIds=[0,1,2,4,7]
let quick=false
let drill=false,page='home', num=0, filter='全部', query='', lastToast, timer
function notify(msg){$('#toast').textContent=msg;$('#toast').classList.add('show');clearTimeout(lastToast);lastToast=setTimeout(()=>$('#toast').classList.remove('show'),2450)}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch{notify('当前浏览器限制存储，请及时导出笔记。')}}
const isDone=i=>state.done.includes(i)
const lessonURL=i=>`#lesson/${i+1}`
const stageName=i=>'阶段 '+idx(i)
function header(){
 const here=drill?'lab':['lesson','fast','courses'].includes(page)?'home':page==='jobs'?'industry':page
 $('#head').innerHTML=`<div class="wrap navline"><a href="#home" class="brand"><img width="38" height="38" alt="" src="art/logo.svg">具身研习所</a>
 <nav>${Object.entries(navs).map(([k,v])=>`<a href="#${k}" ${here===k?'aria-current="page"':''}>${v}</a>`).join('')}</nav>
 <div class="tools"><button class="searchOpen" data-act="search" aria-label="搜索算法、课程和资料">${icon('search',19)}<span>搜索算法、课程和资料</span><kbd>⌘ K</kbd></button><a href="#saved" class="saved ${page==='saved'?'active':''}">${icon('save',20)}我的收藏</a></div></div>`
}
function saveBtn(id){
 const saved=state.saved.includes(id)
 return `<button data-mark="${id}" class="mark ${saved?'on':''}" title="${saved?'取消收藏':'收藏'}" aria-pressed="${saved}" aria-label="${saved?'取消收藏':'收藏'} ${esc(src[id].title)}">${icon('save',19)}</button>`
}
const badges={'GitHub':'GH','招聘':'聘','知乎':'知','飞书':'飞','视频':'▶','技术博客':'文','平台文档':'HF','论文':'arXiv'}
function badge(s){
 let b=badges[s.type],c='s'+Object.keys(badges).indexOf(s.type)
 if(['camera_model','ik','se3'].includes(s.id)){b=s.id==='camera_model'?'CV':'MR';c='sm'}else if(s.id==='ada_behavior'){b='B';c='sm'}else if(s.id==='er'){b='G';c='sg'}else if(s.id==='ms'||s.id==='mj'){b='MJ';c='sm'}
 else if(['pi','ollama','sky'].includes(s.id)){b=s.id==='pi'?'π':'◎';c='sk'}
 else if(s.id==='smol'||b==='HF'){b='🤗';c='sh'}
 if(s.type==='GitHub')b='<svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .7A11.5 11.5 0 0 0 8.36 23.1c.57.1.78-.25.78-.54v-2.14c-3.2.7-3.87-1.36-3.87-1.36-.52-1.32-1.28-1.67-1.28-1.67-1.04-.71.08-.7.08-.7 1.15.09 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.95.1-.75.4-1.25.73-1.53-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.95 10.95 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.13c0 .3.21.65.8.54A11.5 11.5 0 0 0 12 .7Z"/></svg>'
 return `<span aria-hidden="true" class="badge ${c}">${b}</span>`
}
const ext=(s,html,cl='')=>`<a class="${cl}" href="${s.url}" target="_blank" rel="noopener noreferrer">${html}</a>`
function refRow(id,mini=false){
 const s=src[id]
 if(id.startsWith("tool-"))return `<div class="reference toolSaved">${dirEntry(toolByKey(s.key))}${saveBtn(id)}</div>`
 return `<div class="reference ${mini?'mini':''}">${ext(s,`${badge(s)}<div><strong>${s.title}</strong><small>${mini?(s.type==='论文'?s.org:s.type+' · '+s.org.split(' · ')[0]):s.type+' · '+s.org}</small>${mini?'':`<p>${s.hint}</p>`}</div>`,'resBody')}${saveBtn(id)}</div>`
}
const refs=(ids,mini=false)=>`<div class="refs">${ids.map(id=>refRow(id,mini)).join('')}</div>`
const links=ids=>`<div class="refLinks">${ids.map(k=>ext(src[k],icon('link',15)+src[k].title)).join('')}</div>`
function lessonLink(l,short=false){
 return `<a class="lessonLink" href="${routeLesson(l.i,short)}"><span class="indicator ${isDone(l.i)?'done':''}">${isDone(l.i)?icon('tick',14):icon('play',12)}</span><span>${l.title}</span><small>${l.min} 分钟</small></a>`
}
// Map and reader share stable lesson IDs. The short path uses the same progress.
const sprint=[
 ['拆解任务','任务流程图','分清谁做决定、谁执行动作','画出从看到方块到验收位置的流程，指出动作成功与任务成功的区别。','夹爪合上后，杯子可能还在桌上。必须再观察杯子是否随夹爪移动。'],
 ['看懂行业','演示核查表','检验一条行业判断','读一篇文章和一条不同意见，写出一个能检验这条判断的实验。','若延迟是 200 ms，先计算移动目标在这段时间内走了多远。'],
 ['选择岗位','岗位对照表','找到最接近的岗位',stages[0].pass,stages[0].example],
 ['跑通仿真','推块轨迹','找出固定计划为何失效',stages[1].pass,stages[1].example],
 ['接入模型','模型对照记录','给模型一次改计划的机会','用相同初态对照规则和模型。保留一次偏离目标的记录，标出原因。','没有本地模型时可以先回放两种策略，用待测标记区分计划和实测。']
].map(([short,output,desc,pass,example],i)=>({short,output,desc,pass,example,i,lessons:[lessons[fastIds[i]]],tools:stages[lessons[fastIds[i]].stage].tools}))
const completeStage=s=>s.lessons.every(l=>isDone(l.i))
const routeURL=(short,i)=>(short?'#fast':'#courses')+(i==null?'':'/'+(i+1))
const routeLesson=(i,short)=>lessonURL(i)+(short?'/fast':'')
const pathIndex=(i,short)=>short?fastIds.indexOf(i):lessons[i].stage
function routeMap(short=false){
 const path=short?sprint:stages,track=path.flatMap(s=>s.lessons)
 const count=track.filter(l=>isDone(l.i)).length,finished=count===track.length
 const pending=path.find(s=>!completeStage(s))
 const explicit=Number(location.hash.split('/')[1])-1
 const recent=path.find(s=>s.lessons.some(l=>l.i===state.last))
 const selected=path[explicit]||(recent&&!completeStage(recent)?recent:recent&&path.slice(recent.i+1).find(s=>!completeStage(s)))||pending||path.at(-1)
 const i=selected.i,resume=selected.lessons.find(l=>l.i===state.last&&!isDone(l.i))||selected.lessons.find(l=>!isDone(l.i))||selected.lessons[0]
 const end=completeStage(selected),after=path.slice(i+1).find(s=>!completeStage(s))||pending
 const startLabel=finished?(short?'复习本课':'复习本阶段'):end?(short?'进入第 '+(after.i+1)+' 课':'进入阶段 '+idx(after.i)):(state.last===resume.i&&(count||state.last)?'继续第 ':'开始第 ')+(short?i+1:resume.i+1)+' 课'
 const dest=end&&!finished?routeURL(short,after.i):routeLesson(resume.i,short)
 const mode=(b,label)=>`<a href="${routeURL(b)}" ${b===short?'aria-current="page"':''}>${label}</a>`
 const [exercise,exerciseLabel]=mapExercise(selected,short)
 const guide=(short?fastMoves:firstMoves)[i]
 const guideText=finished?'课程都完成了。按验收标准检查作品，再导出学习记录。':short?'用 5 节课跑通推块实验，让模型根据反馈改计划。':'选一站开始学习，做出能在面试中演示的机器人项目。'
 return `<div class="mapTop"><div><h1>课程归档</h1><p>${guideText} <button data-act="guide" class="pickRoute">我该从哪开始？</button></p></div>
 <div class="switcher" aria-label="学习路线">${mode(false,'完整路线 · 24 小时')}${mode(true,'快速上手 · 5 小时')}</div></div>
 <section class="road panel" aria-label="学习地图">
 ${mapToolbar(count,track.length)}
 ${routeBoard(path,short,i)}
 <div id="stageDetail" class="stageDetail"><div class="plan"><div class="planTitle"><span>${short?'第 '+(i+1)+' 课':stageName(i)}</span><h2 tabindex="-1">${selected.desc}</h2></div>
 <p class="stagePrompt">${guide}</p>
 <div class="planList">${selected.lessons.map(l=>`<a href="${routeLesson(l.i,short)}" class="unit ${isDone(l.i)?'solved':''}"><span>${isDone(l.i)?icon('tick',17):icon('play',13)}</span><b>${l.title}</b><small>${l.min} 分钟</small></a>`).join('')}</div>
 <div class="mapCTA"><a class="primary" href="${dest}">${icon('play',14)}${startLabel}</a>${finished?`<button data-act="export" class="secondary">导出记录</button>`:short?`<a class="muted" href="${routeURL(false,resume.stage)}">查看完整阶段</a>`:`<small>本阶段已完成 ${selected.lessons.filter(l=>isDone(l.i)).length} / ${selected.lessons.length} 课</small>`}</div></div>
 <section class="finishLine"><h3>${icon('flag',19)}${short?'学完这节课':'阶段验收'}</h3><b>${selected.output}</b><p>${selected.pass}</p><details><summary>查看示例</summary><p>${selected.example}</p></details><a href="${exercise}">${exerciseLabel}</a></section></div></section>
 <div class="miniHead"><h2>${short?'本课':'本阶段'}推荐工具</h2><a href="#tools">全部学习工具</a></div>${rowTools(selected.tools)}
 <div class="atlasExtra">${adaBanner()}</div>`
}
function home(){
 const [,id,fault]=location.hash.split('/')
 return atlasHome(id,fault)
}
function courses(){return routeMap(false)}
function fast(){return routeMap(true)}
function intro(k,title,desc){return `<div class="pageIntro"><h1>${title}</h1><p>${desc}</p></div>`}
function codeBox(k){return `<div class="code"><button data-copy="${k}">${icon('copy',15)}复制</button><pre><code>${esc(snippets[k])}</code></pre></div>`}
function jepaExample(){
 return `<section class="jepaLab"><h3>小实验 · 哪个细节会改变决策？</h3><p>方块距目标 40 mm。假设它在接下来的 0.2 秒内匀速滑行，允许误差为 ±15 mm。</p>
 <div class="jepaKnobs"><button data-tint aria-pressed="false">改变颜色</button><button data-motion aria-pressed="false">加入滑动速度</button></div>
 <div class="glide"><i></i><span></span></div><p id="motionResult" aria-live="polite"></p><small>简化的匀速估算，未运行神经网络或物理仿真。</small></section>`
}
function jepaRender(){
 const color=$('[data-tint]').getAttribute('aria-pressed')==='true',speed=$('[data-motion]').getAttribute('aria-pressed')==='true'?200:0
 const gap=40-speed*.2
 $('.glide').style.setProperty('--shift',speed?'72%':'14%')
 $('.glide').style.setProperty('--color',color?'#4374df':'#fa742b')
 $('#motionResult').innerHTML=`<b>${color?'蓝':'橙'}色方块 · ${speed} mm/s</b>　0.2 秒后还差 ${gap} mm。${gap?'还得再推。':'先等它滑到目标，再确认是否停稳。'}${color?' 只换颜色，距离不变。':''}`
}
function answerJEPA(){
 const row=(key,name)=>{
  const b=railBranches[key]
  const dist=tool=>fnum(Math.abs(b['6666'+tool]-300),1)
  return `<tr><td>${name}</td><td>${fnum(b['6666'],1)}</td><td>${dist('2')}</td><td>${dist('6')}</td><td>${+dist('2')<+dist('6')?'push20':'push60'}</td></tr>`
 }
 return `<details class="simulationKey"><summary>对照答案 · 第五次该推多远？</summary>
 <div class="tableWrap"><table><thead><tr><th>场景</th><th>第四步位置</th><th>推 20 后误差</th><th>推 60 后误差</th><th>更优动作</th></tr></thead><tbody>${row('standard','固定目标')}${row('slick','低阻尼')}</tbody></table></div>
 <p>目标都在 300 mm，表中距离和绝对误差的单位均为 mm。前四条指令相同，阻尼改变了实际位置，第五步的选择也随之改变。这组数据来自工坊的 MuJoCo 仿真，不能用来评价 JEPA 的性能。</p></details>`
}
function lessonSteps(l){
 const pieces=l.parts.map(([t,b],i)=>`<div class="idea"><h2>${t}</h2><p>${b}</p>${l.code&&i===(l.code==='rail'?1:l.code==='metrics'?2:0)?`<details class="commands" open><summary>${l.code==='metrics'?'读取评测结果':'操作命令'}</summary>${codeBox(l.code)}<small>${l.code==='rail'?'已在 macOS、Python 3.13 上验证。':l.code==='llm'?'需要先启动 Ollama。本站未运行本地模型。':'命令或代码供参考，未在本站环境实跑。'}</small></details>`:''}${l.i===12&&i===1?jepaExample():''}</div>`)
 return pieces.join('')
}
function readSide(l){
 const path=quick?sprint:stages,i=pathIndex(l.i,quick),s=path[i],units=quick?fastIds.map(i=>lessons[i]):s.lessons
 return `<section class="panel"><div class="panelTitle"><h3>${quick?'5 小时上手':'本阶段课程'}</h3><small>${units.filter(m=>isDone(m.i)).length} / ${units.length}</small></div>${units.map(m=>`<div class="${num===m.i?'reading':''}">${lessonLink(m,quick)}</div>`).join('')}<a class="current" href="${routeURL(quick,i)}">${icon('route')}返回学习地图</a></section>
 <section class="panel sideCheck"><h3>${icon('flag')}${quick?'本节验收':'阶段验收'}</h3><b>${s.output}</b><p>${s.pass}</p></section>`
}
function readerActions(l){
 const path=quick?sprint:stages,i=pathIndex(l.i,quick),s=path[i],pending=path.find(t=>!completeStage(t)),end=completeStage(s)
 const nextUnit=s.lessons.find(m=>m.i>l.i&&!isDone(m.i))||s.lessons.find(m=>m.i!==l.i&&!isDone(m.i))
 const follow=path.slice(i+1).find(t=>!completeStage(t))||pending
 let href=routeURL(quick,i),label='回到地图'
 if(end&&follow){href=routeURL(quick,follow.i);label=quick?'下一课':'进入阶段 '+idx(follow.i)}
 else if(!pending)label='查看学习成果'
 else if(nextUnit){href=routeLesson(nextUnit.i,quick);label='学习第 '+(nextUnit.i+1)+' 课'}
 else if(!end&&path[i+1]){href=routeURL(quick,i+1);label=quick?'查看下一课':'预览下一阶段'}
 return `<button id="done" class="${isDone(l.i)?'secondary':'primary'}" data-act="complete">${icon('tick')}${isDone(l.i)?'已完成 · 撤销':'标记完成'}</button><a class="${isDone(l.i)?'primary':'secondary'}" href="${href}">${label}</a>`
}
function lesson(){
 const l=lessons[num],s=stages[l.stage],i=pathIndex(num,quick)
 state.last=num;persist()
 const helper=toolByKey(['hello','paper','aminer','viewer','mujoco','viewer','hello','ollama','rerun','papers','libero','datasets','jepa','rerun','compass','trace','zotero','trace'][num])
 return `<div class="crumb"><a href="${routeURL(quick,i)}">课程目录</a> / ${quick?'5 小时上手':stageName(l.stage)+' · '+s.name} / 第 ${quick?i+1:l.i+1} 课</div>
 <div class="columns reader"><article class="panel prose"><div class="lead"><small>${l.min} 分钟</small> <small>·</small> <small>${l.refs.length} 份资料</small></div>
 <h1>${l.title}</h1><div class="takeaway"><b>重点</b><p>${l.intro}</p></div>${lessonSteps(l)}${num===1?adaBanner():[6,13].includes(num)?adaBanner("runtime"):[8,14].includes(num)?adaBanner("lab"):""}
 <div class="assignment"><h3>${icon('flag')}动手做</h3><p>${l.task}</p>
 <a href="#${l.go}">${titles[l.go]}</a>${relatedBench(l.i)}${l.code==='rail'||l.code==='llm'?`<a href="rail-lab.zip" download="rail-lab.zip">下载实验包</a>`:''}</div>
 ${num===12?answerJEPA():''}<details><summary>自测 · ${l.q}</summary><p>${l.a}</p></details>
 <div class="lessonExtras"><b>推荐工具</b>${dirEntry(helper)}</div>
 <details class="readingList"><summary>原文和操作指南 · ${l.refs.length} 份</summary>${refs(l.refs)}</details>
 <label for="note">本节笔记</label><textarea id="note" placeholder="记下实验结果、失败原因或还没想明白的问题">${esc(state.notes[num])}</textarea>
 <div class="noteHint"><small>笔记保存在本机浏览器</small><button class="small muted" data-act="notes">查看全部笔记</button></div>
 <div class="actions" id="readActions">${readerActions(l)}</div></article><aside class="readerNav">${readSide(l)}</aside></div>`
}
const industryEntries=[
 ['机器人需要记住画面的每个细节吗？','z4','Isaac雅各用物理学的粗粒化作类比。推方块时，速度可能比颜色更重要。若指令是“拿红色那块”，颜色又成了必需信息。','原文与论文各说了什么','I-JEPA 从可见区域预测图像特征。V-JEPA 2-AC 引入动作条件做预测和规划。专栏提到的另一项抓取成绩是转述，不能据此判断模型已能泛化到新物体。','保持方块位置不变，分别换颜色、改变速度，看接下来的动作是否需要调整。',['ijepa','jepa','jepagit'],12],
 ['大模型能直接控制机器人吗？','z1','小七爱coding 展示了高层调度。模型看画面、选按钮，机器人已有的控制器负责把动作做出来。','评论里的不同意见','「事无巨细」提出，接入实时相机和机械臂之后，200 毫秒响应或许已经够用。这取决于目标移动速度和误差要求。','在工坊调节延迟和目标速度，看看目标走了多远。把这段距离与夹爪容差比较。',['sky','er','rtc'],13],
 ['预测画面越准，操作就越稳吗？','z2','CodePoet 提醒读者关注接触、遮挡和长时间累积的偏差。动作决策可能只差指尖附近的几毫米。','评论里的不同意见','AIR 认为不能轻易排除像素预测。phozon 追问是否需要显式求解物理方程。yzhao334 提醒先分清 VLA 和控制器的职责。','对照视频预测与表征预测。固定初态、候选动作和计算时间，比较选出的动作能否把方块推到位。',['visual','jepa'],12],
 ['仿真器、世界模型和策略怎么配合？','z3','先读 Heskey0 第 4 章，认识传感器和仿真器。再看第 6 章，区分预测“会发生什么”和决定“该做什么”。','评论补充的研究','「何亿亿」提到 Neural Motion Simulator。读论文时先看它预测的是哪种物理状态，再判断结论能否用于其他任务。','只改推杆阻尼，记录相同动作的位移差。用这个例子检查模型是否遗漏了关键变量。',['survey','mosim','mj'],4]
]
function industry(){return intro('','行业观察','从 GPT-Ada 等五个案例入手，对照知乎讨论、论文和可复现的实验。')+
 `<div class="columns sub"><section class="observations">${adaFeature()}${industryEntries.map(([title,id,main,tag,reply,act,r,n],i)=>`<article class="panel essay"><div class="row">${ext(src[id],src[id].org+' · 知乎原文','original')}${saveBtn(id)}</div><h2>${title}</h2><p>${main}</p><details ${i===0?'open':''}><summary>${tag}</summary><p>${reply}</p>${links(r)}</details><div class="tryNow"><b>怎么验证</b><p>${act}</p><a href="${lessonURL(n)}">${i===0?'试试颜色与速度实验':lessons[n].title}</a></div></article>`).join('')}</section>
 <aside><section class="panel explain"><h3>哪些岗位用得上？</h3><p>对照小鹏、智元和自变量的公开招聘要求，选出值得补的技能。</p><a class="primary" href="#jobs">看岗位要求</a></section><section class="panel explain"><h3>读论文时一起用</h3>${dirEntry(toolByKey('paper'))}${dirEntry(toolByKey('aminer'))}</section><small>SkyDive、世界模型和具身综述三篇的评论选读于 2026 年 12 月 21 日。12 月 22 日查看 JEPA 专栏时，页面暂无公开评论。</small></aside></div>`}
function jobs(){return intro('CAREER MAP','社招岗位地图','从三份招聘要求里找出能复用的经验。岗位是否仍在招聘，请以原文为准。')+
 `<div class="jobsPath"><a href="#home" class="jobsMap">${icon("route")}算法地图</a><span>选好岗位后，从对应阶段开始准备作品。</span><button data-act="guide" class="pickRoute">帮我选起点</button></div><div class="jobGrid">${[
 ['xp','优先对照','交互式后训练、工具使用、长程决策与数据质量。已有的 VLM 训练和 Agent 经验可以直接关联。','对照使用新旧观测的两组轨迹，演示如何把错误片段改成纠正示例。','你如何判断任务完成？何时放弃旧记忆？',8,2],
 ['agi','系统落地','职责跨越数据管线、仿真、评测、Agent 记忆与重规划，涉及从仿真到真机的完整交付。','带上能回放失败的测试脚本，标明版本。说清相机标定、时钟同步和真机部署中自己做过的部分。','仿真能复现的失败，真机有哪些额外变量？',14,1],
 ['x2','评测方向','该岗位偏测试开发，关注分层场景、连续动作、端到端时延和纠偏。岗位要求 3 年以上相关算法评测经验，四年总工龄需拆开看。','整理一组回归用例，写清改动、通过条件、总局数和失败原因。','一次控制回归怎样触发版本拦截？',16,4]
 ].map(([id,tag,t,w,q,n,target],i)=>`<article class="panel job a${i}"><span class="stageTag">${tag}</span><h2>${src[id].title}</h2><small>${src[id].org}</small><p>${t}</p><h3>面试时带什么</h3><p>${w}</p><h3>可能被问到</h3><p>${q}</p><div class="actions">${ext(src[id],'岗位原文','primary')}<a href="${lessonURL(n)}">相关课程</a>${saveBtn(id)}</div><a class="jobStage" href="${routeURL(false,target)}">${icon("route",17)}配套课程 · ${stages[target].short}</a></article>`).join('')}</div><div class="panel essay"><h2>联系团队前，先查清交付条件</h2><p>上面的飞书职位取自企业招聘页的公开索引，实际任职要求、在招状态与工作地点以最新原页为准。反向面试时，询问失败轨迹如何回收、真机排期怎样分配、谁有权判定动作完成，以及最近一次模型上线前的回归标准。</p><a class="lessonJump" href="#industry">${icon('book')}返回行业观察</a></div>`}
function matches(s,q){return s.toLowerCase().includes(q.trim().toLowerCase())}
function library(saved){
 const items=saved?state.saved.map(id=>src[id]).filter(Boolean):sources
 return intro(saved?'BOOKMARKS':'RESOURCE LIBRARY',saved?'我的收藏':'资料库',saved?'收藏的工具和资料保存在当前浏览器，可以和笔记一起导出。':`精选 ${sources.length} 份资料，按研究问题直达论文、源码、实操指南和岗位原文。`)+
 `<div class="panel lib"><div class="libbar"><label class="input">${icon('search')}<input type="search" id="libq" placeholder="搜索标题、作者、关键词" aria-label="搜索资料"></label><button class="secondary" data-act="export">${icon('download',16)}导出笔记与收藏</button></div>
 <div class="chips">${['全部',...new Set(items.map(s=>s.type))].map(t=>`<button class="${filter===t?'chosen':''}" data-filter="${t}">${t}</button>`).join('')}</div>
 <div id="results"></div></div>`
}
function showLib(){
 let rows=(page==='saved'?Object.values(src):sources).filter(s=>(page!=='saved'||state.saved.includes(s.id))&&(filter==='全部'||filter===s.type)&&matches([s.type,s.title,s.hint,s.org].join(' '),query))
 $('#results').innerHTML=rows.length?`<small>共 ${rows.length} 份</small>${refs(rows.map(s=>s.id))}`:`<div class="empty">${icon('save',30)}<h3>${page==='saved'&&!state.saved.length?'还没有收藏的资料':'没有匹配的资料'}</h3>${page==='saved'&&!state.saved.length?'<a href="#library">去资料库浏览</a>':'<button data-act="clear">清除筛选条件</button>'}</div>`
}


let caseKey='shift',step=0
const caseNames={normal:'固定目标',shift:'目标前移',slick:'低阻尼',retreat:'目标后移'}
const caseText={
 normal:'目标固定在 300 mm。两种方案都能通过，增加反馈在这个例子中反而增加了工具调用。',
 shift:'第 2 次推进后，目标从 300 mm 移至 380 mm。旧脚本按原计划停止，反馈策略会继续前进。',
 slick:'滑轨粘性阻尼从 4 降至 0.32 N·s/m。推杆停止后，方块仍会往前滑。留意位置与指令位移的差值。',
 retreat:'第 2 次推进后，目标退至 100 mm。推杆没有向左的技能，识别到越界也无法挽回。'}
const getRuns=()=>traces.filter(r=>r.case===caseKey)
const maxStep=()=>Math.max(...getRuns().map(r=>r.steps.length))
function lab(){return intro('PRACTICE LAB','实战工坊','先选一个练习，或在下方回放实验，看看两种策略为什么会给出不同的结果。')+
 `<section class="labDrills"><h2>站内练习</h2>${drillMenu()}</section>${adaBanner('lab')}<section class="panel work"><div class="panelTitle"><h2>MuJoCo 轨道推块</h2><a download="rail-lab.zip" href="rail-lab.zip" class="primary">${icon('download')}下载实验包</a></div>
 <p>把方块中心推到目标 ±15 mm 内并正常停止。推杆只能向右。以下是 CPU 仿真记录，逐步展示每个技能结束时的状态。</p>
 <div class="chips" id="cases">${Object.entries(caseNames).map(([k,n])=>`<button data-case="${k}" class="${caseKey===k?'chosen':''}">${n}</button>`).join('')}</div>
 <div id="replay"></div><div class="player"><button class="primary" data-act="play" id="play"></button><button data-act="back" class="secondary">上一步</button><button data-act="step" class="secondary">下一步</button><input type="range" min="0" value="${step}" id="step" aria-label="轨迹步数"><span id="at"></span></div>
 <div class="tip" id="caseText"></div>
 <details><summary>查看当前步骤的原始 JSON</summary><pre id="raw"></pre></details>
 </section><div class="columns sub labBottom"><div>
 <section class="panel essay"><h2>响应 200 ms 够用吗？</h2><p>固定动作频率，假设每次都要等推理完成，再完整执行前缀。拖动滑块，观察同步等待和目标移动带来的代价。</p>
 ${[['hz','动作频率',1,100,20,'Hz'],['k','执行步数',1,50,10,'步'],['lag','端到端延迟',0,600,200,'ms'],['v','目标速度',0,100,20,'cm/s']].map(([id,l,a,b,v,unit])=>`<label class="slider">${l}<input type="range" data-unit="${unit}" id="${id}" min="${a}" max="${b}" value="${v}"><output for="${id}"></output></label>`).join('')}
 <div id="timing"></div><small>简化估算。执行时间 = 步数 ÷ 频率，执行占比 = 执行时间 ÷（执行时间 + 等待时间）。匀速位移只覆盖等待窗口。异步策略需另建时间线。</small>${links(['rtc','z1'])}</section>
 <section class="panel essay"><h2>在本机复现并接入 LLM</h2><p>下载并解压实验包，进入 rail.py 所在目录。下面的规则实验已用 macOS、Python 3.13、MuJoCo 3.3.7 跑通。轨道用一维关节和无重力接触模型，不含相机或真机控制。</p>${codeBox('rail')}<p>可选步骤。在本机启动 Ollama 服务后，把规划器替换为读取结构化状态的语言模型。这部分未在本机跑模型。默认提示词包含阈值规则，删去规则再比较，能检查模型是否理解动作约束。</p>${codeBox('llm')}${links(['ms','ollama'])}</section></div>
 <aside><section class="panel explain"><h3>自己选一次动作</h3><p>输入工具指令，试试如何应对目标变化。完成后可诊断整局轨迹。</p><a href="#tools/agent" class="primary">工具调用练习</a><a class="lessonJump" href="#tools/trace">诊断本机轨迹</a></section><section class="panel explain"><h3>从仿真到 VLA</h3>${[4,7,10,14].map(i=>lessonLink(lessons[i])).join('')}</section><section class="panel"><h3>实验依赖与源码</h3>${refs(['ms','lerobot','cfg','issue'],true)}</section></aside></div>`}
function draw(){
 let runs=getRuns()
 $('#replay').innerHTML=runs.map((r,i)=>{
 const a=r.steps[Math.min(step,r.steps.length)-1],v=a?.after||r.steps[0].before,end=step>=r.steps.length
 const pos=x=>(x+78)/5.42
 return `<div class="lane ${i?'feedback':''}"><div class="panelTitle"><b>${i?'规则闭环':'固定计划'}</b><span>${end?(r.success?'达标':'未达标'):a?.tool||'初始状态'}</span></div>
 <div class="track"><div class="target" style="left:${pos(v.target)}%"></div><div class="tipper" style="left:${pos(v.tip)}%"></div><div class="block" style="left:${pos(v.center)}%"></div></div>
 <div class="laneInfo"><span>中心 ${v.center.toFixed(1)} mm</span><span>目标 ${v.target} mm</span><span>偏差 ${v.gap.toFixed(1)} mm</span><span>${v.t.toFixed(1)} s</span></div></div>`}).join('')
 $('#caseText').innerHTML=`<b>${caseNames[caseKey]}</b>　${caseText[caseKey]} <small>虚线框表示目标容差，偏差 = 目标 − 中心。按工具序号对齐，两条轨迹的仿真时间可能不同。</small>`
 $('#step').max=maxStep();$('#step').value=step;$('#at').textContent=step+' / '+maxStep()
 $('#play').innerHTML=timer?icon('pause',15)+'暂停':icon('play',15)+(step===maxStep()?'重播':'播放')
 $('[data-act="back"]').disabled=!step;$('[data-act="step"]').disabled=step===maxStep()
 $('#raw').textContent=JSON.stringify(runs.map(r=>({mode:r.mode,step:Math.min(step,r.steps.length),data:step?r.steps[Math.min(step,r.steps.length)-1]:r.steps[0].before})),null,2)
}
function stop(){clearInterval(timer);timer=null}
function timing(){
 const [h,k,l,v]=$$('.slider input').map(e=>{e.nextElementSibling.value=e.value+' '+e.dataset.unit;return Number(e.value)})
 const t=k*1000/h
 $('#timing').innerHTML=[['执行时间',+t.toFixed(1)+' ms'],['执行占比',(100*t/(t+l)).toFixed(1)+'%'],['等待期间位移',+(l*v/100).toFixed(2)+' mm']].map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join('')
}
const modal=$('#modal')
function pop(title,html){
 modal.innerHTML=`<div class="panelTitle"><h2 id="dlgTitle">${title}</h2><button aria-label="关闭" data-act="close">${icon('close',24)}</button></div>${html}`;modal.setAttribute('aria-labelledby','dlgTitle');if(!modal.open)modal.showModal()
}
function showSearch(){
 const q=$('#globalq').value.trim(),ls=lessons.filter(l=>matches([l.title,l.intro,stages[l.stage].name,...l.parts.flat()].join(' '),q)),rs=sources.filter(s=>matches([s.title,s.hint,s.org,s.type].join(' '),q))
 const kt=algoSearch(q)+(q&&matches('GPT-Ada GPT Ada Voyager 所了个长 UltraFast GR00T Lento RSI 推理加速 RUA 观察时机',q)?adaBanner():'')+dirSearch(q)+benchSearch(q)
 $('#hits').innerHTML=q?`${kt}${ls.length?'<h3>课程</h3>'+ls.map(lessonLink).join(''):''}${rs.length?'<h3>资料</h3>'+refs(rs.map(s=>s.id)):''}${kt||ls.length+rs.length?'':'<p>没有找到匹配的课程、工具或资料</p>'}`:`<h3>推荐搜索</h3><div class="chips">${['Flow Matching','模仿学习','GPT-Ada','JEPA','Skill','VLA','大模型','MuJoCo','工具调用','社招','飞书'].map(t=>`<button data-q="${t}">${t}</button>`).join('')}</div>`
}
function search(){
 pop('搜索算法、课程和资料',`<label class="input">${icon('search')}<input id="globalq" autocomplete="off" type="search" placeholder="算法、课程、工具或论文" aria-label="全站搜索"></label><div id="hits"></div>`)
 $('#globalq').focus();showSearch()
}
function notes(){
 const entries=lessons.filter(l=>state.notes[l.i]?.trim())
 pop('学习笔记',(entries.map(l=>`<a href="${lessonURL(l.i)}" class="noted"><b>${l.title}</b><p>${esc(state.notes[l.i])}</p></a>`).join('')||`<div class="empty"><p>在算法地图中点击「记录当前实验」，或在课程末尾写笔记，都能在这里查看。</p><a href="${lessonURL(lessons.find(l=>!isDone(l.i))?.i??0)}">进入课程</a></div>`)+`<button class="secondary" data-act="export">${icon('download')}导出进度、笔记与收藏</button>`)
}
function referenceURL(id){
 if(!id.startsWith('tool-'))return src[id].url
 const key=src[id].key
 return skillDocs[key]?'https://phenixzhang.github.io/embodied-ai-lab/#tools/item/'+key:toolByKey(key).url
}
function exportMd(){
 const md='# 具身研习所 · 学习记录\n\n'+lessons.map(l=>`- [${isDone(l.i)?'x':' '}] ${l.title}\n\n${state.notes[l.i]||''}`).join('\n\n')+'\n\n## 收藏\n\n'+state.saved.map(id=>`- [${src[id].title}](${referenceURL(id)})`).join('\n')
 const a=document.createElement('a');a.download='具身研习所-学习记录.md';a.href=URL.createObjectURL(new Blob([md],{type:'text/markdown;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
let pendingStop='',atlasTarget=''
function render(reset=true){
 stop();modal.close()
 let [name,n,mode]=location.hash.slice(1).split('/')
 if(name==='home'&&/^[1-6]$/.test(n||''))name='courses'
 page=Object.hasOwn(titles,name)||name==='lesson'?name:'home';num=Math.max(0,Math.min(17,(parseInt(n)||1)-1))
 quick=mode==='fast'&&fastIds.includes(num)
 drill=page==='tools'&&kitList.some(t=>t.key===n)
 const adaView=page==='industry'&&n==='ada'?(Object.hasOwn(adaSections,mode)?mode:'read'):''
 const picked=page==='tools'&&n==='item'&&toolByKey(mode)
 if(reset){query='';filter='全部';step=0}
 document.title=(adaView?'GPT-Ada · '+adaSections[adaView]:page==='lesson'?lessons[num].title:page==='home'?(topicById(n)?.name||'具身智能算法地图'):picked?picked.title:titles[page])+' · 具身研习所'
 header()
 $('#app').innerHTML=({home,courses,fast,lesson,industry:()=>adaView?adaPage(adaView):industry(),jobs,lab,tools:()=>drill?toolkit():picked?toolDetail(picked):toolsPage(),library:()=>library(false),saved:()=>library(true)})[page]()
 if(page==='home')mountAtlas()
 if(page==='courses'||page==='fast')setupMap()
 if(adaView)mountAda(adaView)
 if(drill)mountBench()
 if($('#motionResult'))jepaRender()
 if(page==='lab'){draw();timing()}if($('#libq')){$('#libq').value=query;showLib()}
 if(page==='home'&&atlasTarget)focusAtlasTarget(atlasTarget)
 else if(pendingStop===location.hash&&pendingStop&&$('#stageDetail'))revealStop()
 else if(reset)window.scrollTo(0,0)
 pendingStop=''
 atlasTarget=''
}
window.addEventListener('hashchange',()=>render())
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}})
document.addEventListener('input',e=>{
 let t=e.target
 if(t.id==='toolq'){term=t.value;$('#dirResults').innerHTML=dirCards()}
 if(t.id==='note'){state.notes[num]=t.value;persist()}
 if(t.id==='libq'){query=t.value;showLib()}
 if(t.id==='globalq')showSearch()
 if(t.id==='step'){stop();step=+t.value;draw()}
 if(t.matches('.slider input'))timing()
})
document.addEventListener('click',async e=>{
 if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}
 const a=e.target.closest('a')
 if(a?.getAttribute('href')?.startsWith('#')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  modal.close()
  if(a.matches('.kTopic,.kNeighbor,.kSearchHit,.kStep,.kFault,.kClear')){
   const target=a.matches('.kFault,.kClear')?'map':'detail'
   if(a.hash===location.hash){e.preventDefault();focusAtlasTarget(target)}
   else atlasTarget=target
  }else if(a.matches('.mapPoint,[data-guide-link]')){
   if(a.hash===location.hash){e.preventDefault();revealStop()}
   else pendingStop=a.hash
  }else if(a.hash===location.hash)window.scrollTo(0,0)
 }
 let b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 toolClick(b)
 if(d.tint!=null||d.motion!=null){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');jepaRender()}
 if(d.mark){
   const id=d.mark,saved=state.saved.includes(id)
   if(saved)state.saved=state.saved.filter(x=>x!==id);else state.saved.push(id)
   persist();$$('[data-mark="'+id+'"]').forEach(m=>m.outerHTML=saveBtn(id))
   if(page==='saved'){if(!state.saved.some(k=>src[k].type===filter))filter='全部';$('#app').innerHTML=library(true);$('#libq').value=query;showLib()}
   notify(saved?'已取消收藏':'已添加到我的收藏')
 }
 if(d.copy){
   try{await navigator.clipboard.writeText(snippets[d.copy]);notify('代码已复制')}catch{const range=document.createRange();range.selectNodeContents(b.nextElementSibling);getSelection().removeAllRanges();getSelection().addRange(range);notify('代码已选中，请使用系统复制快捷键')}
 }
 if(d.q){$('#globalq').value=d.q;showSearch();$('#globalq').focus()}
 if(d.filter){filter=d.filter;$$('[data-filter]').forEach(x=>x.classList.toggle('chosen',x.dataset.filter===filter));showLib()}
 if(d.case){stop();step=0;caseKey=d.case;$$('[data-case]').forEach(x=>x.classList.toggle('chosen',x.dataset.case===caseKey));draw()}
 switch(d.act){
 case 'clear':filter='全部';query='';render(false);break
 case 'search':search();break
 case 'close':modal.close();break
 case 'notes':notes();break
 case 'guide':guideStart();break
 case 'map-index':mapIndex(page==='fast');break
 case 'export':exportMd();break
 case 'complete':{
   if(isDone(num))state.done=state.done.filter(n=>n!==num);else state.done.push(num)
   persist()
   $('#readActions').innerHTML=readerActions(lessons[num]);$('.readerNav').innerHTML=readSide(lessons[num])
   const route=quick?sprint:stages
   notify(!isDone(num)?'已撤销完成标记':route.every(completeStage)?'这条路线已学完，可以导出学习记录':completeStage(route[pathIndex(num,quick)])&&!quick?'本阶段已完成，准备进入下一阶段':'本节已完成')
   break}
 case 'play':
   if(timer)stop();else{if(step===maxStep())step=0;timer=setInterval(()=>{step++;if(step>=maxStep())stop();draw()},900)}
   draw();break
 case 'step':case 'back':stop();step+=d.act==='step'?1:-1;draw();break
 }
})
render()
