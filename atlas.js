// The home view is indexed by concepts. Each symptom links to a small, ordered set of tests.
const faultPaths={
 miss:['抓取总偏一侧',['geometry','timing','control'],'先用静止目标查三维残差。只在运动时偏，核对帧时间戳。目标位姿正确但执行偏，再查轨迹跟踪。'],
 average:['动作取了平均',['data','bc','vla'],'先查左右动作的坐标约定。同一观测确有多条可行轨迹时，画出动作分布，再比较回归和生成式动作头。'],
 jitter:['动作块衔接抖动',['timing','vla','control'],'记录队列何时耗尽。没有空等就比较相邻动作块的重叠段。若参考轨迹连续，再查逆解与跟踪误差。'],
 drop:['离线变好，闭环退步',['eval','data','rl'],'先锁定旧版成功、新版失败的同一批初态。复查训练数据覆盖和采样权重，最后看优势加权是否过度集中。'],
 transfer:['换环境就失败',['sim','repr','world'],'固定动作，先检查状态转移是否变了。固定物体只换外观，检查表征漂移。最后复核预测模型对候选动作的排序。']
}
const headMethods={
 flow:{label:'Flow Matching'},
 noise:{label:'Diffusion',formula:'x<sub>t</sub> = √(ᾱ<sub>t</sub>) A + √(1 − ᾱ<sub>t</sub>) ε<br>L = E‖ε − ε<sub>θ</sub>(x<sub>t</sub>, t, c)‖²',
 explain:'采用预测噪声的参数化。训练时在一个随机噪声等级上回归已知噪声，生成时从随机样本迭代去噪。ᾱₜ 是累计保留的信号功率比例。这里省略了噪声调度细节。',
 knob:['信号保留比例',.01,.99,.01,.64,''],setup:'设目标 A = 0.8，固定噪声 ε = −0.6。改变噪声等级，标签仍是这次采到的噪声。',
 calc:x=>[['带噪动作 xₜ',(.8*Math.sqrt(x)-.6*Math.sqrt(1-x)).toFixed(3)],['监督目标 ε','−0.60'],'网络从带噪动作、条件和噪声等级预测噪声。改变采样步数还会影响推理耗时。']},
 token:{label:'动作 Token',formula:'b = clip(⌊(A + 1)B / 2⌋, 0, B−1)<br>L = −Σ<sub>j</sub> log p<sub>θ</sub>(b<sub>j</sub> | c, b<sub>&lt;j</sub>)',
 explain:'先把每一维动作归一化、分箱，再用自回归交叉熵训练。推理时预测离散符号，并将每个符号映回区间中心。下面是等宽分箱示意，真实模型要核对统计范围、词表映射和反归一化。',
 knob:['归一化动作 A',-1,1,.01,.8,''],setup:'为看清阶梯，例子用 16 个等宽箱覆盖 [−1,1]，从 0 编号。箱中心即解码值。',
 calc:x=>{const i=Math.min(15,Math.floor((x+1)*8+1e-9)),y=(i+.5)/8-1;return [['动作箱编号',String(i)],['解码值',y.toFixed(4)],'绝对量化误差为 '+Math.abs(y-x).toFixed(4)+'。在箱边界附近，微小输入变化就能使编号改变。']}}
}
const mobileTags={
 geometry:'SE(3) · 手眼标定',repr:'InfoNCE · JEPA',data:'采样 · 归一化',bc:'BC · ACT',vla:'扩散 · 流匹配',rl:'IQL · RECAP',
 skills:'SayCan · 重规划',world:'JEPA · MPC',control:'雅可比 · 逆解',timing:'动作队列 · RTC',sim:'辨识 · 随机化',eval:'配对 · 回归'
}
const subjectURL=(id,fault='')=>'#home/'+id+(fault?'/'+fault:'')
function focusTopic(id,method='flow'){
 const t=topicById(id)
 if(id!=='vla')return t
 return {...t,...headMethods[method],method}
}
function algoTree(selected,fault){
 const active=fault?faultPaths[fault][1]:[]
 return `<div class="knowledgeTree">${algoGroups.map(([title,question,shape],i)=>`<section class="kBranch b${i}">
 <div class="kHeading"><svg aria-hidden="true" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${shape}</svg><div><h2>${title}</h2><p>${question}</p></div></div>
 <div class="kLeaves">${algoTopics.filter(t=>t.group===i).map(t=>{
 const order=active.indexOf(t.id)
 return `<a class="kTopic ${order<0?'':'related'}" href="${subjectURL(t.id,order<0?'':fault)}" ${t.id===selected?'aria-current="location"':''}><b>${t.name}</b><span class="kAllTags">${t.tags}</span><span class="kShortTags">${mobileTags[t.id]}</span>${order<0?'':`<em aria-label="排查顺序 ${order+1}">${order+1}</em>`}</a>`
 }).join('')}</div></section>`).join('')}</div>`
}
function diagnosticStrip(fault,id){
 return `<div class="kIssues"><b>${icon('search',16)}按现象排查</b>${Object.entries(faultPaths).map(([k,[title,items]])=>`<a class="kFault" ${fault===k?'aria-current="true"':''} href="${subjectURL(items[0],k)}">${title}</a>`).join('')}</div>
 ${fault?`<div class="kDiagnosis"><div>${faultPaths[fault][1].map((k,i)=>`<a class="kStep" href="${subjectURL(k,fault)}" ${k===id?'aria-current="step"':''}>${i+1}. ${topicById(k).name}</a>`).join('')}<a href="${subjectURL(id)}" class="kClear">${icon('close',15)}结束排查</a></div><p>${faultPaths[fault][2]}</p></div>`:''}`
}
function atlasHome(id='vla',fault=''){
 const t=topicById(id)||topicById('vla')
 if(!Object.hasOwn(faultPaths,fault)||!faultPaths[fault][1].includes(t.id))fault=''
 return `<div class="kIntro"><div><h1>具身智能算法地图</h1><p>围绕机器人操作，点选任一算法查看原理、数值实验和验证方法。</p></div>
 <div class="kButtons"><button id="saveAtlas">${icon('download',17)}保存全图</button><button data-act="notes">${icon('note',16)}笔记</button><a href="#courses">${icon('book',17)}课程归档</a></div></div>
 <section class="panel atlasHome" aria-label="机器人操作算法知识图谱">${algoTree(t.id,fault)}${diagnosticStrip(fault,t.id)}</section>
 <div class="focusAlgo b${t.group}" id="focusAlgo" data-topic="${t.id}">
 <div class="kTopicTitle"><h2 tabindex="-1">${t.name}</h2><button id="returnAtlas">${icon('layers',16)}回到全图</button></div>
 <section class="kLesson panel">
 <article class="kText"><h3>${t.question}</h3><p>${t.intro}</p>
 ${t.id==='vla'?`<div class="kMethods" role="group" aria-label="动作建模方法">${Object.entries(headMethods).map(([key,m])=>`<button data-method="${key}" aria-pressed="${key==='flow'}">${m.label}</button>`).join('')}</div>`:''}
 <div id="kEquation">${algoEquation(t)}</div>
 <div class="kNext">相关方向 ${t.see.map(k=>`<a class="kNeighbor" href="${subjectURL(k)}">${topicById(k).name}</a>`).join('')}</div></article>
 <aside id="kLab">${algoLab(focusTopic(t.id))}</aside></section>
 <div class="kMore"><section class="panel kTest"><h3>如何设计对照实验</h3><p>${t.trial}</p><h4>建议跟踪</h4><p>${t.metric}</p>
 <div class="kButtons"><a class="primary" href="${t.lab[0]}">${icon('lab',17)}${t.lab[1]}</a><button class="secondary" id="algoNote">${icon('note',16)}记录当前实验</button></div>
 <a class="kReview" href="${lessonURL(t.lesson)}">相关课程 · ${lessons[t.lesson].title}</a></section>
 <section class="panel kSources"><h3>论文与实现</h3>${refs(t.refs,true)}</section></div></div>
 <div class="atlasExtra">${adaBanner()}</div>`
}
function algoEquation(t){
 return `<div class="kFormula">${t.formula}</div><p>${t.explain}</p>`
}
function algoLab(t){
 const [caption,min,max,step,val,unit]=t.knob
 return `<div class="kCap"><b>${t.id==='sim'?'仿真记录':'数值实验'}</b><button id="kReset">${icon('refresh',15)}重置</button></div>
 <p>${t.setup}</p><label class="kLabel" for="kSlider">${caption}<output id="kValue" for="kSlider">${val}${unit}</output></label>
 <input id="kSlider" type="range" min="${min}" max="${max}" step="${step}" value="${val}">
 <div id="kResult" aria-live="polite">${algoResult(t,val)}</div>${algorithmExample()}`
}
function algoResult(t,val){
 const [a,b,hint]=t.calc(val)
 return `<div class="kResultGrid">${[a,b].map(([name,x])=>`<div><span>${name}</span><b>${x}</b></div>`).join('')}</div>${trendChart(t,val)}<p class="kHint">${hint}</p>`
}
function trendChart(t,val){
 const [,min,max,step]=t.knob,n=Math.round((max-min)/step)
 const series=Array.from({length:n+1},(_,i)=>+(min+i*step).toFixed(6)).map(x=>parseFloat(t.calc(x)[0][1]))
 const minY=Math.min(...series),maxY=Math.max(...series)
 const point=(v,i)=>[9+342*i/n,64-54*(v-minY)/(maxY-minY||1)]
 const points=series.map(point)
 const [x,y]=points[Math.round((val-min)/step)]
 const d=points.map(([x,y],i)=>`${i?(t.method==='token'?'H':'L'):'M'}${x.toFixed(2)}${i&&t.method==='token'?'V':' '}${y.toFixed(2)}`).join(' ')
 const [left]=t.calc(val)
 return `<div class="kPlot"><small>${t.knob[0]}与${left[0]}的关系</small><svg viewBox="0 0 360 74" aria-label="${left[0]}，当前为 ${left[1]}" role="img"><path stroke="currentColor" stroke-opacity=".16" d="M9 10H351 M9 37H351 M9 64H351" stroke-dasharray="3 4"/>
 <path d="${d} V68 H9Z" fill="currentColor" opacity=".07"/><path d="${d}" stroke="currentColor" fill="none" stroke-width="2.2" stroke-linejoin="round"/>
 <path d="M${x} ${y}V68" stroke="currentColor" stroke-dasharray="3 3"/><circle cx="${x}" cy="${y}" r="5" fill="currentColor" stroke="white" stroke-width="2"/></svg><div><span>${min}${t.knob[5]}</span><span>${max}${t.knob[5]}</span></div></div>`
}
function mountAtlas(){
 const id=$('#focusAlgo').dataset.topic
 let t=focusTopic(id)
 function update(){
  const v=+$('#kSlider').value
  $('#kValue').textContent=v+t.knob[5]
  $('#kResult').innerHTML=algoResult(t,v)
  $('#exampleText').textContent=algorithmCode(t,v)
 }
 function bindLab(){
  $('#exampleText').textContent=algorithmCode(t,t.knob[4])
  $('#copyExample').onclick=()=>benchCopy($('#exampleText').textContent)
  $('#saveExample').onclick=()=>benchData('robot-'+(t.method||id)+'.py',$('#exampleText').textContent)
  $('#kSlider').oninput=update
  $('#kReset').onclick=()=>{$('#kSlider').value=t.knob[4];update()}
 }
 bindLab()
 $$('[data-method]').forEach(button=>button.onclick=()=>{
  t=focusTopic(id,button.dataset.method)
  $$('[data-method]').forEach(b=>b.setAttribute('aria-pressed',b===button))
  $('#kEquation').innerHTML=algoEquation(t)
  $('#kLab').innerHTML=algoLab(t)
  bindLab()
 })
 $('#algoNote').onclick=()=>{
  const v=+$('#kSlider').value,[a,b,desc]=t.calc(v)
  const annotation=id==='sim'?'MuJoCo 已录轨迹':'教学算例'
  const summary=[annotation+' · '+t.knob[0]+' '+v+t.knob[5],a.join(' ')+'，'+b.join(' '),desc,'对照设计 · '+t.trial,'建议跟踪 · '+t.metric].join('\n')
  benchNote({label:t.name+(t.method?' · '+t.label:''),lessonIds:[t.lesson]},summary)
 }
 $('#returnAtlas').onclick=()=>{
  $('.atlasHome').scrollIntoView({block:'start'})
  $('.kTopic[aria-current]').focus({preventScroll:true})
 }
 $('#saveAtlas').onclick=saveAtlasImage
}
function algoSearch(q){
 if(!q)return ''
 const list=algoTopics.filter(t=>matches([t.name,t.tags,t.id==='vla'?'Flow Matching 流匹配 扩散 离散 动作头 DDPM':'',t.question,t.intro,t.explain,t.trial,...t.refs.map(k=>src[k].title)].join(' '),q))
 return list.length?`<h3>算法地图</h3><div class="kSearch">${list.map(t=>`<a class="kSearchHit" href="${subjectURL(t.id)}">${t.name}</a>`).join('')}</div>`:''
}

function focusAtlasTarget(target){
 const detail=target==='detail',section=$(detail?'#focusAlgo':'.atlasHome')
 if(detail) section.querySelector('h2').focus({preventScroll:true})
 if(!detail&&$('.kDiagnosis')&&matchMedia('(max-width:760px)').matches){
  $('.kIssues').scrollIntoView({block:'start'})
 }else section.scrollIntoView({block:'start'})
}
const mapPalette=['#086e68','#414fb1','#b74410','#286398']
function saveAtlasImage(){
 const c=document.createElement('canvas')
 c.width=1800;c.height=2394
 const g=c.getContext('2d')
 g.scale(1.5,1.5)
 const ink='#162338',grey='#4f6179'
 function txt(text,x,y,sz,weight,color=ink,width=950){
  g.fillStyle=color;g.font=weight+' '+sz+'px "PingFang SC","Microsoft YaHei",system-ui,sans-serif'
  g.fillText(text,x,y,width)
 }
 function rect(x,y,w,h,r,color){
  g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=color;g.fill()
 }
 rect(0,0,1200,1596,0,'#f2f5f9')
 txt('具身研习所    /    机器人操作',54,66,25,670,'#aa400c')
 txt('具身智能算法地图',50,149,62,760)
 txt('从观测到动作，从训练到验证。按问题查找方法和对照实验。',54,201,29,500,grey,1092)
 algoGroups.forEach(([title,desc],i)=>{
  const x=48+i%2*562,y=248+Math.floor(i/2)*466,color=mapPalette[i]
  rect(x,y,542,444,24,'white')
  rect(x+29,y+31,8,36,4,color)
  txt(title,x+54,y+62,34,700,color)
  txt(desc,x+310,y+59,23,470,grey,203)
  rect(x+32,y+107,3,241,1,color+'40')
  algoTopics.filter(t=>t.group===i).forEach((t,j)=>{
   const top=y+117+j*110
   rect(x+26,top-15,15,15,8,color)
   txt(t.name,x+58,top,29,690)
   txt(t.tags,x+58,top+34,23,550,color,449)
   txt(t.question,x+58,top+68,23,470,grey,455)
  })
 })
 txt('按故障现象定位',53,1227,34,690)
 Object.values(faultPaths).forEach(([hint,steps],i)=>{
  const y=1287+i*52
  txt(hint,54,y,25,650,ink,300)
  steps.forEach((id,j)=>{
   const t=topicById(id)
   txt((j+1)+'.  '+t.name,380+j*267,y,24,580,mapPalette[t.group],252)
  })
 })
 txt('phenixzhang.github.io/embodied-ai-lab/#home',55,1555,24,560,grey)
 c.toBlob(file=>{
  if(!file){notify('图片导出失败，请重试');return}
  const a=document.createElement('a')
  a.href=URL.createObjectURL(file);a.download='具身智能算法地图.png';a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 },'image/png')
}
