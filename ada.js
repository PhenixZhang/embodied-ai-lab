// Per-task aggregates from action_gaps.csv @ 5822293. Each row: baseline count, mean ms, optimized count, mean ms.
const adaIntervals=[[99,1437.579906,83,672.941106],[124,1631.18819,109,678.456226],[137,1533.063323,106,673.245489],[320,1553.293484,315,885.358795],[338,1684.260254,328,745.739581],[240,1649.801894,281,872.211621],[240,1536.711903,163,741.239649],[214,1522.856609,104,563.948705],[181,1512.944194,175,680.610619],[309,1700.827528,321,860.179757]]

// Official benchmarks, an independent project and our own MuJoCo runs stay separate.
const adaSections={read:'看懂演示',runtime:'拆解推理耗时',lab:'动手做对照'}
const adaUrl=k=>k==='read'?'#industry/ada':'#industry/ada/'+k
const adaRefs={
 read:['ada_cn','ada','z5','ada_press','ada_review','ada_rua','ada_behavior','ada_cap'],
 runtime:['z5','ada_uf','ada_git','ada_time','ada_success','ada_vla','ada_lento','ada_ruatime','ada_gaps'],
 lab:['ada','z5','ada_lento','ms','inner']
}
const adaTasks={
 read:'对照 OpenAI Voyager 机器人图表与知乎「所了个长」的回答，列出观察、规划、执行、复核四步。把官方披露、第三方实测和你的推测分开。举一个能推翻“换模型就能提速”的实验。',
 runtime:'在 UltraFast Embodied 的 5822293 版本中读取 RTX 5090 的 summary.json 和 libero10.json、Lento 的 action_gaps.csv。用标准库复算端到端加速和模型外耗时差，按间隔数加权核对 Lento 两组均值。逐项注明硬件、统计口径和未验证项，不运行 GPU 代码。',
 lab:'用 $robot-trajectory-review 复盘当前目录 results/refresh.json。该文件使用自定义 runs 结构，请按 refresh_target.py 的规则解析。对比 once2 和 once5，按场景列出首次决策分歧、最终误差、读取成本和通过数。只分析日志，不控制设备。'
}
const adaRaw=(id,text)=>ext(src[id],text,'adaLink')
function adaBanner(k='read'){
 const lab=k==='lab'
 return `<a class="adaBanner" href="${adaUrl(k)}"><span>${icon(lab?'lab':'chart',18)}GPT-Ada 专题</span><b>${lab?'只多看一次目标，哪一步最有用？':k==='runtime'?'推理加速 2.47 倍，机器人也快了吗？':'读懂机器人演示，拆开推理耗时'}</b><small>${lab?'试试观察策略':k==='runtime'?'复算公开数据':'查看案例'}</small></a>`
}
function adaFeature(){
 return `<article class="panel essay adaFeature"><div class="caseRow"><span class="adaTag">GPT-Ada · 专题</span>${saveBtn('ada')}</div><h2>换个模型，机器人就能干得更快吗？</h2>
 <p>GPT-Ada 拿起花瓶后，让另一只手上的相机补看侧面。多看一次能帮它纠偏，也要花时间等待。系统该把时间用在哪里？</p>
 <p>知乎答主「所了个长」用两组开源实验追问了这个问题。先看官方评测，再复算 GR00T 的模型外开销和 Lento 的动作间隔。</p>
 <div class="adaLinks"><a href="#industry/ada" class="primary">进入专题</a><a href="#industry/ada/runtime">复算加速比</a>${adaRaw('z5','知乎原回答')}</div></article>`
}
const adaPicker=(id,items,current,label)=>`<div class="adaPicker" role="group" aria-label="${label}">${Object.entries(items).map(([k,v])=>`<button data-ada-control="${id}" data-choice="${k}" aria-pressed="${k===current}">${v}</button>`).join('')}</div>`
function adaBars(rows,max,suffix='',digits=1){
 return `<div class="adaBars">${rows.map(([tag,x])=>`<div><span>${tag}</span><i aria-hidden="true"><u style="width:${100*x/max}%"></u></i><b>${x.toFixed(digits)}${suffix}</b></div>`).join('')}</div>`
}
const adaScores={ada:[69.1,83.1],astra:[54.1,62.7]}
function adaComparison(k){
 const [a,b]=adaScores[k],model=k==='ada'?'GPT-Ada':'GPT-6.3 Astra'
 return `${adaBars([['Open-RUA',a],['内部 Harness',b]],100)}
 <div class="adaTake"><b>相差 ${(b-a).toFixed(1)} 分</b><span>同一个 ${model}，换一套执行框架，得分就变了。单凭这张图，无法把差距归给某个工具或某项训练。</span></div>`
}
function adaRead(){
 return `<section><h2>取花瓶时，为什么要抬起另一只手？</h2>
 <p>OpenAI 在 Voyager 中展示了通用模型 GPT-Ada 怎么操作机器人。它接到的任务是打开 3D 打印机，取出花瓶，再关上门。</p><p>花瓶刚离开打印机就歪了。GPT-Ada 抬起空闲的手，用腕部相机从侧面看，再引导另一只手扶正花瓶。<strong>看不清时，先决定从哪儿看，再决定怎么动。</strong></p>
 <div class="adaSteps">${[['发现偏差','花瓶倾斜'],['主动观察','换到侧视角'],['更新动作','扶正再放下']].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>
 <p class="adaFine">视频长 58 秒，素材来自 4 次会话，合计约 73 分钟，包含网络中断。这两个时长都不能当作连续作业的平均用时。${adaRaw('ada_cn','看视频和图注')}</p>
 <details><summary>不到 20 分钟练好一段旋律，能说明什么？</summary><p>练习同一段 59 个音符的乐句，机器人从漏掉 12 个音到全部弹对。期间研究员给出反馈，模型还在仿真中试了不同的手部动作。要验证迁移，换一段没练过的曲子，分别记录首次成绩、练习次数和提示次数。演示没有交代是否更新了权重。</p></details></section>
 <section><h2>同一个模型，换套执行框架会怎样？</h2>
 <p>在机器人系统里，Harness 决定模型能看到什么、可以调用哪些工具、失败后怎样重试。下面固定模型，比较同一套内部仿真评测的两列得分。</p>
 <div class="adaWell">${adaPicker('score',{ada:'GPT-Ada',astra:'GPT-6.3 Astra'},'ada','选择对比模型')}<div id="ada-score" aria-live="polite">${adaComparison('ada')}</div></div>
 <p class="adaFine">来源为 ${adaRaw('ada','OpenAI Voyager 的 Robotics 图表')}，选择 Simulation。内部评测覆盖 50 项任务。上方单位为分。</p>
 <details><summary>真机图上的 0.785 是成功率吗？</summary><p>真机图的纵轴是平均奖励，GPT-Ada 生成约 13,739 个 token 时该值约为 0.785。没有逐局二值判定，无法换算成成功数。另一张 BEHAVIOR-1K 2026 图才报告仿真完整任务成功率，GPT-Ada 为 60.8%，GPT-6.3 Astra 为 40.4%。</p>${links(['ada','ada_behavior'])}</details></section>
 <section><h2>具身“大脑”岗位还要学 VLA 吗？</h2>
 <p>建议继续学动作表示和控制接口。${adaRaw('ada_press','第一财经的采访')}里，有人看好通用大模型做规划，也有人关注动作速度和部署成本。官方对照没有给出同一硬件、相同预算下覆盖所有 VLA 的结论。</p>
 <p><strong>可以从你熟悉的 Agent 工程切入。</strong>先让模型选择观察、执行或停止，再把其中一个动作交给专用策略。比较任务是否完成、动作间隔和人工接管次数。${adaRaw('ada_rua','阅读开源接口')}，区分 Direct 和 Hybrid 两种做法。</p>
 <p class="adaFine">2026 年 12 月 21 日发布时，Voyager 首批面向部分合作机构。OpenAI 提到实时机器人 API，未提供以下开源项目与 GPT-Ada 使用同一推理栈的证据。本站练习无需申请权限。</p></section>`
}
const adaLatency={
 flash:['FlashRT NVFP4',11.6412,7.8968],trt:['TensorRT',23.7355,19.1566],
 graph:['CUDA Graph',27.6729,24.2404],eager:['PyTorch Eager',125.4972,123.0708],
 best:['5090_best',4.7207,4.6281]
}
function adaSplit(k){
 const [,total,gpu]=adaLatency[k],[,after,newGpu]=adaLatency.best
 const saved=total-after,model=gpu-newGpu
 return {speed:total/after,saved,model,other:saved-model,pct:(saved-model)/saved*100}
}
function adaBreakdown(k){
 const prior=adaLatency[k],d=adaSplit(k)
 return `<div class="adaLegend"><span>GPU 模型计算</span><span>模型外耗时估算</span></div>
 <div class="adaBars stacked">${[prior,adaLatency.best].map(([name,total,gpu])=>`<div><span>${name}</span><i aria-hidden="true"><u style="width:${100*gpu/prior[1]}%"></u><u style="width:${100*(total-gpu)/prior[1]}%"></u></i><b>${total.toFixed(4)} ms</b></div>`).join('')}</div>
 <div class="adaTake"><b>${d.speed.toFixed(2)}×</b><span>每次少用 ${d.saved.toFixed(4)} ms。其中模型计算节省 ${d.model.toFixed(4)} ms，其余环节节省 ${d.other.toFixed(4)} ms，约占节省时间的 <strong>${d.pct.toFixed(1)}%</strong>。</span></div>
 <p class="adaFine">${k==='flash'?'这组对照中，模型外节省的时间超过一半。先给图像处理、数据搬运和动作解码分别计时。':'优化版的时间没变。切换基线会改变倍数，也会改变最值得优化的环节。'}</p>`
}
function adaGapMeans(weighted){
 return [0,2].map(j=>{
  const weight=r=>weighted?r[j]:1
  return adaIntervals.reduce((a,r)=>a+weight(r)*r[j+1],0)/adaIntervals.reduce((a,r)=>a+weight(r),0)
 })
}
function adaGaps(k){
 const [a,b]=adaGapMeans(k==='pooled')
 return `${adaBars([['官方 vLLM',a],['UltraFast',b]],1800,' ms')}
 <div class="adaTake"><b>${(a/b).toFixed(2)}×</b><span>${k==='pooled'?'每次间隔权重相同。两组分别记录了 2,202 和 1,985 次间隔，复算结果与项目报告一致。':'每个任务权重相同。先求各任务的平均间隔，再对 10 个任务取平均。这是本站的另一种汇总方式。'}</span></div>`
}
function adaRuntime(){
 return `<section><h2>先问清楚，秒表从哪里开始？</h2>
 <p>看到 OpenAI 提到实时机器人 API，答主把问题拆成两层。VLA 生成一批动作要多久？由多个模型协作的机器人 Agent（RUA），两次动作之间又要等多久？</p><p>他看好这次进展对技术的推动，对资本市场的反应保留判断。他给大模型工程师的建议是，<strong>先找出机器人在等什么，再让 Coding Agent 反复优化最慢的算子。</strong></p>
 <p>评论里 Alex 追问显卡数量，作者确认两组 GR00T 测试各用一张卡。Lento 则用 8 张 A800。下面复算的是 UltraFast Embodied 团队的开源实验，无法据此推断 GPT-Ada 的内部实现。</p>
 <div class="adaLinks">${adaRaw('z5','知乎原文与评论')}${adaRaw('ada_uf','项目时间线')}${adaRaw('ada_git','代码与复测说明')}</div></section>
 <section><h2>VLA · 4.72 毫秒用在了哪里？</h2>
 <p>GR00T N1.7 从 CPU 收到观测开始计时，到 CPU 拿到解码动作结束。单张 RTX 5090，批量为 1，双路 256 × 256 图像，4 步去噪。换个基线，看看加速比如何变化。</p>
 <div class="adaWell">${adaPicker('latency',{flash:'FlashRT',trt:'TensorRT',graph:'CUDA Graph',eager:'Eager'},'flash','选择 GR00T 基线')}<div id="ada-latency" aria-live="polite">${adaBreakdown('flash')}</div></div>
 <p class="adaFine">${adaRaw('ada_time','查看 5090 原始计时表')} · 提交 5822293。两档序列长度等权汇总。模型外时间按端到端减纯模型时间估算，两者分别计时。</p>
 <p><strong>先减少搬运。</strong>把预处理、状态归一化和动作解码并入 CUDA Graph，减少来回传输，再看视觉编码和去噪算子。单张 4090 上，项目给出的 FlashRT 和优化版用时为 18.299 和 10.200 ms，加速比约为 1.79。</p>
 <details open><summary>原帖与仓库的成功数有出入</summary>
 <p>知乎回答列出 FlashRT 为 450/500，优化版为 453/500。${adaRaw('ada_success','仓库的逐局记录')}里，5090_best 在 520 步上限下合计 447/500。两份记录能否逐局配对尚不明确。报告时分开列出，先统一权重、初态和步数上限，再讨论精度变化。</p>
 <p class="adaFine">${adaRaw('ada_vla','查看 4090 / 5090 的测试设置')}。4090 组的优化版上限为 520 步，四个基线上限为 720 步。</p></details></section>
 <section><h2>RUA · 下一次动作要等多久？</h2>
 <p>Lento 1.0 这组实验从上个动作结束计到下个动作开始，含相机采集，不含机械运动。两组都用 8 张 A800、BF16、TP8 和异步观察器。10 个任务，每组每个任务 5 个相同初态。</p>
 <div class="adaWell">${adaPicker('gaps',{pooled:'按间隔数加权',equal:'每个任务等权'},'pooled','选择 Lento 汇总方式')}<div id="ada-gaps" aria-live="polite">${adaGaps('pooled')}</div></div>
 <p class="adaFine">本站用 ${adaRaw('ada_gaps','分任务 CSV')} 的间隔数和均值复算。${adaRaw('ada_ruatime','查看计时定义')}。动作间隔缩短，无法直接推出控制频率翻倍。</p>
 <details><summary>熟悉 KV Cache，可以从哪一步下手？</summary>
 <p>等观察器返回时，规划器可先对确定不变的前缀做预填充。收到新反馈后核对前缀，匹配才复用缓存。深度图和点云尽量留在 GPU，减少跨设备搬运。</p>
 <p>预取也可能拖慢整条链路。作者记录了一个反例。10 轮规划里，预先编码了 24 份图像前缀，只用到 4 份。负责预取的 GPU 拖慢了其余 7 张卡。改为按需编码后，平均间隔从 1,183 降至 1,134 ms。这里比较的是预取方案，和上面的整套系统对照分开看。</p></details>
 <details><summary>让 Coding Agent 迭代优化（RSI），怎样验收？</summary><p>以答主分享的 4090 实验为例，把输入图像从 RGB 三通道补零到八通道，多算了一些，却让显存读写更规整。可以让 Agent 分别测原版和补零版，检查节省的访存时间能否抵消额外计算。</p><p>先锁定输入、基线、精度阈值与计时区间。每轮只改一个环节，先比固定输入下的动作输出，再复测闭环成功率和尾延迟。把退化的轨迹加入下一轮回归集。固定输入下的动作一致，也不能替代动态环境测试。</p></details></section>
 <section><h2>没有 GPU，怎么核对这些数字？</h2>
 <p>解压实验包，进入目录运行 <code>python3 check_runtime.py --download</code>。脚本用 Python 标准库读取指定版本的三份公开数据，核对 500 局成败和两种加速比。它只复算记录，不运行模型。</p>
 <div class="adaLinks"><a class="secondary" download="rail-lab.zip" href="rail-lab.zip">${icon('download',16)}下载实验包</a>${adaRaw('ada_git','核对项目版本')}</div></section>`
}

const adaSchedules={cached:'不刷新',once1:'第 1 推后',once2:'第 2 推后',once5:'第 5 推后',every:'每推之后'}
function adaBatch(k){
 const rows=refreshTrial.runs.filter(r=>r.cadence===k)
 const base=refreshTrial.runs.filter(r=>r.cadence==='cached')
 const pairs=rows.map(r=>[base.find(b=>b.case===r.case),r])
 const csv=['id,A,B',...pairs.map(([a,b])=>[a.case,+a.success,+b.success].join(','))].join('\n')
 const wins=rows.filter(r=>r.success).length,reads=rows.reduce((n,r)=>n+r.reads,0)
 const retreat=rows.find(r=>r.case==='retreat')
 const memo=`${adaSchedules[k]} · 通过 ${wins}/4，合计额外读取 ${reads} 次。目标后移时，最终偏差 ${retreat.gap.toFixed(1)} mm。`
 return {pairs,retreat,wins,reads,csv,memo}
}
function adaRefresh(k){
 const {pairs,retreat,wins,reads}=adaBatch(k)
 const hints={
  cached:'目标变化后仍按 300 mm 行动。方块停在原来的目标附近，两个移标场景都失败了。',
  once1:'第一推后，目标还没变。读取四次得到的都是旧值，结果与不刷新相同。',
  once2:'第二推后，方块已越过后移的新目标。立刻停手仍差 22 mm，但避免了继续推远。换到第 5 推后再看，比较两次的误差。',
  once5:'通过数和第二推后刷新相同。后移场景里，三次多余的推进让超出的距离又增加了约 140 mm。',
  every:'通过数和第二推后刷新相同，多读了 17 次目标。这四个场景的变动时刻已知，不能据此决定真机的采样频率。'
 }
 const cell=r=>`<td>${r.gap.toFixed(1)}<small class="${r.success?'adaPass':'adaMiss'}">${r.success?'通过':'失败'}</small></td>`
 return `<div class="adaStats"><span>通过 <b>${wins} / 4</b></span><span>额外读取目标 <b>${reads} 次</b></span></div>
 <table class="adaTable"><caption>各场景的最终偏差（毫米）</caption><thead><tr><th>场景</th><th>不刷新</th><th>${adaSchedules[k]}</th></tr></thead><tbody>${pairs.map(([a,b])=>`<tr><th scope="row">${caseNames[a.case]}</th>${cell(a)}${cell(b)}</tr>`).join('')}</tbody></table>
 <p class="adaFine">偏差 = 实际目标 − 方块中心。负数表示已经推过头。</p><p>${hints[k]}</p>
 <details><summary>逐步看「目标后移」时的动作</summary>
 <table class="adaTable"><caption>${adaSchedules[k]} · 加粗表示重新读取目标，位置单位为毫米</caption><thead><tr><th>已推</th><th>中心</th><th>目标</th><th>记忆</th><th>决策</th></tr></thead><tbody>${retreat.steps.map(s=>`<tr><th scope="row">${s.after_pushes}</th><td>${s.center.toFixed(1)}</td><td>${s.actual}</td><td>${s.refresh?'<strong>'+s.seen+'</strong>':s.seen}</td><td>${s.action==='stop'?'停止':'推 '+s.action.slice(4)}</td></tr>`).join('')}</tbody></table></details>`
}
function adaLab(){
 return `<section><h2>只允许再看一次，你选哪一步？</h2>
 <p>把花瓶案例里的“再看一眼”换成读取推块目标。方块只能向右推，目标起初在 300 mm。第二推后，目标可能前移到 380 mm、后移到 100 mm，也可能保持不变。</p>
 <p><strong>每一步都能看到方块，只改变读取目标的时机。</strong>先猜哪种策略有用，再切换下面的选项。</p>
 <div class="adaWell">${adaPicker('refresh',adaSchedules,'once2','选择目标刷新时机')}<div id="ada-refresh" aria-live="polite">${adaRefresh('once2')}</div></div>
 <p class="adaFine">本站实测 · MuJoCo ${refreshTrial.mujoco} · 4 个固定场景 × 5 种策略。读取次数按四局合计，不计初始观测。这里没有模拟读取耗时，也没有调用 GPT-Ada。</p>
 <details><summary>动作怎么选？怎样算成功？</summary><p>记住的目标比当前位置远至少 70 mm，推杆前进 60 mm。还差 15 mm 以上但不到 70 mm 时，前进 20 mm。其余情况停止。正常停止且距实际目标不超过 15 mm 才算通过。低阻尼组改变方块阻尼，目标固定。</p></details>
 <div class="adaLinks"><button class="secondary" data-ada-act="csv">${icon('download',16)}下载本组 CSV</button><button class="secondary" data-ada-act="memo">${icon('note',16)}记到第 9 课</button><a href="#tools/eval">打开配对评测</a></div>
 <p class="adaFine">在配对评测中打开下载的 CSV。A 为不刷新，B 为当前选择。四个场景用于定位失败，不足以估计真实环境的成功率。</p></section>
 <section><h2>在本机重跑这 20 局</h2><p>解压实验包，按 README 准备 Python 环境。在实验目录运行 <code>python refresh_target.py</code>，将生成的 <code>my-refresh.json</code> 与 <code>results/refresh.json</code> 对照。只需要 CPU。</p>
 <p><strong>改动移标时刻。</strong>运行 <code>python refresh_target.py --move-after 3</code>，让目标晚一推才移动。第二推后刷新还能发现移动吗？</p><details><summary>核对第二轮 20 局的结果</summary><p>第二推后刷新一次，读到的还是旧目标，最终通过数从 3/4 降到 2/4。每推都看仍通过 3/4，但四局合计多读了 1 次。两轮的逐步记录都在实验包的 <code>results</code> 目录里。</p></details>
 <div class="adaLinks"><a class="primary" href="rail-lab.zip" download="rail-lab.zip">${icon('download')}下载实验包</a><a href="#lab">回放原始推块轨迹</a></div></section>`
}
function adaPage(k){
 const [content,course,tool,next,what]={
  read:[adaRead,1,'rua','runtime','画出机器人拿花瓶时的观察、行动和复核过程。圈出必须更新观测的那一步。'],
  runtime:[adaRuntime,13,'uf','lab','在同一台机器上，分别计时模型计算和整次调用。汇报加速比时写清比较对象。'],
  lab:[adaLab,8,'trace','read','找出通过数相同、误差却不同的两组记录。用第一次动作分歧解释原因。']
 }[k]
 return `<div class="crumb"><a href="#industry">行业观察</a> / GPT-Ada 专题</div>
 <div class="adaHead"><h1>GPT-Ada 怎样指挥机器人？</h1>
 <p>跟着知乎答主「所了个长」的推理加速案例，看看机器人把时间花在了哪里。</p>
 <div class="adaLinks">${adaRaw('z5','知乎回答与评论')}${adaRaw('ada_cn','OpenAI 官方演示')}<small>2026.12.23 核对</small></div></div>
 <div class="adaTabs" role="navigation" aria-label="GPT-Ada 专题">${Object.entries(adaSections).map(([key,v],i)=>`<a href="${adaUrl(key)}" ${key===k?'aria-current="page"':''}><span>0${i+1}</span>${v}</a>`).join('')}</div>
 <div class="columns sub adaLayout"><article class="panel adaArticle">${content()}
 <div class="adaLinks adaNext"><a class="primary" href="${adaUrl(next)}">${k==='lab'?'回看演示':'下一步 · '+adaSections[next]}</a><button class="secondary" data-ada-act="prompt">${icon('copy',16)}复制 Codex 练习题</button></div></article>
 <aside><section class="panel explain"><h3>学完试着做</h3><p>${what}</p>${lessonLink(lessons[course])}${dirEntry(toolByKey(tool))}</section>
 <section class="panel explain"><h3>原文与数据</h3>${refs(adaRefs[k],true)}</section></aside></div>`
}
function mountAda(k){
 let choice='once2'
 const update={score:adaComparison,latency:adaBreakdown,gaps:adaGaps,refresh:adaRefresh}
 $$('[data-ada-control]').forEach(btn=>btn.onclick=()=>{
  const {adaControl:id,choice:key}=btn.dataset
  if(id==='refresh')choice=key
  btn.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===btn))
  $('#ada-'+id).innerHTML=update[id](key)
 })
 $$('[data-ada-act]').forEach(btn=>btn.onclick=()=>{
  switch(btn.dataset.adaAct){
   case 'prompt':return benchCopy(adaTasks[k]+'\n\n'+adaRefs[k].filter(x=>src[x].type!=='知乎'||k==='read').map(x=>src[x].title+' '+src[x].url).join('\n'))
   case 'csv':return benchData('target-'+choice+'.csv',adaBatch(choice).csv,'text/csv')
   case 'memo':return benchNote({label:'观察时机 · MuJoCo',lessonIds:[8]},adaBatch(choice).memo)
  }
 })
}
