# 具身研习所

[打开算法地图](https://phenixzhang.github.io/embodied-ai-lab/) · [5 小时上手](https://phenixzhang.github.io/embodied-ai-lab/#fast) · [学习工具](https://phenixzhang.github.io/embodied-ai-lab/#tools) · [资料库](https://phenixzhang.github.io/embodied-ai-lab/#library)

围绕机器人操作的算法知识地图，按感知与数据、策略学习、规划与控制、部署与评测四个方向组织 12 个主题。每个主题都有关键公式、可调算例、NumPy 代码、对照实验和原始资料。网页直接计算示例，不在浏览器里训练策略。

- [同一段动作，三种动作头各学什么？](https://phenixzhang.github.io/embodied-ai-lab/#home/vla) 切换流匹配、扩散和动作 Token，调整参数后可复制或下载对应的 Python 代码。
- [离线变好，闭环退步](https://phenixzhang.github.io/embodied-ai-lab/#home/eval/drop) 对齐初态，检查轨迹分布，再看离线强化学习的优势权重。
- [动作块衔接抖动](https://phenixzhang.github.io/embodied-ai-lab/#home/timing/jitter) 排查队列耗尽、动作生成和轨迹跟踪。

「保存全图」导出四个方向和五条排查路径。「记录当前实验」将参数、结果和对照设计存入当前浏览器的课程笔记。

## GPT-Ada 专题

从[知乎回答和评论](https://www.zhihu.com/question/2118649021137023119/answer/2118759887249334864)出发，分别看官方演示、开源项目的计时数据和本站的推块实验。

1. [看懂演示](https://phenixzhang.github.io/embodied-ai-lab/#industry/ada) · 对照 [OpenAI Voyager](https://openai.com/index/voyager/#robotics) 的取花瓶和弹琴案例，切换执行框架，分清平均奖励、仿真得分和完整任务成功率。
2. [拆解推理耗时](https://phenixzhang.github.io/embodied-ai-lab/#industry/ada/runtime) · 切换 GR00T 基线和 Lento 加权方式。知乎回答中的 453/500 与[项目原始记录](https://github.com/ultrafast-embodied/ultrafast-embodied/blob/582229304b28c576f6187780c3dbcff95a3f6b34/VLA/GR00T-N1.7/docs/results/5090/libero10.json)中的 447/500 分开列示。
3. [动手做对照](https://phenixzhang.github.io/embodied-ai-lab/#industry/ada/lab) · 比较五种读取目标的时机，再把移标推迟一步。两轮共 40 局 MuJoCo 仿真，附逐步记录、CSV 导出和 Codex 练习题。

解压 [CPU 实验包](rail-lab.zip) 后，在实验目录运行 `python3 check_runtime.py --download` 即可复算开源数据。按包内 README 安装 MuJoCo 后，运行 `python refresh_target.py` 和 `python refresh_target.py --move-after 3` 可重跑两轮观察实验。实验没有调用 GPT-Ada 或真实机器人。

## 课程归档

在[原课程目录](https://phenixzhang.github.io/embodied-ai-lab/#courses)中点击站点，查看本阶段的课程、动手任务与验收示例。打开「我该从哪开始？」可按目标选课，切换到「网站怎么用」可查看四个学习入口。

「课程总览」列出当前路线的全部课程。「导出课表」会下载带时长、交付物和当前进度的 PNG 长图，不包含笔记。完成一课后，在课末点「标记完成」。两条路线共用课程记录。

- 刚接触具身智能，可以先走 5 小时路线，完成任务拆解、行业判断、岗位对照、仿真和模型接入。
- 准备转岗面试，可以按 24 小时路线走完六个阶段。每个阶段都有示例与验收标准，最终整理出项目仓库和面试讲稿。
- 想看世界模型如何影响动作选择，可以直接试 [第 13 课的 JEPA 小实验](https://phenixzhang.github.io/embodied-ai-lab/#lesson/13)。先改方块颜色，再改速度，最后用不同阻尼的仿真记录核对第五次推进动作。

## 用 Codex 跑两个实测案例

[学习工具](https://phenixzhang.github.io/embodied-ai-lab/#tools) 中有 18 个工具，可按读论文、看数据、学大模型、跑仿真和做评测筛选。两份原创 Skill 都包含完整的说明、Codex 配置和辅助脚本。

| Skill | 从案例开始 | 下载与源码 |
| --- | --- | --- |
| 具身论文精读 | [核对 V-JEPA 2 的抓取与抓放成功率](https://phenixzhang.github.io/embodied-ai-lab/#tools/item/paper) | [完整 ZIP](https://phenixzhang.github.io/embodied-ai-lab/embodied-paper-review.zip) · [源码](skills/embodied-paper-review) |
| 机器人轨迹复盘 | [检查低阻尼下的第五推](https://phenixzhang.github.io/embodied-ai-lab/#tools/item/trace) | [完整 ZIP](https://phenixzhang.github.io/embodied-ai-lab/robot-trajectory-review.zip) · [源码](skills/robot-trajectory-review) |

### 安装与升级

把下面的内容粘贴到 Codex 里发送。只想安装一个时，保留对应的 GitHub 地址即可。

```text
请用 $skill-installer 从以下 GitHub 路径安装 Skill，保留完整目录和 scripts、agents 子目录。若已有同名版本，先对比差异并备份旧版，保留我的本地修改。安装后核对脚本，告诉我实际安装路径和调用方式。
https://github.com/PhenixZhang/embodied-ai-lab/tree/main/skills/embodied-paper-review
https://github.com/PhenixZhang/embodied-ai-lab/tree/main/skills/robot-trajectory-review
```

手动安装时，[下载两项合集](https://phenixzhang.github.io/embodied-ai-lab/embodied-skills.zip)，把解压后的两个同名文件夹放到用户主目录的 `.agents/skills/` 下。确认 `~/.agents/skills/embodied-paper-review/SKILL.md` 和 `~/.agents/skills/robot-trajectory-review/SKILL.md` 存在，保留各自的 `scripts` 和 `agents`。升级时请先把旧版备份到技能目录之外，再替换原位置的整份目录。

安装后新开对话，输入 `$` 查看是否已识别。若列表没有刷新，可重启 Codex。详见 [Codex Skills 官方文档](https://developers.openai.com/codex/skills/)。

### 案例一 · V-JEPA 2 论文精读

下载 [V-JEPA 2 v1](https://arxiv.org/pdf/2506.09985v1)，另存为 `V-JEPA-2.pdf`，在 Codex 中打开所在文件夹。PDF 检索脚本依赖 PyMuPDF，无需模型权重。

```text
用 $embodied-paper-review 精读 V-JEPA-2.pdf，核对图 10、表 2、表 3 和附录 B.2，解释抓杯与抓放杯子的目标提示、成功次数和分母。找出一处正文结论的例外，给一个能在离线数据上验证的实验。
```

按[图 10 和表 2](https://arxiv.org/pdf/2506.09985v1#page=14)换算，两间实验室合计单独抓杯为 **13/20**，抓放杯子为 **16/20**。抓放由三张目标图分段引导。两项条件不同，不能把 80% 当作只给最终目标图时的成功率。这里核对的是论文原表，本项目没有独立运行模型和真机。

### 案例二 · 工坊推块轨迹

下载并解压[工坊实验包](https://phenixzhang.github.io/embodied-ai-lab/rail-lab.zip)。打开包含 `traces.json`、`retreat.json` 的目录。Python 3 标准库即可校验日志，等时对照需要使用安装了 MuJoCo 3.3.7 的环境。

```text
用 $robot-trajectory-review 复盘 traces.json 和 retreat.json，按初态、阻尼和目标变化配对，找出首次动作分歧和不可恢复的时刻。请检查工坊虚拟环境，用 branch_rail.py 验证低阻尼第 5 步的接触情况，对照等时等待，分开报告日志推断和仿真结果。
```

8 局 49 步中，固定计划通过 **1/4**，规则反馈通过 **3/4**。低阻尼时，第五步小推与原地等待 400 毫秒的末位置均为 **292.007 mm**，两组都没有接触。实验包的 `results` 目录附带 49 步核对表、等时对照结果和改变移标时机的 16 局补充实验。结果仅适用于这一仿真设置。

## 先做一次闭环实验

1. 打开 [工具调用](https://phenixzhang.github.io/embodied-ai-lab/#tools/agent)，选择「目标前移」，每次推进后检查观测编号和目标位置。
2. 调用 `stop` 结束本局，进入「轨迹诊断」，找到目标变化的那一步，看看剩余误差怎样变化。
3. 从 [实战工坊](https://phenixzhang.github.io/embodied-ai-lab/#lab) 下载 [MuJoCo 实验包](rail-lab.zip)，按包内 README 在本机复现。浏览器练习使用预先计算的仿真状态，未连接真机。

## 本地使用

下载仓库并解压，双击 `index.html` 即可阅读。也可以在仓库根目录运行以下命令，再访问 <http://127.0.0.1:8000/>。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

网页所需的图片、课程、脚本和示例数据均随仓库提供。查阅外部论文、视频和开源项目需要联网。收藏、笔记和学习进度保存在当前浏览器中，不同域名间不会自动同步。可在「学习笔记」中导出记录。
