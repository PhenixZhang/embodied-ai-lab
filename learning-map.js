// Lessons keep their IDs on both routes. Position markers in the same space as the SVG trail.
const mapScenes=[0,4,5,1,2]
const firstMoves=[
 '用推块任务画出一次决策，再对照招聘要求找出要补的技能。',
 '先回放目标移动的那一局，再用 CPU 跑出自己的两条轨迹。',
 '给模型三个可用动作。目标一变，就让它根据新观测重做决定。',
 '先读一份动作配置，再比较一次执行 10 步和 50 步的结果。',
 '先找出会改变动作的观测，再检查延迟和失败率。',
 '挑一条失败轨迹，整理复现命令，最后练习 90 秒讲解。'
]
const fastMoves=[
 '以推块为例，画出模型看到什么、决定什么，以及谁负责执行。',
 '看一段机器人演示，找出视频里没交代的一项测试条件。',
 '选一份招聘要求，圈出两项已有经验和一项技能缺口。',
 '在工坊切到「目标前移」，试着找出两种策略第一次做出不同决定的时刻。',
 '把同一局交给本地模型，检查它能否在目标变化后及时改计划。'
]
const fieldExercise=[
 ['#jobs','对照岗位样本'],['#lab','打开推块实验'],['#tools/agent','练习工具调用'],
 ['#tools/action','试试动作解码'],['#tools/eval','做一次配对评测'],['#tools/quiz','参加面试自测']
]
function mapExercise(s,short){
 if(!short)return fieldExercise[s.i]
 return [['#tools/agent','试着做一次决策'],['#industry/ada','拆解 GPT-Ada 演示'],fieldExercise[0],fieldExercise[1],['#tools/agent','练习改计划']][s.i]
}
const routeTime=(s,short)=>short?s.lessons[0].min+' 分钟':s.h+' 小时'
function routeCoords(n,mobile){
 return Array.from({length:n},(_,i)=>{
  if(!mobile)return [(i+.5)*1200/n,i%2?103:147]
  const xs=n===6?[60,180,300,300,180,60]:[60,180,300,242,116]
  return [xs[i],i<3?(i===1?65:80):(i===4&&n===6?218:233)]
 })
}
function routeTrail(path,active,mobile){
 const stops=routeCoords(path.length,mobile),w=mobile?360:1200,h=mobile?314:246
 const edges=stops.slice(1).map(([x,y],i)=>{
  const [u,v]=stops[i],mid=(u+x)/2
  const d=mobile&&i===2?`M${u} ${v} C357 ${v} 347 113 347 154 S356 ${y} ${x} ${y}`:`M${u} ${v} C${mid} ${v} ${mid} ${y} ${x} ${y}`
  return `<g class="${completeStage(path[i])?'walked':i===active?'ahead':''}"><path d="${d}"/><path class="dash" d="${d}"/></g>`
 }).join('')
 return `<svg class="trailLine ${mobile?'narrow':'wide'}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke-linecap="round">${edges}</svg>`
}
function routeArt(idx){
 return `<i class="routeArt" aria-hidden="true" style="background-position:${idx%3*50}% ${idx>2?100:0}%"></i>`
}
function routeBoard(path,short,active){
 const a=routeCoords(path.length,false),b=routeCoords(path.length,true)
 return `<div class="atlasBoard">
 ${routeTrail(path,active,false)}${routeTrail(path,active,true)}
 <ol class="atlasPoints" aria-label="${short?'快速上手':'完整路线'}，选择站点查看课程">${path.map((s,i)=>{
  const done=completeStage(s),started=s.lessons.some(l=>isDone(l.i))
  const point=done?'已完成':started?'进行中':i===0?'起点':i===path.length-1?'终点':''
  const title=`${short?'第 '+(i+1)+' 课':stageName(i)} · ${s.short} · ${routeTime(s,short)} · ${s.output}${done?' · 已完成':''}`
  return `<li style="--x:${a[i][0]/12}%;--y:${a[i][1]}px;--mx:${b[i][0]/3.6}%;--my:${b[i][1]}px;--width:${100/path.length}%">
  <a class="mapPoint ${done?'passed':''}" href="${routeURL(short,i)}" aria-label="${title}" aria-controls="stageDetail" ${i===active?'aria-current="step"':''}>
   <span class="scene">${routeArt(short?mapScenes[i]:i)}<span class="stepPin">${done?icon('tick',17):idx(i)}</span></span>
   <strong>${s.short}</strong><small>${point?point+' · ':''}${routeTime(s,short)}</small>
  </a></li>`}).join('')}</ol></div>`
}
function mapToolbar(count,total){
 return `<div class="atlasMenu"><div class="atlasProgress"><label for="courseProgress">${count===total?'路线已完成':'学习进度'}</label><progress id="courseProgress" value="${count}" max="${total}"></progress><span>${count} / ${total} 课</span></div>
 <div class="atlasActions"><button data-act="map-index">${icon('list',17)}课程总览</button><button data-act="poster">${icon('download',17)}导出课表</button><button data-act="notes">${icon('note',16)}学习笔记</button></div></div>`
}
function guideStart(){
 const routes=[
  ['5 小时','第一次接触，先跑通一个小项目','从推块任务开始，走完 5 课，比较固定计划和模型决策。','#fast/1',1],
  ['24 小时','系统转岗，准备一份作品','从目标岗位倒推要补的技能，完成仿真、模型接入和评测。','#courses/1',0],
  ['5 小时','会做 Agent，想接上机器人','从阶段 03 开始，练习工具约束、过期观测和停止条件。','#courses/3',2],
  ['3 小时','已有实验，准备社招面试','从阶段 06 开始，把一条失败轨迹整理成能复现的项目。','#courses/6',5]
 ]
 const tour=[
  ['行业观察','看一段机器人演示','先读 GPT-Ada 案例，分清视频里的成功动作和评测结果。','#industry','chart'],
  ['学习工具','挑一个顺手的工具','想读论文或复盘轨迹，从两个实测案例了解 Skill 怎么用。','#tools','layers'],
  ['实战工坊','动手验证自己的判断','选「目标前移」，回放两种策略，找到第一次动作分歧。','#lab','lab'],
  ['资料库','回到原文核对','按关键词查论文、代码和数据。点击书签图标，把材料留在「我的收藏」。','#library','book']
 ]
 const list=(items,touring)=>items.map(([tag,label,hint,url,id])=>`<a href="${url}" ${touring?'':'data-guide-link'}>${touring?'<i class="tourIcon">'+icon(id,22)+'</i>':routeArt(id)}<span><b>${label}</b><small>${hint}</small></span><em>${tag}</em></a>`).join('')
 pop('我该从哪开始？',`<div class="guideModes" role="group" aria-label="查看引导"><button aria-pressed="true" aria-controls="guideBody">按目标选课</button><button aria-pressed="false" aria-controls="guideBody">网站怎么用</button></div>
 <div id="guideBody" class="entryGuide">${list(routes,false)}</div>
 <p class="guideNote">点击地图上的站点，查看课程和验收标准。做完练习，在课末标记完成。两条路线共用进度，笔记和进度保存在当前浏览器。</p>`)
 $$('.guideModes button').forEach((button,i)=>button.onclick=()=>{
  $$('.guideModes button').forEach(b=>b.setAttribute('aria-pressed',b===button))
  $('#guideBody').innerHTML=i?list(tour,true):list(routes,false)
 })
 modal.scrollTop=0
}
function mapIndex(short){
 const path=short?sprint:stages
 pop(short?'快速上手 · 5 课':'完整路线 · 18 课',`<div class="atlasIndex">${path.map(s=>`<section>
 <a class="indexHead" href="${routeURL(short,s.i)}" data-guide-link>${routeArt(short?mapScenes[s.i]:s.i)}<div><b>${idx(s.i)}　${s.short}</b><small>${s.output}</small></div><span>${routeTime(s,short)}</span></a>
 ${s.lessons.map(l=>lessonLink(l,short)).join('')}</section>`).join('')}</div>`)
}
function revealStop(){
 const detail=$('#stageDetail')
 if(!detail)return
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches
 const title=detail.querySelector('h2')
 title.focus({preventScroll:true})
 const rect=detail.getBoundingClientRect()
 const offset=rect.top-$('#head').offsetHeight-12
 const distance=offset<0?offset:Math.min(offset,Math.max(0,rect.bottom-innerHeight+16))
 if(distance)window.scrollBy({top:distance,behavior:reduce?'instant':'smooth'})
}
function setupMap(){
 const data=page==='fast'?sprint:stages
 const btn=$('[data-act=poster]')
 btn.onclick=async()=>{
  btn.disabled=true
  try{await saveLearningMap(data,page==='fast')}
  catch{notify('地图暂时无法保存，请重试或打开课程总览。')}
  finally{btn.disabled=false}
 }
}

// Render course data directly, including check marks, never personal notes.
async function saveLearningMap(path,short){
 const width=1080,stride=short?222:280,top=262,height=top+stride*path.length+145
 const canvas=document.createElement('canvas'),art=new Image()
 canvas.width=width*1.5;canvas.height=Math.ceil(height*1.5)
 const c=canvas.getContext('2d')
 c.scale(1.5,1.5)
 const ink='#182638',dim='#51627a',hot='#bd400a',mint='#087259'
 const box=(x,y,w,h,r,color)=>{
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill()
 }
 const label=(s,x,y,size,weight=500,color=ink,limit=900,align='left')=>{
  c.textAlign=align
  c.font=weight+' '+size+'px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif'
  c.fillStyle=color;c.fillText(s,x,y,limit)
 }
 // The local file preview can read embedded art but may block sibling image files.
 const sprite='art/stages.webp'
 if(location.protocol!=='file:'||sprite.startsWith('data:')){
  art.src=sprite
  await art.decode().catch(()=>{})
 }
 const all=path.flatMap(s=>s.lessons),done=new Set(state.done),checked=all.filter(l=>done.has(l.i)).length
 const name=short?'快速上手':'完整路线'
 c.fillStyle='#eef4fa';c.fillRect(0,0,width,height)
 box(52,54,10,33,5,'#ee5c1c')
 label('具身研习所',80,81,29,680,hot)
 label(name+'   /   '+(short?'5':'24')+' 小时',1026,81,29,570,dim,400,'right')
 label('具身研习所 · 课程目录',50,160,63,760)
 label(short?'从一个推块任务出发，让模型根据反馈改计划。':'从选准岗位到复现项目，用一份作品准备具身算法面试。',54,218,29,500,dim,789)
 label(`已完成 ${checked} / ${all.length} 课`,1026,217,26,630,checked===all.length?mint:hot,190,'right')
 box(133,top+83,7,(path.length-1)*stride,3,'#bbcadc')
 path.forEach((s,i)=>{
  const y=top+stride*i,j=short?mapScenes[i]:i
  const ready=s.lessons.every(l=>done.has(l.i))
  const highlight=ready?mint:hot
  box(241,y,795,stride-18,26,'white')
  box(50,y+8,172,156,40,'white')
  if(art.naturalWidth){
   const size=art.naturalWidth/3
   c.drawImage(art,(j%3)*size,Math.floor(j/3)*size,size,size,70,y+15,132,132)
  }else label(idx(i),136,y+100,60,750,highlight,120,'center')
  box(63,y+149,146,45,22,highlight)
  label(routeTime(s,short),136,y+180,24,650,'#fff',126,'center')
  label(idx(i)+'   '+s.short,275,y+52,36,730,ink,412)
  label(s.output,1000,y+50,27,650,highlight,312,'right')
  if(short) label(fastMoves[i],275,y+147,25,500,dim,711)
  s.lessons.forEach((l,k)=>{
   const yes=done.has(l.i),line=y+105+46*k
   box(276,line-23,24,24,7,yes?mint:'#e4ebf5')
   if(yes){
    c.beginPath();c.moveTo(282,line-11);c.lineTo(287,line-6);c.lineTo(295,line-16)
    c.lineWidth=3;c.lineCap='round';c.strokeStyle='white';c.stroke()
   }
   label(l.title,315,line,28,550,ink,570)
   label(l.min+' 分钟',1000,line,24,500,dim,104,'right')
  })
  if(!short)label(fieldExercise[i][1]+'  ·  '+s.desc,275,y+237,24,500,dim,720)
 })
 label(short?'完成后，在完整路线中继续补齐动作模型和评测。':'第一次来？先上第 1 课，花 30 分钟拆解机器人的决策。',54,height-83,28,600,ink,960)
 label('phenixzhang.github.io/embodied-ai-lab/'+(short?'#fast':'#courses'),54,height-35,25,530,dim)
 const file=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
 if(!file)throw new Error('Map export failed')
 const link=document.createElement('a')
 link.href=URL.createObjectURL(file);link.download='具身研习所课程目录-'+name+'.png'
 link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
