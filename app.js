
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
const navs={home:'学习路线',industry:'行业观察',lab:'实战工坊',tools:'学习工具',library:'资料库'}
const titles={...navs,fast:'5 小时速览',jobs:'岗位地图',saved:'我的收藏'}
const KEY='embodied.lab.user.1'
let state={done:[],saved:[],notes:{},last:0}
try{Object.assign(state,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
const fastIds=[0,1,2,4,7]
let quick=false
let openStages=new Set(), page='home', num=0, filter='全部', query='', lastToast, timer, isAll=false
function notify(msg){$('#toast').textContent=msg;$('#toast').classList.add('show');clearTimeout(lastToast);lastToast=setTimeout(()=>$('#toast').classList.remove('show'),2450)}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch{notify('当前浏览器限制存储，请及时导出笔记。')}}
const isDone=i=>state.done.includes(i)
const next=()=>!isDone(state.last)?state.last:lessons.find(l=>!isDone(l.i))?.i??0
const lessonURL=i=>`#lesson/${i+1}`
const stageName=i=>'阶段 '+idx(i)
const art=i=>`<div class="art a${i}" aria-hidden="true"><span style="background-position:${i%3*50}% ${Math.floor(i/3)*100}%"></span></div>`
function header(){
 const here=['lesson','fast'].includes(page)?'home':page==='jobs'?'industry':page
 $('#head').innerHTML=`<div class="wrap navline"><a href="#home" class="brand"><img width="38" height="38" alt="" src="art/logo.svg">具身研习所</a>
 <nav>${Object.entries(navs).map(([k,v])=>`<a href="#${k}" ${here===k?'aria-current="page"':''}>${v}</a>`).join('')}</nav>
 <div class="tools"><button class="searchOpen" data-act="search" aria-label="搜索课程、工具和资料">${icon('search',19)}<span>搜索课程、工具和资料</span><kbd>⌘ K</kbd></button><a href="#saved" class="saved ${page==='saved'?'active':''}">${icon('save',20)}我的收藏</a></div></div>`
}
function saveBtn(id){
 const saved=state.saved.includes(id)
 return `<button data-mark="${id}" class="mark ${saved?'on':''}" title="${saved?'取消收藏':'收藏'}" aria-pressed="${saved}" aria-label="${saved?'取消收藏':'收藏'} ${esc(src[id].title)}">${icon('save',19)}</button>`
}
const badges={'GitHub':'GH','招聘':'聘','知乎':'知','飞书':'飞','视频':'▶','技术博客':'文','平台文档':'HF','论文':'arXiv'}
function badge(s){
 let b=badges[s.type],c='s'+Object.keys(badges).indexOf(s.type)
 if(s.id==='er'){b='G';c='sg'}else if(s.id==='ms'||s.id==='mj'){b='MJ';c='sm'}
 else if(['pi','ollama','sky'].includes(s.id)){b=s.id==='pi'?'π':'◎';c='sk'}
 else if(s.id==='smol'||b==='HF'){b='🤗';c='sh'}
 if(s.type==='GitHub')b='<svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .7A11.5 11.5 0 0 0 8.36 23.1c.57.1.78-.25.78-.54v-2.14c-3.2.7-3.87-1.36-3.87-1.36-.52-1.32-1.28-1.67-1.28-1.67-1.04-.71.08-.7.08-.7 1.15.09 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.95.1-.75.4-1.25.73-1.53-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.95 10.95 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.13c0 .3.21.65.8.54A11.5 11.5 0 0 0 12 .7Z"/></svg>'
 return `<span aria-hidden="true" class="badge ${c}">${b}</span>`
}
const ext=(s,html,cl='')=>`<a class="${cl}" href="${s.url}" target="_blank" rel="noopener noreferrer">${html}</a>`
function refRow(id,mini=false){
 const s=src[id]
 return `<div class="reference ${mini?'mini':''}">${ext(s,`${badge(s)}<div><strong>${s.title}</strong><small>${mini?(s.type==='论文'?s.org:s.type+' · '+s.org.split(' · ')[0]):s.type+' · '+s.org}</small>${mini?'':`<p>${s.hint}</p>`}</div>`,'resBody')}${saveBtn(id)}</div>`
}
const refs=(ids,mini=false)=>`<div class="refs">${ids.map(id=>refRow(id,mini)).join('')}</div>`
const links=ids=>`<div class="refLinks">${ids.map(k=>ext(src[k],icon('link',15)+src[k].title)).join('')}</div>`
function lessonLink(l){
 return `<a class="lessonLink" href="${lessonURL(l.i)}"><span class="indicator ${isDone(l.i)?'done':''}">${isDone(l.i)?icon('tick',14):icon('play',12)}</span><span>${l.title}</span><small>${l.min} 分钟</small></a>`
}
function card(s){
 const opened=openStages.has(s.i),done=s.lessons.filter(l=>isDone(l.i)).length
 return `<article class="panel stage a${s.i}"><button class="stageTop" data-stage="${s.i}" aria-expanded="${opened}" aria-controls="stage${s.i}">${art(s.i)}
 <div class="stageInfo"><div class="stageline"><span class="stageTag">${stageName(s.i)}</span><h3>${s.name}</h3></div>
 <p>${s.desc}</p><div class="meta"><span>${icon('book',16)}${done?done+' / ':''}3 节课</span><span>${icon('clock',16)}${s.h} 小时</span><span>${icon('folder',16)}${s.refs.length} 份资料</span></div></div>
 <span class="toggle ${opened?'open':''}">${icon(done===3&&!opened?'tick':'down',19)}</span></button>
 <div class="lessonList" id="stage${s.i}" ${opened?'':'hidden'}>${s.lessons.map(lessonLink).join('')}</div></article>`
}
function progress(){
 const n=state.done.length,p=Math.round(n/lessons.length*100),s=stages[lessons[next()].stage]
 return `<section class="panel progress"><div class="panelTitle"><h3>学习进度</h3><button class="muted small" data-act="notes">${icon('note',16)}学习笔记</button></div>
 <div class="total"><div class="ring" style="--p:${p}%"><strong>${p}<span>%</span></strong></div><div class="nums"><p>已完成课程 <b>${n} <span>/ 18</span></b></p><p>已完成阶段 <b>${stages.filter(s=>s.lessons.every(l=>isDone(l.i))).length} <span>/ 6</span></b></p></div></div>
 <a class="current" href="${lessonURL(next())}">${icon('flag',16)}${n===18?'已学完全部课程，重新复习':stageName(s.i)+' · '+s.name}</a></section>`
}
const featured=()=>`<section class="panel featured"><div class="panelTitle"><h3>精选资料</h3><a class="muted small" href="#library">查看全部</a></div>${refs(['lerobot','smol','z3','sp','cn'],true)}</section>`
function home(){
 const done=state.done.length
 return `<section class="hero"><div class="heroImage"></div><div class="heroCopy"><div class="kicker"><i></i> EMBODIED AI</div>
 <h1>具身智能<span>实战路线</span></h1><p>从大模型算法到具身大脑，掌握机器人感知、决策与执行闭环。</p>
 <div class="heroActions"><a href="${lessonURL(next())}" class="primary">${icon('play',17)}${done===18?'重新复习':done||state.last?'继续学习':'开始学习'}</a>
 <div class="stats"><span>${icon('layers',18)}6 个阶段</span><span>${icon('book',18)}18 节课</span><span>${icon('clock',18)}约 24 小时</span></div></div></div></section>
 <div class="columns"><section class="map"><div class="sectionTitle"><h2>学习路线</h2><a class="shortcut" href="#fast">${icon('bolt',16)}5 小时速览</a><button class="muted" data-act="all">${icon('expand',17)}${openStages.size===6?'全部收起':'全部展开'}</button></div>
 <div id="stageList">${stages.map(card).join('')}</div></section><aside>${progress()}${featured()}<a class="panel sideJob" href="#jobs">${icon('flag')}社招岗位与作品对照</a></aside></div>`
}


function intro(k,title,desc){return `<div class="pageIntro"><div class="kicker"><i></i>${k}</div><h1>${title}</h1><p>${desc}</p></div>`}
function codeBox(k){return `<div class="code"><button data-copy="${k}">${icon('copy',15)}复制</button><pre><code>${esc(snippets[k])}</code></pre></div>`}
function fast(){
 const tips=['画出任务分层，明确每个接口的输入与验收条件。','对读三篇知乎和评论，对一条判断设计反例。','拆解社招样本，挑一份 JD 写出匹配项和实机缺口。','在 CPU 上跑完固定脚本和规则反馈，保存失败轨迹。','把规则换成语言模型，比较格式遵从、状态更新和执行误差。']
 return intro('QUICK START','5 小时速览','适合已做过多模态推理、后训练和 Agent 的工程师。预计 2 小时看行业与岗位，3 小时完成首次仿真和模型接入。环境安装与下载时间另计。')+
 `<div class="columns sub"><section class="panel sprint">${fastIds.map((i,n)=>`<a href="${lessonURL(i)}/fast" class="fastRow">${art(lessons[i].stage)}<div><h3>${lessons[i].title}</h3><p>${tips[n]}</p></div><small>${isDone(i)?'已完成':lessons[i].min+' 分钟'}</small></a>`).join('')}</section>
 <aside><section class="panel explain"><h3>结束时你应该能展示</h3><p>一份岗位能力对照、一条闭环成功轨迹、一条无法恢复的失败轨迹。能说明模型看到了什么、执行器能做什么、谁来判断完成。</p><a href="#lab" class="primary">打开实战工坊</a></section>
 <section class="panel explain"><h3>有更多时间？</h3><p>继续补齐观测对齐、工具约束和 VLA 评测，用真实实验记录准备项目面试。</p><a href="#home" class="secondary">完整学习路线</a></section></aside></div>`
}
function lesson(){
 const l=lessons[num],s=stages[l.stage]
 state.last=num;persist();openStages.add(l.stage)
 return `<div class="crumb"><a href="#home">学习路线</a>${quick?' / <a href="#fast">5 小时速览</a>':''} / ${stageName(l.stage)} / 第 ${num%3+1} 节</div>
 <div class="columns reader"><article class="panel prose a${l.stage}">
 <div class="lead"><span class="stageTag">${s.name}</span> <small>${l.min} 分钟 · ${l.refs.length} 份资料</small></div>
 <h1>${l.title}</h1><p class="intro">${l.intro}</p>
 ${l.parts.map(([t,b],i)=>`<h2>${t}</h2><p>${b}</p>${l.code&&(i===(l.code==='rail'?1:l.code==='metrics'?2:0))?codeBox(l.code):''}`).join('')}
 ${l.code?`<small>${l.code==='rail'?'已用 Python 3.13 在 macOS 上验证 CPU 版。':l.code==='llm'?'可选推理模板，需自行启动 Ollama，未做实际模型推理。':'参考命令或代码片段，未在本站环境运行。'}</small>`:''}
 <div class="assignment"><h3>${icon('flag')}本节交付</h3><p>${l.task}</p>
 <a href="#${l.go}">${titles[l.go]}</a>${relatedBench(l.i)}${l.code==='rail'||l.code==='llm'?`<a href="rail-lab.zip" download="rail-lab.zip">下载实验包</a>`:''}</div>
 <details><summary>自测 · ${l.q}</summary><p>${l.a}</p></details>
 <h2>原文与实操资料</h2>${refs(l.refs)}
 <label for="note">本节笔记</label><textarea id="note" placeholder="写下你的实验结果、失败原因或面试追问…">${esc(state.notes[num])}</textarea>
 <div class="noteHint"><small>进度与笔记保存在当前浏览器</small><button class="small muted" data-act="notes">查看全部笔记</button></div>
 <div class="actions"><button id="done" class="${isDone(num)?'secondary':'primary'}" data-act="complete">${icon('tick')}${isDone(num)?'已完成 · 撤销':'标记完成'}</button><a class="secondary" href="${quick?(num===7?'#fast':lessonURL(fastIds[fastIds.indexOf(num)+1])+'/fast'):num===17?'#home':lessonURL(num+1)}">${quick?(num===7?'返回速览':'速览下一节'):num===17?'返回路线':'下一节课'}</a></div>
 </article><aside class="readerNav"><section class="panel"><div class="panelTitle"><h3>本阶段课程</h3><small>${stageName(l.stage)}</small></div>${s.lessons.map(m=>`<div class="${num===m.i?'reading':''}">${lessonLink(m)}</div>`).join('')}<a class="current" href="#home">${icon('route')}全部学习路线</a></section>${progress()}</aside></div>`
}
const industryEntries=[
 ['通用 Agent 能接管机器人的哪一层？','z1','让桌面代理看摄像画面、按步进按钮，展示了高层任务调度的一种接法。答主特别提醒，灵巧手演示里的底层控制器也承担了工作，剪辑或少量试验很难说明可靠性。','「事无巨细」提出，如果改成实时传感与机械臂接口，200 ms 响应可能已经够用。这个数字是评论里的假设。','把端到端延迟、执行频率和局部反馈分别记录。200 ms 对静止目标和移动目标有什么差别？用工坊的时延计算器算一次，再读 DeepMind 如何把成功检测接回任务循环。',['sky','er','rtc'],13],
 ['只预测像素，有可能学到控制吗？','z2','CodePoet 强调接触、遮挡、多频率信号与长程漂移，主张优先建模与控制相关的状态。文中的行业占比和性能跌幅缺少统一评测条件，这里不作为行业统计。','AIR 提醒，不能提前排除从像素学习控制的可能。phozon 进一步追问，生物行动时也无需显式求解每条物理方程。yzhao334 则强调 VLA 和控制的分工。','对读 Visual Foresight 的视频预测控制与 V-JEPA 2-AC 的潜空间规划。用同一初态、行动候选、时间预算评估任务完成与动作排序。两篇论文各自的分数不能直接排名。',['visual','jepa'],12],
 ['仿真器、世界模型和策略怎样配合？','z3','Heskey0 的梳理能帮你建立文献索引。先读第 4 章了解传感器、关节和仿真平台，再去第 6 章查动作条件下的状态推演。仿真的可信范围取决于模型与参数。','「何亿亿」补充了 Neural Motion Simulator。这个例子把注意力从画面质量移到未来物理状态，值得回到原论文核对预测对象与评测任务。','在 MuJoCo 中只改阻尼，记录相同指令下方块的位置偏差。再读 MoSim 的状态预测问题，区分运动任务和桌面操作中各自需要的数据。',['survey','mosim','mj'],4]
]
function industry(){return intro('FIELD NOTES','行业观察','对读知乎正文、公开评论与研究原文。把立场放回具体任务，看看哪些判断能被实验检验。')+
 `<div class="columns sub"><div>${industryEntries.map(([title,id,main,reply,act,r,n],i)=>`<article class="panel essay"><div class="row"><span class="badge s2">知</span>${ext(src[id],src[id].org+' · 查看原文与评论','original')}</div><h2>${title}</h2><p>${main}</p><div class="quote"><b>评论里的另一条线索</b><p>${reply}</p></div><h3>怎样验证</h3><p>${act}</p>${links(r)}<a class="lessonJump" href="${lessonURL(n)}">${icon('book')}相关课 · ${lessons[n].title}</a></article>`).join('')}
 <article class="panel essay"><h2>研究进展怎样变成岗位要求？</h2><p>从公开案例看，有团队把推理模型接到技能和验收工具上，也有团队用异构数据训练通用动作策略、再通过真实交互改进。两类工作都要求能追踪模型在执行中的失败。选择岗位时，先问自己将交付的是决策系统、模型权重，还是评测与部署工具。</p>${links(['er','pi','rl','openpi'])}<a class="lessonJump" href="#jobs">${icon('flag')}对照三份真实岗位</a></article>
 </div><aside><section class="panel explain"><h3>先看岗位，再选主线</h3><p>优先对照具身智能体与后训练方向，再看仿真交付、真机经验和评测年限的要求。</p><a class="primary" href="#jobs">查看岗位地图</a></section>${featured()}<small>评论为 2026 年 12 月 21 日可见内容的选读，未覆盖所有楼中楼。观点仅作为实验线索。</small></aside></div>`}
function jobs(){return intro('CAREER MAP','社招岗位地图','把四年大模型经验拆成可核验的能力。以下是三份岗位样本，不能据此推断招聘占比或当前空缺。')+
 `<div class="jobGrid">${[
 ['xp','优先对照','交互式后训练、工具使用、长程决策与数据质量。已有的 VLM 训练和 Agent 经验可以直接关联。','交一组有无状态更新的配对轨迹，以及把错误轨迹转成纠正示教的方案。','你如何判断任务完成？何时放弃旧记忆？',8],
 ['agi','补齐交付经验','职责跨越数据管线、仿真、评测、Agent 记忆与重规划，涉及从仿真到真机的完整交付。','交一套版本化 Harness 和失败回放。单列相机标定、系统时钟与实机部署经验缺口。','仿真能复现的失败，真机有哪些额外变量？',14],
 ['x2','评测方向','该岗位偏测试开发，关注分层场景、连续动作、端到端时延和纠偏。岗位要求 3 年以上相关算法评测经验，四年总工龄需拆开看。','交一个回归用例库，含扰动定义、通过条件、分母和失败轨迹。','一次控制回归怎样触发版本拦截？',16]
 ].map(([id,tag,t,w,q,n],i)=>`<article class="panel job a${i}"><span class="stageTag">${tag}</span><h2>${src[id].title}</h2><small>${src[id].org}</small><p>${t}</p><h3>作品证据</h3><p>${w}</p><h3>模拟追问</h3><p>${q}</p><div class="actions">${ext(src[id],'岗位原文','primary')}<a href="${lessonURL(n)}">相关课程</a>${saveBtn(id)}</div></article>`).join('')}</div><div class="panel essay"><h2>联系团队前，先查清交付条件</h2><p>上面的飞书职位取自企业招聘页的公开索引，实际任职要求、在招状态与工作地点以最新原页为准。反向面试时，询问失败轨迹如何回收、真机排期怎样分配、谁有权判定动作完成，以及最近一次模型上线前的回归标准。</p><a class="lessonJump" href="#industry">${icon('book')}返回行业观察</a></div>`}
function matches(s,q){return s.toLowerCase().includes(q.trim().toLowerCase())}
function library(saved){
 const items=sources.filter(s=>!saved||state.saved.includes(s.id))
 return intro(saved?'BOOKMARKS':'RESOURCE LIBRARY',saved?'我的收藏':'资料库',saved?'收藏的原文保存在当前浏览器，可和学习笔记一起导出。':`精选 ${sources.length} 份资料，按研究问题直达论文、源码、实操指南和岗位原文。`)+
 `<div class="panel lib"><div class="libbar"><label class="input">${icon('search')}<input type="search" id="libq" placeholder="搜索标题、作者、关键词" aria-label="搜索资料"></label><button class="secondary" data-act="export">${icon('download',16)}导出笔记与收藏</button></div>
 <div class="chips">${['全部',...new Set(items.map(s=>s.type))].map(t=>`<button class="${filter===t?'chosen':''}" data-filter="${t}">${t}</button>`).join('')}</div>
 <div id="results"></div></div>`
}
function showLib(){
 let rows=sources.filter(s=>(page!=='saved'||state.saved.includes(s.id))&&(filter==='全部'||filter===s.type)&&matches([s.type,s.title,s.hint,s.org].join(' '),query))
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
function lab(){return intro('PRACTICE LAB','实战工坊','用同一组初态对照固定计划和闭环反馈，逐步追踪一次失败。可下载源码在本机复现，再换成本地语言模型。')+
 `<section class="panel work"><div class="panelTitle"><h2>MuJoCo 轨道推块</h2><a download="rail-lab.zip" href="rail-lab.zip" class="primary">${icon('download')}下载实验包</a></div>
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
 const kt=benchSearch(q)
 $('#hits').innerHTML=q?`${kt}${ls.length?'<h3>课程</h3>'+ls.map(lessonLink).join(''):''}${rs.length?'<h3>资料</h3>'+refs(rs.map(s=>s.id)):''}${kt||ls.length+rs.length?'':'<p>没有找到匹配的课程、工具或资料</p>'}`:`<h3>推荐搜索</h3><div class="chips">${['MuJoCo','VLA','世界模型','重规划','像素定位','工具调用','社招','飞书'].map(t=>`<button data-q="${t}">${t}</button>`).join('')}</div>`
}
function search(){
 pop('搜索课程、工具和资料',`<label class="input">${icon('search')}<input id="globalq" autocomplete="off" type="search" placeholder="课程、学习工具、论文或岗位" aria-label="全站搜索"></label><div id="hits"></div>`)
 $('#globalq').focus();showSearch()
}
function notes(){
 const entries=lessons.filter(l=>state.notes[l.i]?.trim())
 pop('学习笔记',(entries.map(l=>`<a href="${lessonURL(l.i)}" class="noted"><b>${l.title}</b><p>${esc(state.notes[l.i])}</p></a>`).join('')||`<div class="empty"><p>在每节课末尾记录实验结果，笔记将汇总在这里。</p><a href="${lessonURL(next())}">进入课程</a></div>`)+`<button class="secondary" data-act="export">${icon('download')}导出进度、笔记与收藏</button>`)
}
function exportMd(){
 const md='# 具身研习所 · 学习记录\n\n'+lessons.map(l=>`- [${isDone(l.i)?'x':' '}] ${l.title}\n\n${state.notes[l.i]||''}`).join('\n\n')+'\n\n## 收藏\n\n'+state.saved.map(id=>`- [${src[id].title}](${src[id].url})`).join('\n')
 const a=document.createElement('a');a.download='具身研习所-学习记录.md';a.href=URL.createObjectURL(new Blob([md],{type:'text/markdown;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function render(reset=true){
 stop();modal.close()
 let [name,n,mode]=location.hash.slice(1).split('/')
 page=Object.hasOwn(titles,name)||name==='lesson'?name:'home';num=Math.max(0,Math.min(17,(parseInt(n)||1)-1))
 quick=mode==='fast'&&fastIds.includes(num)
 if(reset){query='';filter='全部';step=0}
 document.title=(page==='lesson'?lessons[num].title:page==='home'?'具身智能实战路线':titles[page])+' · 具身研习所'
 header()
 $('#app').innerHTML=({home,fast,lesson,industry,jobs,lab,tools:toolkit,library:()=>library(false),saved:()=>library(true)})[page]()
 if(page==='tools')mountBench()
 if(page==='lab'){draw();timing()}if($('#libq')){$('#libq').value=query;showLib()}
 if(reset)window.scrollTo(0,0)
}
window.addEventListener('hashchange',()=>render())
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}})
document.addEventListener('input',e=>{
 let t=e.target
 if(t.id==='note'){state.notes[num]=t.value;persist()}
 if(t.id==='libq'){query=t.value;showLib()}
 if(t.id==='globalq')showSearch()
 if(t.id==='step'){stop();step=+t.value;draw()}
 if(t.matches('.slider input'))timing()
})
document.addEventListener('click',async e=>{
 if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}
 const a=e.target.closest('a')
 if(a?.getAttribute('href')?.startsWith('#')){modal.close();if(a.hash===location.hash)window.scrollTo(0,0)}
 let b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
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
 if(d.stage!=null||d.act==='all'){
   if(d.act==='all')openStages=openStages.size===6?new Set():new Set(stages.map(s=>s.i))
   else if(openStages.has(+d.stage))openStages.delete(+d.stage);else openStages.add(+d.stage)
   $$('[data-stage]').forEach(el=>{let open=openStages.has(+el.dataset.stage);el.nextElementSibling.hidden=!open;el.setAttribute('aria-expanded',open);el.querySelector('.toggle').classList.toggle('open',open);el.querySelector('.toggle').innerHTML=icon(!open&&stages[+el.dataset.stage].lessons.every(l=>isDone(l.i))?'tick':'down',19)})
   $('[data-act="all"]').innerHTML=icon('expand',17)+(openStages.size===6?'全部收起':'全部展开')
 }
 if(d.q){$('#globalq').value=d.q;showSearch();$('#globalq').focus()}
 if(d.filter){filter=d.filter;$$('[data-filter]').forEach(x=>x.classList.toggle('chosen',x.dataset.filter===filter));showLib()}
 if(d.case){stop();step=0;caseKey=d.case;$$('[data-case]').forEach(x=>x.classList.toggle('chosen',x.dataset.case===caseKey));draw()}
 switch(d.act){
 case 'clear':filter='全部';query='';render(false);break
 case 'search':search();break
 case 'close':modal.close();break
 case 'notes':notes();break
 case 'export':exportMd();break
 case 'complete':{
   if(isDone(num))state.done=state.done.filter(n=>n!==num);else state.done.push(num)
   persist();$('#done').className=isDone(num)?'secondary':'primary';$('#done').innerHTML=icon('tick')+(isDone(num)?'已完成 · 撤销':'标记完成')
   $('.readerNav').innerHTML=(()=>{let t=document.createElement('template');t.innerHTML=lesson();return t.content.querySelector('aside').innerHTML})()
   notify(isDone(num)?'本节已完成，学习进度已更新':'已撤销完成标记');break}
 case 'play':
   if(timer)stop();else{if(step===maxStep())step=0;timer=setInterval(()=>{step++;if(step>=maxStep())stop();draw()},900)}
   draw();break
 case 'step':case 'back':stop();step+=d.act==='step'?1:-1;draw();break
 }
})
render()

