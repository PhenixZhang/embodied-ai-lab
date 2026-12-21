# 具身研习所

[打开学习网站](https://phenixzhang.github.io/embodied-ai-lab/) · [5 小时速览](https://phenixzhang.github.io/embodied-ai-lab/#fast) · [学习工具](https://phenixzhang.github.io/embodied-ai-lab/#tools) · [资料库](https://phenixzhang.github.io/embodied-ai-lab/#library)

给有大模型、多模态或 Agent 经验的工程师准备的中文学习路线。通过 18 节课，练习让模型根据观测做决策，并在物理环境中验证结果。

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
