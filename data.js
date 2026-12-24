// 课程引用统一使用资料 ID，确保原文与阅读提示在各页面一致。
const sources = [
['act','论文','ACT · 动作分块与时间集成','arXiv · 2304.13705','对照 CVAE 的训练和部署路径，区分预测长度、执行长度和时间集成。','https://arxiv.org/abs/2304.13705'],
['act_code','GitHub','ACT · 训练与推理代码','tonyzhaozh · act','在 policy.py 找 L1 重建、填充掩码和 KL 项，再到 imitate_episodes.py 看 temporal_agg。','https://github.com/tonyzhaozh/act'],
['dp','论文','Diffusion Policy · 条件动作去噪','arXiv · 2303.04137','对照观测窗口、动作预测窗口和执行窗口，检查每轮如何重新采样。','https://arxiv.org/abs/2303.04137'],
['dp_code','GitHub','Diffusion Policy · 策略实现','Stanford · diffusion_policy','跟踪训练时的噪声目标，以及部署时的反向去噪与动作切片。','https://github.com/real-stanford/diffusion_policy'],
['pi0','论文','π₀ · VLA 与动作流匹配','arXiv · 2410.24164','区分视觉语言主干和动作专家。核对条件流匹配中的插值方向。','https://arxiv.org/abs/2410.24164'],
['flow','论文','Flow Matching · 条件向量场回归','arXiv · 2210.02747','从条件概率路径推导速度目标，比较路径参数与实际控制时间。','https://arxiv.org/abs/2210.02747'],
['iql','论文','IQL · 离线价值学习','arXiv · 2110.06169','分开读 V 的非对称平方损失、Q 的自举目标和优势加权策略提取。','https://arxiv.org/abs/2110.06169'],
['dagger','论文','DAgger · 由策略访问状态再标注','arXiv · 1011.0686','研究示教分布与执行分布不同导致的误差累积。','https://arxiv.org/abs/1011.0686'],
['oxe','论文','Open X-Embodiment · 跨本体数据','arXiv · 2310.08864','对照机器人本体、动作定义和数据混合。检查同名字段的坐标系和单位。','https://arxiv.org/abs/2310.08864'],
['cpc','论文','CPC · 对比预测与 InfoNCE','arXiv · 1807.03748','从一个正样本和若干负样本出发，观察负样本选择怎样改变梯度。','https://arxiv.org/abs/1807.03748'],
['peract','论文','PerAct · 多任务三维操作','arXiv · 2209.05451','比较体素动作空间和直接预测连续位姿时的分辨率与计算量。','https://arxiv.org/abs/2209.05451'],
['simrand','论文','Domain Randomization · 视觉域随机化','arXiv · 1703.06907','关注视觉随机化与真实图像上的迁移，另行验证动力学偏移。','https://arxiv.org/abs/1703.06907'],
['lib_paper','论文','LIBERO · 操作任务的知识迁移','arXiv · 2306.03310','对照任务套件隔离物体、空间与目标的变化。','https://arxiv.org/abs/2306.03310'],
['camera_model','平台文档','OpenCV · 标定与投影','OpenCV · calib3d','核对内参、畸变和像素投影坐标的约定。','https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html'],
['se3','平台文档','Modern Robotics · 齐次变换','Modern Robotics · 3.3.1','推导相机到基座的变换顺序。分清点、向量和位姿。','https://modernrobotics.northwestern.edu/nu-gm-book-resource/3-3-1-homogeneous-transformation-matrices/'],
['ik','平台文档','Modern Robotics · 数值逆运动学','Modern Robotics · 6.2','从雅可比线性化与伪逆迭代开始，检查奇异位置附近的关节增量。','https://modernrobotics.northwestern.edu/nu-gm-book-resource/6-2-numerical-inverse-kinematics-part-1-of-2/'],
['ada','技术博客','GPT-Ada · 机器人演示与评测','OpenAI Voyager · 2026.12.21','在 Robotics 里切换 Real 和 Simulation，找出平均奖励、仿真得分和完整任务成功率各自的单位。','https://openai.com/index/voyager/#robotics'],
['ada_cn','技术博客','OpenAI Voyager 中文发布页','OpenAI · GPT-Ada','看取花瓶和练琴两段演示，再读可用性说明。区分主动观察、人工反馈和仿真试练。','https://openai.com/zh-Hans-CN/index/voyager/#robotics'],
['z5','知乎','GPT-Ada 这么强大，对具身智能是利好还是利空？','所了个长 · 回答与评论','从作者的 UltraFast Embodied 案例入手，查清单卡和八卡的区别，再区分一次前向与两次动作之间的等待。','https://www.zhihu.com/question/2118649021137023119/answer/2118759887249334864'],
['ada_uf','技术博客','UltraFast Embodied · 推理时间线','项目组 · VLA 与 RUA','对照 GR00T 和 Lento 的计时边界，先找等待与数据搬运，再看 GPU 算子优化。','https://ultrafast-embodied.github.io/'],
['ada_git','GitHub','UltraFast Embodied · 中文说明','公开实现 · 5822293','从两条路线的硬件需求和性能报告开始。区分离线复算、GPU 复测与真实机器人。','https://github.com/ultrafast-embodied/ultrafast-embodied/blob/582229304b28c576f6187780c3dbcff95a3f6b34/README.zh-CN.md'],
['ada_time','GitHub','GR00T · RTX 5090 计时原表','summary.json · 5822293','定位 latency.results，比较同一硬件上不同基线的 CPU 到 CPU 与纯模型用时。','https://github.com/ultrafast-embodied/ultrafast-embodied/blob/582229304b28c576f6187780c3dbcff95a3f6b34/VLA/GR00T-N1.7/docs/results/5090/summary.json'],
['ada_success','GitHub','GR00T · 500 局闭环结果','libero10.json · 5822293','核查 5090_best 的成功局数、单局步数上限和每个任务的初始状态。','https://github.com/ultrafast-embodied/ultrafast-embodied/blob/582229304b28c576f6187780c3dbcff95a3f6b34/VLA/GR00T-N1.7/docs/results/5090/libero10.json'],
['ada_vla','GitHub','GR00T · 两张显卡的测试设置','VLA 测试说明 · 5822293','核对 4090 和 5090 的精度、取样、基线与成功判定。','https://github.com/ultrafast-embodied/ultrafast-embodied/blob/582229304b28c576f6187780c3dbcff95a3f6b34/VLA/GR00T-N1.7/docs/overview.zh-CN.md'],
['ada_ruatime','GitHub','Lento · 动作间隔如何计时','RUA 测试说明 · 5822293','对照异步 Observer 的完整评测和 step-v1 的短回放。先看采样方式再读加速比。','https://github.com/ultrafast-embodied/ultrafast-embodied/blob/582229304b28c576f6187780c3dbcff95a3f6b34/RUA/Lento-1.0/benchmarks/README.md'],
['ada_gaps','GitHub','Lento · 各任务间隔数与平均耗时','action_gaps.csv · 5822293','按 intervals 加权复算两组等待时间。不要把 all 两行再加一次。','https://github.com/ultrafast-embodied/ultrafast-embodied/blob/582229304b28c576f6187780c3dbcff95a3f6b34/RUA/Lento-1.0/benchmarks/results/a800/action_gaps.csv'],
['ada_lento','论文','Lento 1.0 · 机器人动作与反馈接口','arXiv · 2612.18627','梳理规划器、观察器与机器人之间的接口。想想少一个反馈信号会怎样。','https://arxiv.org/abs/2612.18627'],
['ada_press','技术博客','GPT-Ada 会改变 VLA 路线吗？','第一财经 · 行业采访','对照受访者对通用模型、动作策略与交付成本的不同判断，回原始图表核实。','https://m.yicai.com/news/103502265.html'],
['ada_review','技术博客','GPT-Ada 机器人演示解读','Humanoids Daily · 行业报道','复核视频时长、实验室设置和合作范围。报道整理了公开材料，未独立复现。','https://www.humanoidsdaily.com/news/openai-voyager-gpt-ada-robotics'],
['ada_rua','GitHub','Open-RUA · uni-robot-agent','机器人 Agent 框架','对照 Direct 和 Hybrid 两种接口。用 Clean 模式读懂观察、执行和终止。公开项目可供学习，具体评测版本要另行核实。','https://github.com/Open-RUA/uni-robot-agent'],
['ada_cap','论文','Code as Policies · 用程序表达策略','arXiv · 2209.07753','把语言指令写成带感知调用的程序，比较一次性脚本与执行中反复读取状态的区别。','https://arxiv.org/abs/2209.07753'],
['ada_behavior','平台文档','BEHAVIOR 2026 · 评测规则','Stanford · 仿真基准','读测试初态、时间限制与结果上报要求。比较 GPT-Ada 等系统前，先核对评测协议。','https://behavior.stanford.edu/challenge/evaluation.html'],
['z4','知乎','怎么看待最近大火的JEPA？','Isaac雅各 · 2026.12.21','读作者对多尺度表征的解释。把物理学类比、论文结果和文中转述的抓取成绩分开。','https://zhuanlan.zhihu.com/p/2118347235213709975'],
['ijepa','论文','I-JEPA · 从图像上下文预测特征','arXiv · 2301.08243','对照图 2，辨认上下文编码器、目标编码器和预测器。注意预测目标是图像区域的表征。','https://arxiv.org/abs/2301.08243'],
['jepagit','GitHub','V-JEPA 2 源码与权重','Meta · FAIR','查 V-JEPA 2-AC 规划示例，标出动作、初始图像和目标图像分别从哪里输入。','https://github.com/facebookresearch/vjepa2'],
['z1','知乎','SkyDive 对具身智能的影响','小七爱coding · 含评论','先看摄像头与步进按钮的分工，再找「事无巨细」提出的 200 ms 假设。','https://www.zhihu.com/question/2116251963234973661/answer/2117297701494712129'],
['z2','知乎','世界模型会是机器人下一个奇点吗？','CodePoet · 含评论','对照作者的状态预测观点与 AIR、phozon、yzhao334 的不同意见，分开讨论控制、表征与数据量。','https://www.zhihu.com/question/1969460053296801225/answer/2103599134787762045'],
['z3','知乎','具身智能，学术界的 10 年','Heskey0 · 含评论','跳读第 4 章的仿真器、传感器与关节，再读第 6 章机器人世界模型。评论里有 MoSim 补充。','https://zhuanlan.zhihu.com/p/1925196445184656677'],
['xp','招聘','小鹏 · 具身智能算法工程师 / 研究员','深圳、上海 · 智能体','从后训练、工具调用与交互式评测找迁移点，逐项核对任职条件。','https://xiaopeng.jobs.feishu.cn/index/position/7665387666716723475/detail'],
['agi','招聘','智元 · 具身智能 AI Infra 工程师','深圳 · 智能体系统','查状态管理、记忆、仿真和真机验证分别归谁负责，辨认交付门槛。','https://agirobot.jobs.feishu.cn/socialrecruitment/position/7719433357314820406/detail'],
['x2','招聘','自变量 · 算法评测框架','深圳 · 社招 / 测试开发','读场景分层、闭环纠偏与回归指标。岗位对相关评测年限有单独要求。','https://x2-robot.jobs.feishu.cn/index/position/7685708218702432548/detail'],
['sky','技术博客','Meet Skydive','OpenAI · 2026','对照原始发布页，区分桌面交互能力和第三方机器人实验。','https://openai.com/index/meet-skydive/'],
['er','技术博客','Gemini Robotics-ER 1.6','Google DeepMind · 2026','重点读 Success detection 和图 1 注释。比较不同视角的结果前，先核对测试样本。','https://deepmind.google/blog/gemini-robotics-er-1-6/'],
['pi','技术博客','π₀.₅ · 开放环境下的泛化','Physical Intelligence · 2025','看异构数据如何进入共训练，记录哪部分监督来自机器人动作。','https://www.pi.website/blog/pi05'],
['smol','技术博客','SmolVLA 架构与训练','Hugging Face · 2025','从视觉语言骨干跟到动作专家，再看异步推理如何处理等待。','https://huggingface.co/blog/smolvla'],
['lerobot','GitHub','LeRobot','Hugging Face · Python','主线工具箱。按任务找环境、策略、数据集和评测脚本，留意版本变化。','https://github.com/huggingface/lerobot'],
['lib','GitHub','LIBERO','Lifelong Robot Learning','查看 benchmark 目录中的任务文本和初态，了解 spatial、object、goal、long 四个套件差异。','https://github.com/Lifelong-Robot-Learning/LIBERO'],
['libplus','GitHub','LIBERO-Plus','鲁棒性基准','读相机、光照、机器人初态的扰动设置，单独建立回归集。','https://github.com/sylvestf/LIBERO-plus'],
['openpi','GitHub','openpi','Physical Intelligence','读 examples 和策略服务接口，重点对照输入字典、归一化与 action chunk。','https://github.com/Physical-Intelligence/openpi'],
['openvla','GitHub','OpenVLA','Stanford 等 · 模型代码','从预测动作的接口向内读反归一化和数据集选择，留意动作空间的约定。','https://github.com/openvla/openvla'],
['issue','GitHub','SmolVLA 重规划实验 #4614','LeRobot · Issue 与后续讨论','对照作者的配对结果与跟帖撤回的通用告警建议。确认实际使用配置，别照搬旧默认值。','https://github.com/huggingface/lerobot/issues/4614'],
['eval','GitHub','lerobot_eval.py · 评测源码','LeRobot · v0.7.1','搜索 eval_info.json、successes 和 seed，核对视频落盘位置与分母。','https://github.com/huggingface/lerobot/blob/v0.7.1/src/lerobot/scripts/lerobot_eval.py'],
['policy','GitHub','SmolVLA · 动作队列实现','LeRobot · v0.7.1','定位 select_action，跟踪动作队列何时耗尽，何时调用策略。','https://github.com/huggingface/lerobot/blob/v0.7.1/src/lerobot/policies/smolvla/modeling_smolvla.py#L245-L260'],
['ms','平台文档','MuJoCo · Python 接口','官方文档 · 3.3.7','从 MjModel、MjData、mj_step 开始，区分模型参数和本次仿真状态。','https://mujoco.readthedocs.io/en/3.3.7/python.html'],
['mj','平台文档','MuJoCo · 建模与接触','官方文档 · 3.3.7','查 mocap body、关节阻尼和接触求解参数，解释推杆与滑块之间的误差。','https://mujoco.readthedocs.io/en/3.3.7/modeling.html'],
['ollama','平台文档','Ollama 本地模型接口','OpenAI 兼容协议','确认本地 chat/completions 格式。配套脚本只向本机发送仿真状态。','https://docs.ollama.com/api/openai-compatibility'],
['push','平台文档','PushT · 扩散策略权重','Hugging Face · 模型卡','对比最大重合率均值与二值成功率。下载前先看文件大小。','https://huggingface.co/lerobot/diffusion_pusht'],
['hf','平台文档','LIBERO 评测指南','Hugging Face · LeRobot','看安装、任务套件、观测映射和命令行示例。在线文档可能领先固定版。','https://huggingface.co/docs/lerobot/en/libero'],
['cfg','平台文档','SmolVLA · LIBERO 权重配置','Hugging Face · config.json','直接核对 camera1、camera2、state、action、chunk_size 和 n_action_steps。','https://huggingface.co/lerobot/smolvla_libero/blob/main/config.json'],
['data','平台文档','LeRobotDataset v3.0','Hugging Face · 数据格式','读 meta、Parquet、视频和 episode 索引，排查动作与图像错位。','https://huggingface.co/docs/lerobot/en/lerobot-dataset-v3'],
['real','平台文档','真机模仿学习指南','Hugging Face · LeRobot','读校准、遥操作和记录数据章节。实机支线需设备和有经验的指导人员。','https://huggingface.co/docs/lerobot/en/il_robots'],
['ft','平台文档','SmolVLA 微调指南','Hugging Face · LeRobot','对照数据集、预训练权重和训练配置，先在小样本上核查输入输出。','https://huggingface.co/docs/lerobot/en/smolvla'],
['cn','飞书','LeRobot + SO-ARM101 中文教程','同济子豪兄 · 飞书知识库','按需查装配、标定、数据录制和推理。链接由 LeRobot 仓库与作者视频提供，可能需要登录。','https://zihao-ai.feishu.cn/wiki/space/7589642043471924447'],
['tv','视频','SO-ARM101 中文实操视频','同济子豪兄 · B 站','飞书无法访问时可看作者的演示，观察遥操作数据怎样产生。','https://www.bilibili.com/video/BV1sjLx6HE5D/'],
['survey','论文','从物理模拟器到世界模型','arXiv · 2507.00917','对应知乎第三篇的综述。按 simulator 与 world model 的作用查文献。','https://arxiv.org/abs/2507.00917'],
['mosim','论文','Neural Motion Simulator','arXiv · 2504.07095','评论区补充。看 MoSim 的预测对象、动作条件和运动任务边界。','https://arxiv.org/abs/2504.07095'],
['say','论文','SayCan · 技能可行性','arXiv · 2204.01691','读语言分数与技能可行性的组合，写一个语义正确但无法执行的例子。','https://arxiv.org/abs/2204.01691'],
['inner','论文','Inner Monologue','arXiv · 2207.05608','看成功信号和场景描述怎样反馈给语言规划器。对照自己的状态更新。','https://arxiv.org/abs/2207.05608'],
['vla','论文','OpenVLA · 开放视觉语言动作模型','arXiv · 2406.09246','看动作离散化与反归一化，把词表输出还原为机器人动作。','https://arxiv.org/abs/2406.09246'],
['sp','论文','SmolVLA · 小型视觉语言动作模型','arXiv · 2506.01844','先读架构图，再查表 13 的执行前缀实验，回看实际权重。','https://arxiv.org/abs/2506.01844'],
['rtc','论文','Real-Time Chunking','arXiv · 2506.07339','理解重叠执行、延迟与下一动作块如何衔接，区分同步与异步。','https://arxiv.org/abs/2506.07339'],
['robust','论文','LIBERO-Plus · 鲁棒性分析','arXiv · 2510.13626','读视角、初态等扰动实验。注意评测协议和原始 LIBERO 的差异。','https://arxiv.org/abs/2510.13626'],
['jepa','论文','V-JEPA 2 · 潜空间规划','arXiv · 2506.09985','查 V-JEPA 2-AC 的动作条件与规划评测，别混淆视频预训练和机器人后训练。','https://arxiv.org/abs/2506.09985'],
['visual','论文','Visual Foresight · 视觉预测控制','arXiv · 1812.00568','找视频预测用于真实操纵规划的反例，区分目标图像与动作选择。','https://arxiv.org/abs/1812.00568'],
['rl','论文','π*₀.₆ · 从执行经验学习','arXiv · 2511.14759','读 RECAP 的示教、自主轨迹、人工纠正和吞吐指标，限定结论的任务范围。','https://arxiv.org/abs/2511.14759']
].map(([id,type,title,org,hint,url])=>({id,type,title,org,hint,url}))
const src=Object.fromEntries(sources.map(s=>[s.id,s]))
const snippets={
rail:`# 解压实验包后，在含 rail.py 的目录执行（macOS / Linux）
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python rail.py --out mine.json
python rail.py --case shift --shift -200 --out counterexample.json`,
llm:`# 启动本机 Ollama 服务后，在已激活的虚拟环境执行
ollama pull qwen2.5:7b
python rail.py --mode llm --case shift --model qwen2.5:7b --out model.json`,
push:`# 独立的 Python 3.12 环境，首次运行须下载权重
python -m pip install 'lerobot[evaluation,diffusion,pusht]==0.7.1'
lerobot-eval --policy.path=lerobot/diffusion_pusht \\
  --env.type=pusht --eval.batch_size=1 --eval.n_episodes=1 \\
  --policy.use_amp=false --policy.device=cpu --seed=1000 \\
  --eval.max_episode_steps=12 --output_dir=outputs/pusht-smoke`,
lib:`# Linux + NVIDIA GPU，独立 Python 3.12 环境，需可用的 CUDA 版 PyTorch
python -m pip install 'lerobot[evaluation,smolvla,libero]==0.7.1'
export MUJOCO_GL=egl
for k in 10 50; do
  lerobot-eval --policy.path=lerobot/smolvla_libero \\
    --policy.device=cuda --policy.n_action_steps="$k" \\
    --env.type=libero --env.task=libero_object \\
    --env.task_ids='[0]' --env.init_states=true \\
    --eval.n_episodes=3 --eval.batch_size=3 --seed=1000 \\
    --rename_map='{"observation.images.image":"observation.images.camera1","observation.images.image2":"observation.images.camera2"}' \\
    --output_dir="outputs/object0-k$k"
done`,
metrics:`import json
from pathlib import Path
for p in sorted(Path("outputs").rglob("eval_info.json")):
    report = json.loads(p.read_text())
    result = report["overall"]
    print(p, result["pc_success"], result["n_episodes"])
    for row in report.get("per_task", []):
        print(row.get("task_id"), row["metrics"].get("successes"))`
}
const stages=[
 ['选准岗位','行业与岗位','选出适合你的具身岗位','对照一份招聘要求，写下两项可复用的经验和一项要补的技能。','岗位对照表','把「熟悉 Agent」写具体。例如，能拦截过期观测，缺少相机标定经验。',['paper','hello','aminer']],
 ['跑通仿真','仿真与控制','看懂机器人为什么推偏了','回放目标移动的那一局，找出两种策略第一次采取不同动作的时刻。','两条推块轨迹','目标在第 2 步变化，到第 6 步固定策略才停下。把这两个时刻分别标出来。',['mujoco','rerun','trace']],
 ['接入大模型','具身 Agent','让模型根据反馈修改计划','提交一次成功和一次失败，解释哪条观测改变了决策，什么时候应该停止。','决策日志','目标后移时，推杆只能向右。模型应说明无法挽回，停止继续推进。',['ollama','trace','hello']],
 ['读懂 VLA','动作模型与数据','跟踪图像如何变成动作','标明相机输入、动作维度和重算时机。用同一初态比较两种执行长度。','动作对照表','预测 50 步、只执行 10 步时，下一轮会读取新观测。无 GPU 可先复核公开数据，注明来源。',['viewer','datasets','libero']],
 ['评测策略','世界模型与评测','判断新策略到底好在哪','按相同初态配对两版结果，标出新增失败，解释一次动作误判。','策略评测报告','两版都成功 2 局，失败的却可能是不同任务。把新增失败的局次单独列出来。',['jepa','paper','trace']],
 ['准备面试','项目与面试','交付一个能复现的项目','让另一位工程师按说明复现一条失败轨迹，用 90 秒讲清原因和下一步。','项目仓库与讲稿','讲清自己实际跑过的实验、读过的公开结果，以及还没在真机上验证的假设。',['trace','zotero','aminer']]
].map(([short,name,desc,pass,output,example,tools],i)=>({short,name,desc,pass,output,example,tools,i}))
