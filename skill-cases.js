// Local study cases. The browser presents recorded results and copies instructions only.
const skillRepo='https://github.com/PhenixZhang/embodied-ai-lab'
const skillSource=k=>skillRepo+'/tree/main/skills/'+skillNames[k]
const codexGuide='https://developers.openai.com/codex/skills/'
const paperLink='https://arxiv.org/pdf/2506.09985v1'
const skillExamples={
 paper:{
  title:'为什么抓放杯子的成功率更高？',
  tag:'V-JEPA 2 · 48 页 PDF',symbol:'book',
  bars:[['单独抓杯',13,20],['抓放杯子',16,20]],
  finding:'抓放时多给了两张子目标图。两个成功率不能直接比较。',
  how:'把论文保存为 V-JEPA-2.pdf，在 Codex 中打开文件所在的目录。',
  prompt:'用 $embodied-paper-review 精读当前目录的 V-JEPA-2.pdf。核对图 10、表 2、表 3 和附录 B.2，解释抓取和抓放的输入、成功次数与分母。找一处正文结论的例外，给出一个能在离线数据上验证的实验。标清页码和推算过程。',
  script:'python "$SKILL/scripts/evidence.py" V-JEPA-2.pdf --find "Table 2 Zero-Shot" "Table 3 Planning"\npython "$SKILL/scripts/evidence.py" V-JEPA-2.pdf --pages 14-15,37',
  dependency:'python -m pip install PyMuPDF',keywords:'世界模型 JEPA2 V-JEPA 2 PDF PyMuPDF 论文精读'
 },
 trace:{
  title:'推块达标，最后一推真的有用吗？',
  tag:'MuJoCo · 8 局 49 步',symbol:'route',
  bars:[['固定计划',1,4],['规则反馈',3,4]],
  finding:'低阻尼时，推杆没碰到方块。原地等 400 毫秒，方块也能达标。',
  how:'解压工坊实验包，在 Codex 中打开包含 traces.json 和 retreat.json 的目录。',
  prompt:'用 $robot-trajectory-review 复盘 traces.json 和 retreat.json。按初态、阻尼和实际目标变化配对。比较固定计划与规则反馈的首次动作分歧、最终误差和成功数。检查低阻尼第 5 步是否发生接触。检查工坊虚拟环境。若有 MuJoCo 3.3.7，用 branch_rail.py 对照等时等待。分开报告日志推断和仿真实测。',
  script:'python "$SKILL/scripts/review_rail.py" traces.json retreat.json\npython "$SKILL/scripts/branch_rail.py" traces.json --run 6 --step 5\npython timing_check.py',
  dependency:'python -m pip install -r requirements.txt',keywords:'推块 仿真 轨迹 复盘 实战工坊 低阻尼 MuJoCo 日志 JSON'
 }
}
function installText(k){
 const keys=k==='both'?['paper','trace']:[k]
 return '请用 $skill-installer 从以下 GitHub 路径安装'+(keys.length>1?'两个':'这个')+' Skill，保留完整目录和 scripts、agents 子目录。若已有同名版本，先对比差异并备份旧版，保留我的本地修改。安装后核对脚本文件，告诉我实际安装路径和调用方式。\n'+keys.map(skillSource).join('\n')
}
function bundleLink(k,label,cl=''){
 return `<a class="${cl}" download="${k==='both'?'embodied-skills':skillNames[k]}.zip" href="${skillBundles[k]}">${icon('download',17)}${label}</a>`
}
const installButton=(k,label,cl='')=>`<button class="${cl}" data-install="${k}" aria-label="${label} · ${k==='both'?'两项 Skill':toolByKey(k).title}">${icon('copy',16)}${label}</button>`
function outcome(k){
 return `<div class="caseBars" role="group" aria-label="${k==='paper'?'论文报告的真机任务':'工坊仿真'}成功次数与总次数">${skillExamples[k].bars.map(([name,n,total])=>`<div><span>${name}</span><i aria-hidden="true"><u style="width:${100*n/total}%"></u></i><b>${n} / ${total}</b></div>`).join('')}</div>`
}
function caseList(items){
 if(!items.length)return ''
 return `<section class="caseShelf" aria-label="Codex Skill 实测">
 <div class="caseRow"><h2>Codex Skill 实测</h2>${items.length===2?`<div class="caseLinks">${installButton('both','复制两项安装指令')}${bundleLink('both','下载合集')}</div>`:''}</div>
 <div class="caseGrid">${items.map(t=>{
 const k=t.key,x=skillExamples[k]
 return `<article class="panel caseCard case-${k}"><div class="caseRow"><a class="caseName" href="${toolURL(t)}"><span>${icon(x.symbol,19)}</span><b>${t.title}</b><small>${x.tag}</small></a>${saveBtn(t.id)}</div>
 <h3><a href="${toolURL(t)}">${x.title}</a></h3>${outcome(k)}<p>${x.finding}</p>
 <div class="caseLinks"><a class="caseVisit" href="${toolURL(t)}">案例与用法</a>${installButton(k,'复制安装指令')}${bundleLink(k,'下载 ZIP')}</div></article>`
 }).join('')}</div></section>`
}
function caseInput(k){
 return k==='paper'?ext({url:paperLink},icon('file',16)+'打开论文 PDF','caseAction'):
 `<a href="rail-lab.zip" download="rail-lab.zip" class="caseAction">${icon('download',16)}下载工坊实验包</a>`
}
function caseReport(k){
 if(k==='paper')return `<p>V-JEPA 2-AC 在两间实验室每项各试 10 次。按表 2 换算，单独抓杯成功 7 + 6 次，完整抓放成功 8 + 8 次。</p>
 <p><strong>目标提示不同。</strong>单独抓杯只给一张目标图。抓放时，实验者给出抓住、移近、放好三个阶段的目标图，分别执行 4、10、4 步。只给最终目标图时，不能照搬 80% 的成功率。</p>
 <p><strong>核对一个反例。</strong>表 3 中，实验室 2 的抓盒成功率两种方法都是 20%。V-JEPA 2-AC 规划每个动作约需 16 秒，Cosmos 约 4 分钟，两者每轮搜索的候选数也不同。</p>
 <div class="caseLinks">${[[14,'图 10 和表 2'],[15,'表 3'],[37,'附录 B.2']].map(([p,label])=>ext({url:paperLink+'#page='+p},label)).join('')}</div>
 <p class="caseNote">这里实测的是 Skill 阅读和核对论文的能力。真机数据来自作者，本次没有运行模型或操作机械臂。</p>`
 return `<p>目标前移和低阻尼两局，反馈策略都挽回了失败。目标后移 200 mm 时，方块已经越过容差范围，单向推杆无法补救。</p>
 <table><caption>终局误差（目标减方块中心，单位 mm）</caption><thead><tr><th>场景</th><th>固定计划</th><th>规则反馈</th></tr></thead><tbody>${[['正常','−2.034','−2.030'],['前移 80 mm','+77.966','−2.030'],['低阻尼','−35.005','+7.993'],['后移 200 mm','−202.034','−22.034']].map(([s,a,b])=>`<tr><th scope="row">${s}</th><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>
 <p><strong>最后一次小推没有接触。</strong>从 traces.json 第 6 局第 5 步前的同一状态出发，推杆前进 20 mm 后等待，或全程原地等待。400 毫秒后两组都没有接触记录，方块中心都到了 <strong>292.007 mm</strong>。方块靠惯性滑入目标区。</p>
 <p><strong>再测一次移标时机。</strong>把第二推缩至 20 mm，第二推结束就移标时能通过 4/4。把移标固定在 1.2 秒，只能通过 3/4。缩短动作也让策略更早看到了新目标。</p>
 <p class="caseNote">MuJoCo 3.3.7 离线仿真。正常停止且误差绝对值不超过 15 mm 算通过。8 局共 49 步，除规划耗时外与原记录一致。结果仅适用于这些确定性场景。</p>`
}
function terminalExample(k){
 const p=k==='paper'
 return `<details class="caseFold"><summary>在终端复现${p?'论文定位':'轨迹对照'}</summary>
 <p>在材料目录打开终端。下面使用 macOS / Linux、Python 3.13 和独立虚拟环境。如果安装器返回其他 Skill 路径，请替换 SKILL 的值。</p>
 <pre>${esc(terminalText(k))}</pre><button class="caseAction" data-shellcopy="${k}">${icon('copy',16)}复制终端命令</button>
 <p>${p?'先确认能定位第 14、15 页，再检查第 37 页的子目标切换条件。':'只做日志核验时，review_rail.py 仅用 Python 标准库。branch_rail.py 需要 MuJoCo 3.3.7。对照输出可查实验包内的 results 目录，timing_check.py 会另存 my-timing.json。'}</p>
 </details>`
}
function terminalText(k){
 return ['SKILL="${CODEX_HOME:-$HOME/.codex}/skills/'+skillNames[k]+'"','if [ ! -f "$SKILL/SKILL.md" ]; then SKILL="$HOME/.agents/skills/'+skillNames[k]+'"; fi','python3.13 -m venv .venv','source .venv/bin/activate',skillExamples[k].dependency,skillExamples[k].script].join('\n')
}
function skillPage(t){
 const k=t.key,x=skillExamples[k],name=skillNames[k],p=k==='paper'
 return `<div class="crumb"><a href="#tools">学习工具</a> / Codex Skill / ${t.title}</div>
 <div class="skillLayout case-${k}">
 <section class="panel caseStart">
 <div class="caseRow"><div class="caseName"><span>${icon(x.symbol,20)}</span>Codex Skill · ${t.goal}</div>${saveBtn(t.id)}</div>
 <h1>${t.title}</h1><p>${t.hint}</p>
 <div class="caseLinks mainInstall">${installButton(k,'复制安装指令','primary')}${bundleLink(k,'下载完整 ZIP','secondary')}${ext({url:skillSource(k)},'GitHub 源码')}</div>
 <p class="caseNote">把指令粘贴到 Codex 并发送。安装后新开对话，输入 <code>$${name}</code> 检查是否可用。</p>
 <details class="caseFold"><summary>查看安装指令、手动安装与升级</summary>
 <pre>${esc(installText(k))}</pre>
 <p>解压 ZIP，把包含 SKILL.md、agents 和 scripts 的 <code>${name}</code> 整个文件夹放到用户主目录的 <code>.agents/skills/</code> 下。确保路径是 <code>~/.agents/skills/${name}/SKILL.md</code>。</p>
 <p>已有旧版时，先备份到技能目录之外，再替换原安装位置的同名文件夹，避免重复安装。若列表未刷新，重启 Codex。${ext({url:codexGuide},'查看官方说明','original')}</p>
 </details></section>
 <article class="panel caseRead">
 <div class="caseTag">${x.tag}</div><h2>${x.title}</h2>
 <h3>准备材料</h3><p>${x.how}</p>${caseInput(k)}
 <h3>把任务发给 Codex</h3><div class="casePrompt"><p>${esc(t.prompt)}</p><button class="caseAction" data-taskcopy="${k}">${icon('copy',16)}复制案例提问</button></div>
 <h3>核对实测结果</h3>${outcome(k)}${caseReport(k)}
 ${terminalExample(k)}
 <details class="caseFold"><summary>阅读 SKILL.md 原文</summary><pre>${esc(skillDocs[k])}</pre>
 <div class="caseLinks"><button data-doccopy="${k}">${icon('copy',16)}复制说明</button><a href="${skillFiles[k]}" download="SKILL.md">${icon('download',16)}仅下载说明</a></div></details>
 </article>
 <aside><section class="panel explain"><h3>运行条件</h3>
 <p>${p?'使用本地 PDF 检索脚本需要 PyMuPDF。没有这个库时，也可以让 Codex 用现有的 PDF 阅读工具核对原文。':'用 Python 3 即可核验两份日志。要复现推杆接触和等时等待，请指定安装了 MuJoCo 3.3.7 的 Python 环境。'}</p>
 <p>${p?'无需下载模型权重。':'用工坊提供的示例即可。换成自己的记录时，请先脱敏。'}</p>
 </section><section class="panel explain"><h3>配合这节课</h3>${lessonLink(lessons[t.lesson])}${p?links(['z4','ijepa','jepa']):'<a class="lessonJump" href="#tools/trace">在站内诊断轨迹</a>'}</section>
 <section class="panel explain"><h3>另一个实测案例</h3>${dirEntry(toolByKey(p?'trace':'paper'))}</section>
 <a class="secondary" href="#tools">返回学习工具</a></aside>
 </div>`
}
