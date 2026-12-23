const directory=[
 ['uf','网站','UltraFast Embodied','做评测','拆开 GPU 计算、数据处理和等待，复算加速比。','GR00T 与 Lento · 公开性能数据','在项目页看时间线，再打开原始表。固定 GPU 和模型，分别拿 PyTorch Eager、FlashRT 作基线。检查 Lento 动作间隔是否包含运动执行。','用公开 CSV 的每个任务间隔数加权，复算 Lento 两组平均等待时间。解释为什么动作间隔缩短一半，不代表整局快一倍。',13,'https://ultrafast-embodied.github.io/'],
 ['paper','Skill','具身论文精读','读论文','核对实验条件，判断论文结论能用在哪。','本站原创 · V-JEPA 2 精读',skillExamples.paper.how,skillExamples.paper.prompt,12,skillSource('paper')],
 ['rua','平台','Open-RUA · 机器人 Agent','跑仿真','比较直接调工具与接入动作模型两种方案。','开源框架 · 可先读接口','打开 README 的 Clean 模式，列出 move、hold、capture_scene、finish。再比较 Direct 与 Hybrid，标明动作由谁生成、结果由谁验证。无需连接真机。','把取出花瓶的任务拆成观察、执行、复核。什么时候需要 capture_scene？什么证据足以调用 finish？列一条应停止并请求协助的情况。',6,'https://github.com/Open-RUA/uni-robot-agent'],
 ['viewer','平台','LeRobot 数据集查看器','看数据','把机器人视频和每帧动作放在一起看。','网页 · 需要加载数据','选一条带视频的抓取轨迹，暂停在夹爪闭合前一帧，再前进几帧，核对夹爪动作与物体高度。','记录同一事件的帧号、相机名、夹爪数值和对应动作。两路视频是否对齐？',11,'https://huggingface.co/spaces/lerobot/visualize_dataset'],
 ['ollama','App','Ollama','学大模型','在本机给推块实验接一个语言模型。','桌面端 · 首次下载模型','先安装应用并启动服务，再到第 8 课复制命令。模型要能装进本机可用内存。','解释同一初态下规则策略和模型策略的第一处分歧。模型看到的是状态 JSON 还是图像？',7,'https://ollama.com/download'],
 ['hello','网站','Hello Agents','学大模型','用中文教程复习记忆、规划和工具调用。','Datawhale · 中文开源教程','从工具使用或记忆章节开始，把其中一个软件工具换成推块动作，补上对新观测的检查。','为什么搜索工具可以重试，而机器人推一下失败后应该先重新观察？给一个反例。',6,'https://github.com/datawhalechina/hello-agents'],
 ['mujoco','平台','MuJoCo','跑仿真','检查同一条指令为何产生不同位移。','本机 Python · CPU 可用','先从实战工坊下载实验包。对照 Python 文档里的 mj_step，在 rail.py 找到每次推进后的等待时间。','从固定目标和低阻尼实验各选一次 push60，比较推杆和方块的实际位移。',4,'https://mujoco.readthedocs.io/en/3.3.7/python.html'],
 ['trace','Skill','机器人轨迹复盘','做评测','对照执行日志，定位关键决策，验证动作是否生效。','本站原创 · MuJoCo 推块',skillExamples.trace.how,skillExamples.trace.prompt,4,skillSource('trace')],
 ['aminer','网站','AMiner','读论文','按作者和关键词查论文，顺着引用找原始工作。','中文检索 · 部分功能需登录','用完整标题查 V-JEPA 2，再按作者或引用关系寻找前作。优先查看论文原文。','搜“V-JEPA 2”，找出哪部分用到了机器人动作数据，哪部分只看视频。',1,'https://www.aminer.cn/'],
 ['zotero','App','Zotero','读论文','把论文、批注和引用整理成自己的文献库。','桌面端 · 可在本机管理','为世界模型建一个集合。分别保存 I-JEPA 和 V-JEPA 2，给每篇论文标注预测对象、训练数据和实验条件。','在两篇文献下各记一条能查回原表格的笔记，分别写出结论和限制。',15,'https://www.zotero.org/'],
 ['papers','Skill','huggingface-papers','读论文','让 Agent 从论文页查找关联模型、数据与代码。','Hugging Face · 需要支持 Skill 的客户端','打开官方 SKILL.md。使用支持 skills 子命令的 hf CLI 时，可运行 hf skills add huggingface-papers，按提示选择客户端。','请用 huggingface-papers 查询 arXiv 2506.01844，列出作者、关联权重、项目地址和仍缺失的复现条件。',9,'https://github.com/huggingface/skills/blob/main/skills/huggingface-papers/SKILL.md'],
 ['datasets','Skill','huggingface-datasets','看数据','抽查数据集的分区、样本和字段类型。','Hugging Face · 需要网络','打开官方 SKILL.md。支持该子命令时运行 hf skills add huggingface-datasets。先查数据集是否支持 Dataset Viewer。','用 huggingface-datasets 查看 lerobot/pusht 可用的分区与样本结构。若 Viewer 不支持，说明原因，别猜字段。',11,'https://github.com/huggingface/skills/blob/main/skills/huggingface-datasets/SKILL.md'],
 ['rerun','App','Rerun Viewer','看数据','沿时间轴对齐传感器、位姿和动作。','可视化应用 · 需要接入 SDK','先打开官方示例。把仿真时间设为时间轴，分别记录方块中心和目标位置，再检查跳变发生的时刻。','把 center、target 和 gap 记录到同一时间轴。将采集时间与接收时间分开。',8,'https://rerun.com/docs/getting-started/what-is-rerun'],
 ['libero','平台','LIBERO','跑仿真','在相同的操作任务上比较两种策略。','仿真基准 · 本站 VLA 示例需要 GPU','先看任务套件和初态加载方式。再到第 11 课检查环境版本和相机映射，确保两组使用相同的初态。','在 libero_object 选同一个任务，固定种子与初态，只改变 n_action_steps，记录逐局结果。',10,'https://github.com/Lifelong-Robot-Learning/LIBERO'],
 ['jepa','网站','V-JEPA 2 源码','读论文','顺着官方代码找动作如何进入预测器。','Meta · 阅读代码无需 GPU','在 README 中搜索 V-JEPA 2-AC，分开读视频预训练和机器人规划两部分。','沿着代码找出初始图像、目标图像和候选动作的输入位置，标注评估动作好坏的依据。',12,'https://github.com/facebookresearch/vjepa2'],
 ['llm','网站','Hugging Face LLM 课程','学大模型','按需补齐分词、数据集处理和模型微调。','中文课程 · 含代码','已有训练经验可跳读数据处理部分。对照机器人轨迹，找出不能随机打散的样本。','把文本样本切分与机器人 episode 切分做对照，举例说明相邻帧泄漏如何让验证分数虚高。',11,'https://huggingface.co/learn/llm-course/zh-CN/chapter1/1'],
 ['studio','平台','飞桨 AI Studio','学大模型','用在线笔记本整理实验输出，练习逐局统计。','中文平台 · 运行需登录，资源以页面为准','新建 Python 笔记本，只上传公开示例 traces.json。用标准库 json 读取每一局的成功标记和误差。','按 case 和 mode 对 traces.json 分组，输出成功局数、总局数和终止误差。不要外推真实成功率。',14,'https://aistudio.baidu.com/'],
 ['compass','平台','OpenCompass','做评测','对照大模型评测流程，找出机器人还得测什么。','开源框架 · 运行环境取决于模型','先读评测配置和结果汇总。把静态问答换成推块任务，找出必须新增的环境重置与状态检查步骤。','设计一个控制变量实验，分别统计工具调用格式正确率和物理任务成功率。',14,'https://github.com/open-compass/opencompass']
].map(([key,type,title,goal,hint,org,how,prompt,lesson,url])=>({key,id:'tool-'+key,type,title,goal,hint,org,how,prompt,lesson,url}))
directory.forEach(t=>{src[t.id]={...t,url:'#tools/item/'+t.key}})
const toolByKey=k=>directory.find(t=>t.key===k)
const toolURL=t=>'#tools/item/'+t.key
const toolClass=t=>['Skill','网站','App','平台'].indexOf(t.type)
const toolMark=t=>`<span class="toolMark mark${toolClass(t)}">${icon(['bolt','book','box','layers'][toolClass(t)],21)}</span>`
const dirEntry=t=>`<a class="toolEntry" href="${toolURL(t)}">${toolMark(t)}<span><b>${t.title}</b><small>${t.type} · ${t.goal}</small></span></a>`
const rowTools=keys=>`<div class="rowTools">${keys.map(k=>dirEntry(toolByKey(k))).join('')}</div>`
const drillMenu=()=>`<div class="benchMenu drillMenu" aria-label="切换练习">${kitList.map((t,i)=>`<a href="${benchURL(t.key)}" class="a${i}">${benchIcon(t,i)}${t.label}</a>`).join('')}</div>`
let kind='全部',goal='全部',term=''
const toolWords=t=>[t.type,t.title,t.goal,t.hint,t.org,t.how,t.prompt,skillExamples[t.key]?.keywords,skillNames[t.key],t.key==='rua'?'GPT-Ada Harness 机器人 执行框架':t.key==='uf'?'GPT-Ada GR00T 推理加速 Lento':'' ].join(' ')
const filteredTools=()=>directory.filter(t=>(kind==='全部'||t.type===kind)&&(goal==='全部'||t.goal===goal)&&matches(toolWords(t),term))
function dirCards(){
 const list=filteredTools(),cases=list.filter(t=>skillDocs[t.key]),others=list.filter(t=>!skillDocs[t.key])
 return `${term.trim()&&matches('GPT-Ada Voyager UltraFast Lento GR00T RUA',term)&&list.some(t=>['uf','rua'].includes(t.key))?adaBanner():''}${caseList(cases)}<div class="resultCount" aria-live="polite">共 ${list.length} 个工具${cases.length?' · 含 '+cases.length+' 个实测案例':''}</div><div class="dirGrid">${others.map(t=>`<article class="panel toolTile"><div class="toolLine">${dirEntry(t)}${saveBtn(t.id)}</div>
 <p>${t.hint}</p><small>${t.org}</small><div class="toolBottom"><a href="${toolURL(t)}">使用方法</a>${ext(t,t.type==='Skill'?'查看原文':'打开工具')}</div></article>`).join('')}</div>${list.length?'':'<div class="empty"><p>没有符合条件的工具。</p><button data-directoryreset>清除筛选</button></div>'}`
}
function toolsPage(){
 const group=(k,list,value)=>`<div class="pickGroup" role="group" aria-label="${k==='kind'?'工具类型':'学习任务'}"><small>${k==='kind'?'类型':'任务'}</small>${list.map(v=>`<button data-select="${k}" data-option="${v}" aria-pressed="${v===value}">${v}</button>`).join('')}</div>`
 return `<div class="dirTitle">${intro('','学习工具','看实测案例，按任务选工具。')}<a href="#lab" class="secondary">${icon('lab')}站内练习</a></div>
 <section class="filters panel"><label class="input">${icon('search')}<input type="search" id="toolq" aria-label="搜索学习工具" placeholder="搜索工具、技能或任务" value="${esc(term)}"></label>${group('kind',['全部','Skill','网站','App','平台'],kind)}${group('goal',['全部',...new Set(directory.map(t=>t.goal))],goal)}
 <details class="whatSkill"><summary>第一次用 Codex Skill？</summary><p>点击「复制安装指令」，把内容粘贴到 Codex 里发送。安装后新开对话，打开「案例与用法」，准备材料并复制提问。也可以下载 ZIP 手动安装。已有旧版请先备份，保留整个文件夹和配套脚本。</p></details></section>
 <section id="dirResults">${dirCards()}</section>`
}
function toolDetail(t){
 if(skillDocs[t.key])return skillPage(t)
 return `<div class="crumb"><a href="#tools">学习工具</a> / ${t.type} / ${t.title}</div><div class="columns sub"><article class="panel prose toolPage"><div class="toolLine">${toolMark(t)}<span>${t.type} · ${t.goal}</span>${saveBtn(t.id)}</div>
 <h1>${t.title}</h1><p>${t.hint}</p><small>${t.org}</small><div class="actions">${ext(t,t.type==='Skill'?'查看官方 SKILL.md':'打开工具','primary')}</div>
 <h2>第一次怎么用</h2><p>${t.how}</p><div class="assignment"><h3>试一试</h3><p>${t.prompt}</p><button data-taskcopy="${t.key}">${icon('copy',16)}复制任务</button></div>
 ${t.key==='uf'?'<a class="lessonJump" href="#industry/ada/runtime">用站内计时表复算加速比</a>':''}
 ${t.key==='rua'?'<a class="lessonJump" href="#industry/ada">跟着 GPT-Ada 案例读懂 Harness</a>':''}
 ${['datasets','papers'].includes(t.key)?ext({url:'https://github.com/huggingface/skills'},'Hugging Face Skills 安装指南','original'):''}
 </article><aside><section class="panel explain"><h3>配合这节课</h3>${lessonLink(lessons[t.lesson])}</section><a class="secondary" href="#tools">返回学习工具</a></aside></div>`
}
function dirSearch(q){
 const hits=q?directory.filter(t=>matches(toolWords(t),q)):[]
 return hits.length?'<h3>学习工具</h3>'+hits.map(dirEntry).join(''):''
}
function toolClick(b){
 const d=b.dataset
 if(d.select||d.directoryreset!=null){
  if(d.select==='kind')kind=d.option
  else if(d.select==='goal')goal=d.option
  else {kind=goal='全部';term='';$('#toolq').value=''}
  $$('[data-select]').forEach(el=>el.setAttribute('aria-pressed',(el.dataset.select==='kind'?kind:goal)===el.dataset.option))
  $('#dirResults').innerHTML=dirCards()
 }
 if(d.install)benchCopy(installText(d.install))
 if(d.shellcopy)benchCopy(terminalText(d.shellcopy))
 if(d.doccopy)benchCopy(skillDocs[d.doccopy])
 if(d.taskcopy)benchCopy(toolByKey(d.taskcopy).prompt)
}
