// 课程引用统一使用资料 ID，确保原文与阅读提示在各页面一致。
const sources = [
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
['行业认知与岗位地图','拆解具身大脑的职责，找到大模型经验最能复用的岗位。','橙',0],
['机器人仿真与动作接口','用 MuJoCo 跑通第一次物理交互，读懂状态、动作与反馈。','蓝',1],
['大模型规划与工具调用','把语言指令变成可执行的技能，让 Agent 识别失败并重规划。','绿',2],
['VLA 模型与数据闭环','跟踪视觉、语言到动作块的路径，复现 SmolVLA 评测。','紫',3],
['世界模型与可靠性评测','对照视频预测和潜空间规划，用扰动实验检查策略边界。','黄',4],
['项目交付与社招面试','整理可复现的实验报告，用失败案例回答工程追问。','红',5]
].map(([name,desc,tone,i])=>({name,desc,tone,i}))

