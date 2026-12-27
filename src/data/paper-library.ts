export type PaperTrackId = 'vla' | 'dex' | 'wbc' | 'world' | 'vision' | 'data_sys'
export type PaperSourceTag = 'spotlight' | 'history' | 'benchmarked'

export interface PaperTrack {
  id: PaperTrackId
  name: string
  nameEn: string
  short: string
  shortEn: string
  badgeClass: string
  borderClass: string
  desc: string
  descEn: string
}

export interface PaperLinks {
  arxiv?: string
  code?: string
  project?: string
  video?: string
  noteZh?: string
  noteEn?: string
  bench?: string
}

export interface PaperDemo {
  title: string
  titleEn: string
  metric?: string
  metricEn?: string
  caption: string
  captionEn: string
  kind: 'gif' | 'video' | 'youtube'
  poster?: string
  src: string
  sourceUrl?: string
  sourceLabel?: string
  sourceLabelEn?: string
}

export interface PaperEntry {
  id: string
  short: string
  shortEn?: string
  track: PaperTrackId
  subtrack?: 'ora-like'
  sources: PaperSourceTag[]
  date: string
  sortDate: string
  venue: string
  venueEn?: string
  titleEn: string
  titleZh: string
  oneLiner: string
  oneLinerEn: string
  problem: string
  problemEn: string
  mechanisms: string[]
  mechanismsEn: string[]
  takeaway: string
  takeawayEn: string
  keywords: string[]
  historyNote: string
  historyNoteEn: string
  links: PaperLinks
  citation: string
  bibtex?: string
  demos?: PaperDemo[]
}

export const PAPER_TRACKS: PaperTrack[] = [
  {
    id: 'vla',
    name: 'VLA 决策与统一动作',
    nameEn: 'VLA & Unified Action',
    short: 'VLA / 统一动作',
    shortEn: 'VLA / Action',
    badgeClass: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300',
    borderClass: 'border-t-sky-500/70',
    desc: '从 OpenVLA、π₀.₅ 和 Ora 到 GPT-Ada 与 Skydive。可单独筛选由 VLM 直接生成动作的 Ora-like 模型。',
    descEn: 'From OpenVLA, π₀.₅ and Ora to GPT-Ada and Skydive. Filter for Ora-like models that generate actions directly with a VLM.'
  },
  {
    id: 'dex',
    name: '灵巧手与视触觉控制',
    nameEn: 'Dexterous Hands & Touch',
    short: '灵巧手 / 触觉',
    shortEn: 'Dexterous / Touch',
    badgeClass: 'border-orange-500/30 bg-orange-500/10 text-orange-700 dark:text-orange-300',
    borderClass: 'border-t-orange-500/70',
    desc: '直击 2-DoF 夹爪之后的硬骨头：跨构型灵巧手隐空间（XL-VLA）、人机带力迁移（FACT）与异构触觉 JEPA（LingBot-Touch）。',
    descEn:
      'Tackling high-DoF dexterity: cross-hand latent action space (XL-VLA), force-aware human-to-robot transfer (FACT), and heterogeneous tactile JEPA (LingBot-Touch).'
  },
  {
    id: 'wbc',
    name: 'S0 全身控制与动力学',
    nameEn: 'S0 Whole-Body & Dynamics',
    short: 'S0 / 全身运控',
    shortEn: 'S0 / WBC',
    badgeClass: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    borderClass: 'border-t-emerald-500/70',
    desc: '人形机器人脊髓层（System 0）：SuperMimic、MimicNow（15 分钟零失败全覆盖）、Super Visual Mimic（7 小时视觉跑酷）、∇Mimic、SONIC、FlashSAC 与高频安全逆解（PolicyIK / OSCBF）。',
    descEn:
      'Humanoid spinal-cord priors (System 0): SuperMimic, MimicNow (15-min full coverage), Super Visual Mimic (perceptive parkour), ∇Mimic, SONIC, FlashSAC, plus PolicyIK and OSCBF.'
  },
  {
    id: 'world',
    name: '世界模型（Dreamer / JEPA）',
    nameEn: 'World Models (Dreamer / JEPA)',
    short: '世界模型',
    shortEn: 'World Models',
    badgeClass: 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300',
    borderClass: 'border-t-violet-500/70',
    desc: '隐空间想象（Dreamer v1→4）、联合嵌入预测（I/V/VL-JEPA）、反事实因果建模与可微仿真先驱（PILCO / SHAC）。',
    descEn:
      'Latent imagination (Dreamer v1→4), Joint-Embedding Predictive Architectures (I/V/VL-JEPA), counterfactual world models, and PILCO/SHAC.'
  },
  {
    id: 'vision',
    name: '三维空间几何感知',
    nameEn: '3D Geometric Perception',
    short: '3D 几何感知',
    shortEn: '3D Vision',
    badgeClass: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
    borderClass: 'border-t-amber-500/70',
    desc: 'L1 感知基石：VGGT（含 VGGT-SLAM 2.0 / eVGGT）、Fast-FoundationStereo 与 Depth Anything 3。',
    descEn:
      'L1 spatial foundations: VGGT (with VGGT-SLAM 2.0 / eVGGT), Fast-FoundationStereo, and Depth Anything 3.'
  },
  {
    id: 'data_sys',
    name: '数据策展与系统评测',
    nameEn: 'Data Curation & Benchmarks',
    short: '数据 / 系统基准',
    shortEn: 'Data & Systems',
    badgeClass: 'border-slate-500/30 bg-slate-500/10 text-slate-700 dark:text-slate-300',
    borderClass: 'border-t-slate-500/70',
    desc: '从“盲目堆量”转向“数据洁癖”（Agentic Data Curation / SIEVE）以及具身芯片、尾延迟与系统评测基石。',
    descEn:
      'Data-centric robotics (Agentic Data Curation, SIEVE), reasoning-action diagnostics (Mind2Act World), and embodied chip/latency benchmarks.'
  }
]

export const PAPER_ENTRIES: PaperEntry[] = [
  /* 按时间倒序排列（最新在前） · 当前重点仅保留 Ora 与 SuperMimic */
  {
    id: 'mimicnow',
    short: 'MimicNow',
    shortEn: 'MimicNow',
    track: 'wbc',
    sources: ['history'],
    date: '2026-12-23',
    sortDate: '2026-12-23',
    venue: 'UC Berkeley + UChicago · arXiv:2612.39768 (开源)',
    venueEn: 'UC Berkeley + UChicago · arXiv:2612.39768 (Open-Source)',
    titleEn: 'MimicNow: Full-Coverage, Large-Scale Motion Tracking in Minutes via World-Model Curricula',
    titleZh: '世界模型课程考官 + 碰撞前可靠域屏障：单张 RTX 5090 仅 15 分钟零失误追踪 12.9 万动作',
    oneLiner:
      '把 SuperMimic 的同一可微世界模型升级为“训练器 + 全库考官 + 安全屏障”：在单张消费级 RTX 5090 上仅 15 分钟（0.25 GPUh，比 SuperMimic 再省 78.4×）实现 129,514 条 BONES-SEED 动作 0 失败全覆盖并零样本上真机宇树 G1。',
    oneLinerEn:
      'Turns the learned world model into a fast full-library examiner plus a pre-contact reliable-region barrier—achieving 0/129,514 failures on BONES-SEED in 15 min on one RTX 5090 (78.4× fewer GPU-hours than SuperMimic) with zero-shot Unitree G1 transfer.',
    problem:
      'SuperMimic 虽把训练压缩到数小时，但要把 129,514 条含自碰撞动作的最后长尾失败清零仍需 2×H100 跑 9.8 小时（19.6 GPUh）；且失败动作随随机种子漂移、物理引擎反复全库体检太慢，学习型世界模型在肢体自碰撞附近误差暴涨 2.35× 会把梯度带偏。',
    problemEn:
      'Reaching 0 failures across 129,514 self-collision-enabled motions still costs SuperMimic 19.6 GPU-hours: failing clips shift across random seeds, full-library physics evaluation is too slow, and world-model error spikes 2.35× once limbs touch.',
    mechanisms: [
      '<strong>世界模型课程考官（World-Model-Guided Curriculum）</strong>：不调用慢速物理仿真器，直接在世界模型想象空间里筛查全库 129,514 条动作——比物理仿真快 <strong>10× 以上</strong>，首轮即可捕获 <strong>97%</strong> 的真实失败；配合 <strong>Thompson 采样</strong>、跨轮状态重置与左右镜像等变性定向专练顽固动作。',
      '<strong>碰撞前可靠域屏障（Reliable-Region Barrier）</strong>：基于机器人自身碰撞几何在全身体段对之间施加间隙势垒（全身 1 cm 裕度、双腿之间 5 cm 裕度），在物理接触与穿模发生<strong>之前</strong>把 BPTT 更新拉回世界模型高置信域，单此项即将平均失败片段从 <strong>17.2 条降至 0 条</strong>。',
      '<strong>15 分钟端到端极限复现</strong>：单张 RTX 5090 从进程启动到最终权重（含内核编译）总计 900 秒，10 组随机种子全部实现 <strong>0 / 129,514 失败</strong>（归一化回报 <code>0.9535 ± 0.0009</code>）。'
    ],
    mechanismsEn: [
      '<strong>World-Model-Guided Curriculum</strong>: Screens all 129,514 motions directly inside imagination (>10× faster than physics, catching 97% of true failures on pass 1) and pairs Thompson sampling, carried-state resets, and reflection equivariance.',
      '<strong>Reliable-Region Barrier</strong>: Uses robot collision geometry (1 cm whole-body margin, 5 cm leg margin) to keep imagined BPTT updates away from near-contact zones where world-model error spikes 2.35×, cutting failures from 17.2 → 0 per run.',
      '<strong>15-Minute Consumer-GPU Reproducibility</strong>: 900 s wall-clock on one RTX 5090 (compilation included) achieves <strong>0 / 129,514 failures</strong> across all 10 seeds (normalized return <code>0.9535 ± 0.0009</code>).'
    ],
    takeaway:
      'SuperMimic 在“极致训练效率 + 100% 零失误全覆盖”方向上的直接继任里程碑：证明了同一个可微世界模型不仅能训策略，还能自我体检做课程调度并划定梯度可靠边界，把百卡集群级人形 S0 门槛彻底打到单张消费级显卡 15 分钟。',
    takeawayEn:
      'Direct successor to SuperMimic for full-coverage scaling: proves one differentiable world model can simultaneously train the policy, audit 129k motions for failures, and enforce safe gradient boundaries in 15 minutes on a consumer GPU.',
    keywords: ['SuperMimic 演进', '世界模型课程', '可靠域屏障', 'RTX 5090 15分钟', '0/129514 失败', '宇树 G1'],
    historyNote: '2026-12-25 专题精读 · SuperMimic 同源效率突破线（单卡 15 分钟全覆盖）',
    historyNoteEn: 'Added 2026-12-25 · Direct SuperMimic successor achieving 15-min full-coverage tracking',
    links: {
      arxiv: 'https://arxiv.org/abs/2612.39768',
      code: 'https://github.com/wangyenjen/MimicNow',
      project: 'https://mimicnow.github.io/'
    },
    citation:
      'Wang, Deng, Jiang, Sastry, Qi, Abbeel. MimicNow: Full-Coverage, Large-Scale Motion Tracking in Minutes via World-Model Curricula. arXiv:2612.39768, Dec 2026.',
    bibtex: `@misc{wang2026mimicnow,
  title={MimicNow: Full-Coverage, Large-Scale Motion Tracking in Minutes via World-Model Curricula},
  author={Yen-Jen Wang and Shuying Deng and Haozhe Jiang and S. Shankar Sastry and Haozhi Qi and Pieter Abbeel},
  year={2026},
  month=dec,
  eprint={2612.39768},
  archivePrefix={arXiv},
  url={https://arxiv.org/abs/2612.39768}
}`,
    demos: [
      {
        title: '宇树 G1 真机一镜到底连续串联多动作',
        titleEn: 'Unitree G1 Uncut Real-Time Multi-Motion Chaining',
        metric: '1× 原速实拍 · 单策略零样本部署',
        metricEn: '1× real time · Single-policy zero-shot G1',
        caption: '单张 RTX 5090 训练 15 分钟得到的唯一策略，在宇树 G1 真机上一镜到底连续衔接扭胯、侧跳、舞蹈、原地慢跑、起身与奔跑空翻。',
        captionEn: 'One policy trained in 15 minutes on a single RTX 5090 smoothly chains hip twists, side hops, dance, jogging, standing up, and running flips on a physical Unitree G1.',
        kind: 'video',
        poster: '/media/papers/mimicnow-real.jpg',
        src: 'https://mimicnow.github.io/media/real_onetake.mp4',
        sourceUrl: 'https://mimicnow.github.io/#reality',
        sourceLabel: 'MimicNow 官方项目页',
        sourceLabelEn: 'MimicNow Official Page'
      },
      {
        title: '129,514 条动作全覆盖与 MuJoCo 高动态展示',
        titleEn: '129,514-Motion Full Coverage & Agile MuJoCo Showcase',
        metric: '0 / 129,514 失败 · 比 SuperMimic 再省 78.4×',
        metricEn: '0 / 129,514 failures · 78.4× less compute than SuperMimic',
        caption: '展示单一策略覆盖整个 BONES-SEED 动作库（含 360° 翻转、高难度旋转与跳跃），项目页另提供浏览器端 MuJoCo 实时交互试玩。',
        captionEn: 'Full-library tracking showcase covering 360° flips, agile spins, and jumps; the project page also runs the 15-minute policy live in browser MuJoCo.',
        kind: 'video',
        poster: '/media/papers/mimicnow-hero.jpg',
        src: 'https://mimicnow.github.io/media/hero.mp4',
        sourceUrl: 'https://mimicnow.github.io/#demo',
        sourceLabel: '在线试玩 Live Demo',
        sourceLabelEn: 'Try Live Browser Demo'
      }
    ]
  },
  {
    id: 'gpt-ada',
    short: 'GPT-Ada (Voyager)',
    shortEn: 'GPT-Ada (Voyager)',
    track: 'vla',
    sources: ['history', 'benchmarked'],
    date: '2026-12-21',
    sortDate: '2026-12-21',
    venue: 'OpenAI · Voyager 计划前沿物理与科学基模',
    venueEn: 'OpenAI · Voyager Frontier Physical AI & Science Model',
    titleEn: 'GPT-Ada (OpenAI Voyager): Frontier Generalist Reasoning & Closed-Loop Physical Robotics',
    titleZh: '前沿通用推理与物理操控基模：多模态思维链 + 仿真-真机试错闭环直破传统 VLA 天花板',
    oneLiner:
      'OpenAI 通过 Voyager 邀请制发布的前沿通用旗舰模型，将机器人操控内化为原生多模态推理与仿真试错闭环：BEHAVIOR-1K 达 60.8%、RoboColiseum II 零练习登顶，20 分钟借人类文本反馈与仿真演练零失误弹完 59 音符钢琴片段。',
    oneLinerEn:
      'OpenAI frontier model unveiled via Voyager that integrates physical robotics into native multimodal reasoning and sim-to-real trial loops: 60.8% on BEHAVIOR-1K, #1 on RoboColiseum II (58.4), and 59/59 piano notes mastered in under 20 min.',
    problem:
      '第一代外挂式 VLA 高度依赖窄域人类遥操作数据与固定本体微调，面对从未见过的物体几何偏差、跨本体长程家务以及需要实时听取人类反馈修正的精细操作时泛化断崖下跌。',
    problemEn:
      'First-generation bolted-on VLAs rely heavily on narrow teleoperation datasets and break down on unseen object geometry, cross-embodiment long-horizon chores, or live human-feedback refinement.',
    mechanisms: [
      '<strong>原生多模态深度推理 + 仿真试错闭环</strong>：突破纯模仿学习（Imitation Learning）单向回放范式，接收人类自然语言纠错后，先在 3D 物理仿真器中反复演练、验证新动作策略，再回到真机完成零失误执行。',
      '<strong>主动视角感知与未见物体泛化</strong>：在 3D 打印倾斜花瓶实测中，双臂发现花瓶歪斜后无需人工脚本，自主抬起另一条带腕部相机的手臂从侧面检验倾角，随即扶正并稳妥放下。',
      '<strong>跨域通才的具身溢出效应</strong>：同套重推理与长程 RL 底座既在 <code>BEHAVIOR-1K</code> 100 项家务拿到 <strong>60.8%</strong>（大幅超越 GPT-6.3 Astra 的 40.4%），在 <code>RoboColiseum II</code> 开放赛道获 <strong>58.4 分</strong>登顶，又同步完成从零设计可启动 Linux 的 64 位 RISC-V 芯片与理论物理预印本。'
    ],
    mechanismsEn: [
      '<strong>Native Multimodal Reasoning + Sim-to-Real Feedback Loop</strong>: Moves beyond pure imitation learning—given text coaching from a researcher, it iterates hand trajectories inside a 3D physics simulator before returning to hardware.',
      '<strong>Active Viewpoint Inspection on Unseen Objects</strong>: When retrieving a tilted 3D-printed vase, it autonomously raises its free wrist camera for a side-angle check before straightening and placing it.',
      '<strong>Generalist Frontier Scaling</strong>: Reaches <strong>60.8%</strong> on BEHAVIOR-1K (vs 40.4% for GPT-6.3 Astra) and <strong>58.4 pts</strong> (#1 Open Track) on RoboColiseum II alongside silicon design and physics breakthroughs.'
    ],
    takeaway:
      '花瓶歪了，空着的手先去找一个看得清的角度。要判断侧视画面帮了多少，还得看同样抬手、却遮掉侧视画面时的表现。官方片段剪自四段共约 73 分钟的录像，其中包括连接中断。',
    takeawayEn:
      'How much did the side view help? I would repeat the wrist motion with that view masked. The clip spans four sessions totalling about 73 minutes, including connectivity interruptions.',
    keywords: ['OpenAI Voyager', 'BEHAVIOR-1K 60.8%', 'RoboColiseum II #1', '仿真-真机闭环', '钢琴/花瓶真机演示', '边云分层'],
    historyNote: '再看花瓶演示时，留意空着的那只手和腕部相机。',
    historyNoteEn: 'Watch the free hand and its wrist camera in the vase demo.',
    links: {
      project: 'https://openai.com/index/voyager/#robotics',
      video: 'https://www.youtube.com/watch?v=k6k-l4MAPCg',
      noteZh: '/blog/skydive-ada-ora',
      noteEn: '/en/blog/skydive-ada-ora'
    },
    citation:
      'OpenAI. Introducing OpenAI Voyager and GPT-Ada (Robotics & Physical AI Demonstrations). Dec 21, 2026. https://openai.com/index/voyager/#robotics',
    bibtex: `@misc{openai2026gptada,
  author = {{OpenAI}},
  title = {Introducing OpenAI Voyager and GPT-Ada},
  year = {2026},
  month = dec,
  howpublished = {\\url{https://openai.com/index/voyager/#robotics}}
}`,
    demos: [
      {
        title: '钢琴实机反馈学习（糖梅仙子舞曲）',
        titleEn: 'Piano Learning from Human Feedback (Sugar Plum Fairy)',
        metric: '漏 12/59 音 → 59/59 零失误（<20 分钟）',
        metricEn: '12/59 missed → 59/59 zero errors (<20 min)',
        caption: '研究员用文字指出低音偏弱与漏键后，GPT-Ada 在 3D 物理仿真中反复试错调指法，20 分钟内回到实体键盘零误差弹完全段 59 个音符。',
        captionEn: 'After text feedback from a researcher, GPT-Ada practices adjustments in 3D physics simulation and returns to hit all 59 keys cleanly in under 20 minutes.',
        kind: 'gif',
        poster: '/media/papers/gpt-ada-piano.jpg',
        src: '/media/papers/gpt-ada-piano.gif',
        sourceUrl: 'https://openai.com/index/voyager/#robotics',
        sourceLabel: 'OpenAI Voyager 官方页',
        sourceLabelEn: 'OpenAI Voyager Official'
      },
      {
        title: '3D 打印倾斜花瓶自主侧视纠偏',
        titleEn: 'Autonomous Side-View Inspection & Vase Straightening',
        metric: '未见物体泛化 · 自主双臂协同',
        metricEn: 'Unseen object · Autonomous dual-arm inspection',
        caption: '机械臂从 3D 打印机取出花瓶时发现倾斜，自主抬起另一条带腕部相机的机械臂侧拍确认倾角，随即微调抓握扶正摆放（73 分钟探索剪辑为 58 秒）。',
        captionEn: 'Spotting a tilt inside the 3D printer, the robot raises its free wrist camera for a side view, straightens the vase, and sets it down.',
        kind: 'gif',
        poster: '/media/papers/gpt-ada-vase.jpg',
        src: '/media/papers/gpt-ada-vase.gif',
        sourceUrl: 'https://openai.com/index/voyager/#robotics',
        sourceLabel: 'OpenAI Voyager 官方页',
        sourceLabelEn: 'OpenAI Voyager Official'
      },
      {
        title: '50 项家居与工业综合任务实测',
        titleEn: '50 Household & Manufacturing Tasks Benchmark',
        metric: 'BEHAVIOR-1K 60.8% · RoboColiseum II 58.4 (#1)',
        metricEn: 'BEHAVIOR-1K 60.8% · RoboColiseum II 58.4 (#1)',
        caption: '覆盖开挂锁、动态分拣移动积木等 50 项内部基准测试，在仿真与实验室真机均显著超越前代 OpenAI 模型。',
        captionEn: 'Spanning 50 internal tasks from unlocking padlocks to sorting moving blocks across simulation and lab hardware.',
        kind: 'gif',
        poster: '/media/papers/gpt-ada-tasks.jpg',
        src: '/media/papers/gpt-ada-tasks.gif',
        sourceUrl: 'https://openai.com/index/voyager/#robotics',
        sourceLabel: 'OpenAI Voyager 官方页',
        sourceLabelEn: 'OpenAI Voyager Official'
      },
      {
        title: 'OpenAI 官方发布片：Introducing OpenAI Voyager',
        titleEn: 'Official OpenAI Film: Introducing OpenAI Voyager',
        metric: 'YouTube 官方频道 · 按需内嵌播放',
        metricEn: 'Official OpenAI YouTube · Click to play',
        caption: 'OpenAI 官方频道发布的 Voyager 与 GPT-Ada 完整演示片（覆盖机器人操控、RISC-V 芯片设计与前沿物理）。',
        captionEn: 'Full official OpenAI launch showcase for Voyager and GPT-Ada across robotics, silicon design, and physics.',
        kind: 'youtube',
        poster: '/media/papers/gpt-ada-tasks.jpg',
        src: 'k6k-l4MAPCg',
        sourceUrl: 'https://www.youtube.com/watch?v=k6k-l4MAPCg',
        sourceLabel: 'YouTube 原片',
        sourceLabelEn: 'Watch on YouTube'
      }
    ]
  },
  {
    id: 'pi1',
    short: 'π₁ (Pi-One)',
    track: 'vla',
    sources: ['history', 'benchmarked'],
    date: '2026-12',
    sortDate: '2026-12-18',
    venue: 'Physical Intelligence · 官方里程碑发布',
    venueEn: 'Physical Intelligence · Milestone Release',
    titleEn: 'π₁: Action-Native Generalist Foundation Model for Long-Horizon Robotics',
    titleZh: '动作原生多模态预训练、MoT 双频异步闭环与优势条件化流匹配 RL',
    oneLiner:
      '抛弃静态 VLM 套壳，以 Qwen3-8B + 自训视觉编码器原生融合视频与动作，借 MoT 共享 KV Cache、Video VAE 隐式世界模型与 RECAP 价值专家把 50% 物理任务时域推至 ~7 分钟（10×）。',
    oneLinerEn:
      'Replaces static VLM adaptation with Qwen3-8B action-native pretraining, MoT shared-KV async control (1–2s ↔ 50Hz), train-time Video VAE flow matching, and RECAP Value Expert RL (~7 min horizon, 10× gain).',
    problem:
      '静态图文 VLM 预训练缺乏连续几何与接触动力学先验；同步串行架构陷入停顿抽搐；而常规 PPO 策略梯度在流匹配 ODE 上难以计算对数似然且极易显存爆炸。',
    problemEn:
      'Static VLM backbones miss temporal geometry and contact physics, synchronous loops stall execution, and vanilla PPO struggles with intractable ODE log-likelihoods in Flow Matching VLAs.',
    mechanisms: [
      '<strong>动作原生预训练 + MoT 异步闭环</strong>：以纯语言底座 Qwen3-8B 拼接自训视觉编码器从预训练起平权融合视频与动作；8B 理解基座以 1–2s 慢循环维护<strong>显式文本记忆</strong>写入共享 KV Cache，生成专家每 ~250ms 交叉读取输出 50Hz 连续动作块。',
      '<strong>零推理开销隐式世界模型</strong>：训练期用同一条件流匹配目标同时预测动作块与冻结 Video VAE 编码的未来视频潜变量，部署期直接卸载视频分支，免去显式 MPC 百次采样开销。',
      '<strong>价值专家 × RECAP 优势条件化 RL</strong>：独立 Value Expert 在遥操、自主试错与失败恢复数据上算优势 A = Q − V，作为条件信号注入流匹配训练，推理期直接锁定高优势分布。'
    ],
    mechanismsEn: [
      '<strong>Action-Native Pretraining & MoT Async Loop</strong>: Qwen3-8B + custom ViT co-trained over video and actions; 1–2s slow loop maintains explicit text memory in shared KV cache while the fast Generation Expert streams 50Hz chunks every ~250ms.',
      '<strong>Zero-Overhead Implicit World Model</strong>: Co-predicts actions and frozen Video VAE future latents during training via Flow Matching, dropping the video branch at inference.',
      '<strong>Value Expert × RECAP Advantage Conditioning</strong>: Computes A = Q − V across mixed teleop/rollout/recovery trajectories and conditions Flow Matching directly on high advantage at inference.'
    ],
    takeaway:
      '本站已撰有完整交互式深度研读笔记（含 MoT 架构探索器、双频模拟器与 2026 路线图谱）；与 OpenAI Skydive/GPT-Ada 划出 2026 年底具身界最清晰的分水岭。',
    takeawayEn:
      'Featured in our full interactive blog deep dive (with MoT explorer, async simulator, and 2026 route atlas); defines the action-native high-frequency pole against cloud RUA/Skydive agents.',
    keywords: ['Action-Native', 'MoT 共享 KV Cache', '隐式世界模型', 'RECAP RL', '7 分钟时域', '站内深度研读'],
    historyNote: '2026-12-21/24 站内专题深度研读 + 对比 Skydive/GPT-Ada 核心坐标',
    historyNoteEn: 'Full interactive blog deep dive (2026-12-21) + 12-24 Skydive/GPT-Ada comparison',
    links: {
      project: 'https://pi1.pi.website',
      noteZh: '/blog/pi1-embodied-intelligence',
      noteEn: '/en/blog/pi1-embodied-intelligence'
    },
    citation:
      'Physical Intelligence. π₁: Action-Native Generalist Foundation Model for Robotics. Dec 2026. https://pi1.pi.website'
  },
  {
    id: 'super-visual-mimic',
    short: 'Super Visual Mimic',
    shortEn: 'Super Visual Mimic',
    track: 'wbc',
    sources: ['history'],
    date: '2026-12-15',
    sortDate: '2026-12-15',
    venue: 'Yale + MIT SPARK/REALM + UCSD · arXiv:2612.23596 (开源)',
    venueEn: 'Yale + MIT SPARK/REALM + UCSD · arXiv:2612.23596 (Open-Source)',
    titleEn: 'Super Visual Mimic: Learning Perceptive Humanoid Control in Hours',
    titleZh: '地形感知世界模型 + 共享运动解码器单阶段联训：单卡 7 小时学会人形视觉跑酷越障',
    oneLiner:
      '把 SuperMimic 从盲态平地跟踪推进到机载深度视觉感知控制：48 地形探针可微世界模型 + 特权/视觉双路共享运动解码器 + 截断渲染反传，单卡不到 2 小时反超 41 GPUh 的 PHP，7 小时训出单策略通用视觉跑酷并实机部署 MIT 宇树 G1。',
    oneLinerEn:
      'Extends SuperMimic to onboard perceptive parkour in a single stage via a 48-probe terrain-aware differentiable world model, shared motor decoder, and stop-gradient depth rendering—beating 41-GPUh PHP in <2h and mastering generalist visual parkour in 7h on 1 GPU.',
    problem:
      '盲态全身追踪（SuperMimic / MimicNow）看不见前方障碍；而传统通用视觉跑酷人形策略（如 PHP）必须走冗长昂贵的多阶段流程（先训十余个特权专家，再花数十 GPU 小时做 DAgger 视觉蒸馏），且渲染器反向传播拖垮训练速度。',
    problemEn:
      'Blind whole-body trackers cannot see obstacles, while prior generalist perceptive parkour controllers (e.g. PHP) rely on costly multi-stage teacher training and DAgger distillation.',
    mechanisms: [
      '<strong>48 地形探针可微世界模型（Terrain-Aware World Model）</strong>：在世界模型中输入机器人周边 48 个局部地形探针（带符号距离 SDF 与表面法向），精准预测手撑 76 cm 箱体、跨越 40 cm 沟壑与攀爬 1.34 m 高墙时的接触动力学。',
      '<strong>双路并行 + 共享运动解码器 + 隐码对齐（单阶段）</strong>：4,096 并行环境一分为二（2,048 特权追踪器 + 2,048 视觉策略仅看 <code>87×58</code> 深度图，节省一半渲染开销），两边输出 32 维隐码喂给<strong>同一共享运动解码器</strong>；32 步想象推演中以特权隐码为目标单向对齐视觉编码器。',
      '<strong>深度图截断反传（2.2× 提速）+ 纯视觉 50Hz 部署</strong>：梯度在深度图像处截断跳过渲染器反传（1.9h vs 4.2h）；真机部署彻底卸掉参考动作、追踪器与世界模型，仅凭 <code>视觉编码器 + 共享解码器</code> 以 50Hz 自主衔接 16 类越障技能。'
    ],
    mechanismsEn: [
      '<strong>48-Probe Terrain-Aware World Model</strong>: Augments the differentiable dynamics model with 48 local SDF and surface-normal probes to predict handplants, box vaults, and wall contacts accurately.',
      '<strong>Single-Stage Dual Rollouts + Shared Motor Decoder</strong>: Splits 4,096 environments evenly between a privileged tracker and an <code>87×58</code> depth visual policy sharing one motor decoder (cutting rendering cost in half), aligning 32D latent codes during 32-step imagination.',
      '<strong>Stop-Gradient at Depth Image (2.2× Faster)</strong>: Skips differentiable rendering backprop (1.9h vs 4.2h); deploys only visual encoder + shared motor decoder at 50Hz on Unitree G1 with zero reference clips.'
    ],
    takeaway:
      'SuperMimic 迈向“带视觉眼睛的通用 System 0”的关键拼图：无需独立高层动作生成器即可按眼前深度地形与方向指令自主选技能、组合动作，并跨物理引擎零样本迁移至真机宇树 G1。',
    takeawayEn:
      'Bridges SuperMimic into perceptive System 0 control: autonomously selects and composes 16 dynamic obstacle skills from onboard depth without a separate motion generator, transferring zero-shot across simulators and onto physical Unitree G1.',
    keywords: ['SuperMimic 视觉演进', '48 地形探针', '共享运动解码器', '单阶段视觉跑酷', '87×58 深度图 50Hz', '宇树 G1'],
    historyNote: '2026-12-25 专题精读 · SuperMimic 感知越障与跑酷演进线',
    historyNoteEn: 'Added 2026-12-25 · Perceptive parkour & obstacle-control extension of SuperMimic',
    links: {
      arxiv: 'https://arxiv.org/abs/2612.23596',
      code: 'https://github.com/SuperVisualMimic/SuperVisualMimic',
      project: 'https://supervisualmimic.github.io/'
    },
    citation:
      'Liu, You, Yu, Yu, Ji, Zhang, Choi, Shen, Carlone, Fan, Abraham. Super Visual Mimic: Learning Perceptive Humanoid Control in Hours. arXiv:2612.23596, Dec 2026.',
    bibtex: `@misc{liu2026supervisualmimic,
  title={Super Visual Mimic: Learning Perceptive Humanoid Control in Hours},
  author={Yilang Liu and Haoxiang You and Xihang Yu and Eric Yang Yu and Yandong Ji and Songyuan Zhang and Jaeyoun Choi and Zeyu Shen and Luca Carlone and Chuchu Fan and Ian Abraham},
  year={2026},
  month=dec,
  eprint={2612.23596},
  archivePrefix={arXiv},
  url={https://arxiv.org/abs/2612.23596}
}`,
    demos: [
      {
        title: 'MIT 宇树 G1 真机实拍：机载 87×58 深度视觉越箱跑酷',
        titleEn: 'MIT Unitree G1 Hardware: Onboard 87×58 Depth Dash Vault',
        metric: '50Hz 纯机载深度图 · 无参考动作 / 零外部定位',
        metricEn: '50Hz onboard depth · No reference clip or mocap',
        caption: 'MIT SPARK & REALM Lab 真机部署：宇树 G1 仅凭 50Hz 机载 87×58 深度图、方向指令与关节反馈，自主起跑并手撑跃过 76.2 cm 障碍箱。',
        captionEn: 'Real Unitree G1 deployment by MIT SPARK & REALM Labs executing a dynamic dash vault over a 76.2 cm obstacle purely from onboard 87×58 depth and proprioception at 50Hz.',
        kind: 'video',
        poster: '/media/papers/svm-dash.webp',
        src: 'https://supervisualmimic.github.io/media/hardware/dash.mp4',
        sourceUrl: 'https://supervisualmimic.github.io/#hardware',
        sourceLabel: 'SuperVisualMimic 真机演示',
        sourceLabelEn: 'SuperVisualMimic Hardware'
      },
      {
        title: '单卡 7 小时通用视觉跑酷：16 项越障技能与 4,096 并行环境',
        titleEn: '7-Hour Single-GPU Generalist Parkour: 16 Skills & 4,096 Envs',
        metric: '<2h 反超 41h PHP · 1.34m 爬墙 / 跳沟 / 翻滚起身',
        metricEn: '<2h beats 41h PHP · 1.34m wall climb / gaps / roll',
        caption: '单一视觉策略自主衔接连续跳沟、76 cm 越箱、攀爬 1.34 m 高墙与滚翻起身，并在 4,096 并行环境中以单阶段联训收敛。',
        captionEn: 'One visual policy autonomously chains gap jumps, 76 cm vaults, 1.34 m wall climbs, and recovery rolls trained in 4,096 parallel single-GPU environments.',
        kind: 'video',
        poster: '/media/papers/svm-parkour.webp',
        src: 'https://supervisualmimic.github.io/media/opening-loop-small.mp4',
        sourceUrl: 'https://supervisualmimic.github.io/#demo',
        sourceLabel: '在线 MuJoCo 试玩',
        sourceLabelEn: 'Interactive MuJoCo Demo'
      }
    ]
  },
  {
    id: 'skydive',
    short: 'Skydive (OpenAI)',
    shortEn: 'Skydive (OpenAI)',
    track: 'vla',
    sources: ['history', 'benchmarked'],
    date: '2026-12-14',
    sortDate: '2026-12-14',
    venue: 'OpenAI · GPT-6.1 Terra 全双工实时视觉操控代理',
    venueEn: 'OpenAI · GPT-6.1 Terra Full-Duplex Real-Time Computer & Robot-Use Agent',
    titleEn: 'OpenAI Skydive: Continuous Video-Audio Stream Full-Duplex GUI & Robot-Use Control',
    titleZh: '全双工连续视频流实时操控界面：17–26× 提速击穿回合制延迟，横跨桌面 GUI 与真机机器人接管',
    oneLiner:
      '抛弃“截一帧→等思考→点一下”的回合制 Computer-Use 死锁，由 GPT-6.1 Terra 驱动连续视频/音频 Token 流实现 17–26× 提速（约 300 次点击/分）；发布数日即被社区与 NVIDIA SuperSONIC 接入真机控制面板，直接操控宇树 G1、UR5e 与灵巧手。',
    oneLinerEn:
      'Replaces stop-motion screenshot agents with continuous live video/audio token streaming on GPT-6.1 Terra (17–26× faster, ~300 clicks/min), immediately repurposed via web/GUI cockpits to steer Unitree G1 (SuperSONIC), UR5e arms, and dexterous hands.',
    problem:
      '传统 GUI / Robot-Use Agent 采用串行“截图→长思维链→单步点击→再截图”回合制闭环，反应迟钝且无法在执行中途听取人类语音纠偏或实时盯防物理世界突发变化。',
    problemEn:
      'Legacy screenshot-and-wait agents suffer severe turnaround latency and cannot accept continuous voice redirection or react fluidly to real-time visual drift.',
    mechanisms: [
      '<strong>连续视频/音频全双工流（GPT-6.1 Terra）</strong>：以低延迟实时视频流直喂模型并融合连续语音 Token，用户还在说话时即可边听边操作，默认档提速 <strong>17×</strong>、极速档最高 <strong>26×</strong>（最高约 300 次操作/分钟）。',
      '<strong>屏幕准星叠层 + 零改造接管任意机器人面板（GUI-as-Robot-API）</strong>：只要把机器人相机画面与控制按钮/三维视图摆上网页或桌面操控台，Skydive 即可像人类操作员一样直接点选技能、在头显画面落十字准星并随时语音改向。',
      '<strong>迅速引爆具身社区（296+ 实测项目）</strong>：<code>NVIDIA SuperSONIC</code> 直接用 Skydive 接管平板 UI 让宇树 G1 在 7.7 分钟内把陌生房间 6 件玩具/水果/垃圾分类归位；<code>DexSkydive (arXiv:2612.30130)</code> 结合 50Hz 曲线动力学模型让仿真灵巧手转笔从 0/20 升至 <strong>20/20</strong>。'
    ],
    mechanismsEn: [
      '<strong>Continuous Video-Audio Duplex Stream (GPT-6.1 Terra)</strong>: Streams live screen video and audio tokens continuously—acting while you speak at <strong>17×</strong> (default) to <strong>26×</strong> (fastest, ~300 clicks/min) speedup.',
      '<strong>Universal GUI-to-Robot Cockpit Bridge</strong>: Controls any robot exposing camera feeds and browser/desktop controls without custom VLA training, placing spatial crosshairs and switching skills like a human operator.',
      '<strong>Rapid Robotics Ecosystem (296+ Demos)</strong>: Drives NVIDIA SuperSONIC Unitree G1 to sort 6 objects across a room in 7.7 min; DexSkydive (arXiv:2612.30130) pairs Skydive with a 50Hz curve dynamics model for 20/20 pen-spinning.'
    ],
    takeaway:
      '彻底证明了“云端全双工视频流代理 + 端侧 System 1/0 技能底座”的强大化学反应；但受限于 GUI 点击频率与网络抖动，对快速夹爪闭合、柔性微力控与 50Hz 双足平衡仍必须依赖本地小脑兜底。',
    takeawayEn:
      'Validates cloud full-duplex GUI agents paired with local System 1/0 skill controllers, while hardware failure cases (gripper timing, compliant force, 50Hz balance) highlight the boundary where onboard control remains mandatory.',
    keywords: ['GPT-6.1 Terra', '全双工视频流', '17–26× 提速', 'SuperSONIC × G1', 'DexSkydive', 'GUI 控真机'],
    historyNote: '2026-12-24 深度梳理 · 含 NVIDIA SuperSONIC G1、UR5e 真机与 OpenAI 官方演示视频',
    historyNoteEn: 'Curated 2026-12-24 · Includes SuperSONIC G1, real UR5e, and official OpenAI videos',
    links: {
      project: 'https://openai.com/index/meet-skydive/',
      code: 'https://github.com/LambdaHumanoid/Awesome-skydive-robotics',
      video: 'https://www.youtube.com/watch?v=PTuBIC_1tmc',
      noteZh: '/blog/skydive-ada-ora',
      noteEn: '/en/blog/skydive-ada-ora'
    },
    citation:
      'OpenAI. Meet Skydive in ChatGPT (Powered by GPT-6.1 Terra). Dec 14, 2026. https://openai.com/index/meet-skydive/; Robotics Ecosystem: NVIDIA SuperSONIC & Awesome-Skydive-Robotics.',
    bibtex: `@misc{openai2026skydive,
  author = {{OpenAI}},
  title = {Meet Skydive in ChatGPT},
  year = {2026},
  month = dec,
  howpublished = {\\url{https://openai.com/index/meet-skydive/}}
}`,
    demos: [
      {
        title: 'NVIDIA SuperSONIC × Skydive：宇树 G1 房间分类整理',
        titleEn: 'NVIDIA SuperSONIC × Skydive: Unitree G1 Room Sorting',
        metric: '7.7 分钟全自主分类 6 件物品 · 3× 倍速实拍',
        metricEn: '6 objects sorted in 7.7 min · 3× real hardware',
        caption: 'Skydive 使用与人类操作员完全相同的平板 UI：盯住头部相机画面、点选技能并落点标靶，在未告知物品数量下把玩具放上床、水果放圆桌、垃圾投进垃圾桶。',
        captionEn: 'Using the exact same operator GUI, Skydive selects skills and clicks head-camera targets to place toys on the bed, fruit on the table, and trash in the bin across a 7.7-min run.',
        kind: 'video',
        poster: '/media/papers/skydive-supersonic-g1.jpg',
        src: 'https://research.nvidia.com/labs/gear/supersonic/videos/web/gui-sort-e07adeb0bbf0c161.mp4',
        sourceUrl: 'https://nvlabs.github.io/SuperSONIC/#agentic',
        sourceLabel: 'NVIDIA SuperSONIC 官方演示',
        sourceLabelEn: 'NVIDIA SuperSONIC Official'
      },
      {
        title: 'Skydive4Real：双目 UR5e 真机实时控制面板',
        titleEn: 'Skydive4Real: Dual-Camera Real UR5e Control Console',
        metric: 'UR5e 真机 · 前视与腕部相机 · 4 倍速',
        metricEn: 'UR5e hardware · Front and wrist views · 4× playback',
        caption: '人和 Skydive 都能操作同一组按钮。本地程序负责逆运动学和关节控制。作者标明真机片段为四倍速，未说明这一段的每次操作由谁发出。',
        captionEn: 'A person or Skydive can use the same buttons. Local code handles inverse kinematics and joint control. The authors label the footage as 4× speed and leave the operator of each command unspecified.',
        kind: 'gif',
        poster: '/media/papers/skydive-ur5e-real.jpg',
        src: '/media/papers/skydive-ur5e-real.gif',
        sourceUrl: 'https://github.com/FreePolaris/Skydive4Real',
        sourceLabel: 'Skydive4Real GitHub',
        sourceLabelEn: 'Skydive4Real GitHub'
      },
      {
        title: 'Assemble-Agent：Skydive 驱动双臂仿真抓取积木',
        titleEn: 'Assemble-Agent: Skydive Steering Dual-Arm Brick Picking',
        metric: '内嵌原生 MP4 · 连续流式视觉闭环',
        metricEn: 'Native MP4 · Continuous visual feedback loop',
        caption: '演示 Skydive 持续观看仿真机械臂双视角窗口并实时下发末端运动与抓放指令，直观呈现 GUI-to-Robot 控制节奏与误差修正。',
        captionEn: 'Shows Skydive watching live simulation camera views and dispatching continuous arm commands with visual error correction.',
        kind: 'video',
        src: '/media/papers/skydive-arm-demo.mp4',
        sourceUrl: 'https://github.com/LambdaHumanoid/Awesome-skydive-robotics',
        sourceLabel: 'Awesome-Skydive-Robotics',
        sourceLabelEn: 'Awesome-Skydive-Robotics'
      },
      {
        title: 'OpenAI 官方发布片：Meet Skydive in ChatGPT',
        titleEn: 'Official OpenAI Film: Meet Skydive in ChatGPT',
        metric: '17–26× 提速 · OpenAI 官方频道',
        metricEn: '17–26× speedup · Official OpenAI YouTube',
        caption: 'OpenAI 官方演示 Skydive 全双工语音与实时视频流控制体验（点击后按需加载 YouTube 播放器）。',
        captionEn: 'Official OpenAI launch video demonstrating real-time full-duplex voice and screen streaming (loads YouTube lazily on click).',
        kind: 'youtube',
        poster: '/media/papers/skydive-supersonic-g1.jpg',
        src: 'PTuBIC_1tmc',
        sourceUrl: 'https://www.youtube.com/watch?v=PTuBIC_1tmc',
        sourceLabel: 'YouTube 原片',
        sourceLabelEn: 'Watch on YouTube'
      }
    ]
  },
  {
    id: 'ora',
    short: 'Ora (ROMA)',
    track: 'vla',
    subtrack: 'ora-like',
    sources: ['spotlight', 'history'],
    date: '2026-12',
    sortDate: '2026-12-10',
    venue: 'Amazon FAR + UC Berkeley + CMU · Apache 2.0',
    titleEn: 'Ora: Realtime Omni Action Model (ROMA)',
    titleZh: '统一长上下文自回归 VLA：纯离散动作 Token + 30Hz 实时闭环',
    oneLiner:
      '放弃外挂 Diffusion Head，在 Qwen3.5-9B 词表扩充 4,096 个离散动作 Token + 12.6M 冻结解码器，借 DFlash2 推测解码实现 30Hz 双臂实时控制。',
    oneLinerEn:
      'Replaces external diffusion heads with 4,096 discrete action tokens on Qwen3.5-9B + a frozen 12.6M decoder and DFlash2 speculative decoding for 30Hz bimanual control.',
    problem:
      '主流 VLA（如 π₀）采用“VLM + 外挂独立 Diffusion 动作专家”拼装架构，导致长上下文记忆、思维链（CoT）、On-policy RL 及大模型推理加速生态（量化/推测解码）难以无缝复用。',
    problemEn:
      'Bolting an external diffusion action expert onto a VLM fractures the architecture, blocking seamless reuse of long-context memory, CoT reasoning, on-policy RL, and LLM serving accelerators.',
    mechanisms: [
      '<strong>词表直扩 + 12.6M 冻结解码器</strong>：基于 Qwen3.5-9B（1M 上下文，覆盖 5–10 分钟多视角交互），扩充 4,096 个离散动作 Token；每步输出 5 个动作 Token，由冻结轻解码器展开为 100 个双臂控制值（5 步 @ 30Hz，步长预算 167 ms）。',
      '<strong>思考与动作同流交织</strong>：经大规模真机 SFT + <strong>On-policy RL</strong>，模型在单条多轮对话流中自主决定何时输出内部文字思考（CoT）、何时输出动作 Token 或任务结束信号。',
      '<strong>DFlash2 并行推测解码 + NVFP4</strong>：草稿模型并行提议整块 Token、9B 主干单次前向验证，配合 TensorRT 与 BF16/FP8/NVFP4 开源权重把思考延迟藏进 167 ms 执行窗口。'
    ],
    mechanismsEn: [
      '<strong>4,096 Discrete Action Tokens + Frozen 12.6M Decoder</strong>: Extends Qwen3.5-9B (1M context) directly; 5 emitted tokens decode into 100 continuous bimanual values (5 steps @ 30Hz within a 167 ms budget).',
      '<strong>Interleaved Reasoning & Action Stream</strong>: Trained with large-scale SFT + on-policy RL to decide dynamically when to emit CoT text versus action blocks.',
      '<strong>DFlash2 Speculative Decoding + NVFP4</strong>: Parallel draft verification with TensorRT hides reasoning latency under real-time budgets; fully open-sourced under Apache 2.0.'
    ],
    takeaway:
      '2026 年底回归“统一自回归 VLM-based VLA”的标杆工程范本；其 4,096 离散动作 Token 仍偏底层控制映射，如何结合 VLM 原生 3D 空间先验或跨灵巧手隐空间是极佳研究切入点。',
    takeawayEn:
      'The canonical open-weight template for unified autoregressive VLM-based VLAs; combining this framework with VLM-native spatial tokens or cross-hand latents is a high-leverage open direction.',
    keywords: ['VLM-based VLA', '离散动作 Token', 'Qwen3.5-9B', 'DFlash2', '30Hz 实时', 'On-policy RL'],
    historyNote: '2026-12-24 重点拆解 · Ora-like 统一自回归路线核心范本',
    historyNoteEn: 'Deep dive on 2026-12-24 · Reference template for Ora-like unified VLM-VLAs',
    links: {
      code: 'https://github.com/amazon-far/Ora',
      project: 'https://ora-omni.github.io/',
      noteZh: '/blog/skydive-ada-ora',
      noteEn: '/en/blog/skydive-ada-ora'
    },
    citation:
      'Amazon FAR, UC Berkeley, CMU. Ora: Realtime Omni Action Model (ROMA). 2026. https://github.com/amazon-far/Ora'
  },
  {
    id: 'agentic-data-curation',
    short: 'Agentic Data Curation',
    track: 'data_sys',
    sources: ['history'],
    date: '2026-12',
    sortDate: '2026-12-06',
    venue: 'UC Berkeley (Ken Goldberg) + NVIDIA (Jim Fan / Yuke Zhu) · arXiv:2612.06252',
    titleEn: 'Agentic Data Curation: Coding Agents Can Train Policies to Privileged-Code Success Rates',
    titleZh: '智能体闭环数据策展：不换 VLA 模型，Agent 写脚本修数据把成功率从 34.5% 拉到 98%',
    oneLiner:
      '让 Coding Agent 当全自动数据工程师——写脚本查学生 VLA 失败回放、定位数据缺陷、反改采数脚本重采重训，25 任务均分从 34.5% 飙至 98.0%。',
    oneLinerEn:
      'Deploys coding agents to diagnose policy rollouts, rewrite simulation collection scripts to eliminate hidden data defects, and lift 25-task success from 34.5% to 98.0%.',
    problem:
      '特权专家代码成功率 100%，采出数据喂给 SmolVLA / π₀.₅ 闭环却只有 30%–40%（Teacher-Student Gap），人工逐帧排错效率极低。',
    problemEn:
      'Privileged scripted experts succeed 100% yet student policies (SmolVLA, π₀.₅) drop to 30%–40% due to subtle observability, consistency, and margin flaws in demonstrations.',
    mechanisms: [
      '<strong>四维自动代码查案</strong>：Agent 自写脚本做策略 vs 专家同态对比、成败局统计差异、训练集内部多策略冲突检测与程序化回放遮挡诊断。',
      '<strong>锁定三大数据病灶</strong>：精准修复可观测性缺陷（停顿/遮挡）、一致性缺陷（多做法打架）与鲁棒性缺陷（抓取容错窄/缺微偏恢复）。',
      '<strong>源头修复闭环</strong>：直接修改采数脚本重采纯净数据重训，并零样本迁移真机。'
    ],
    mechanismsEn: [
      '<strong>Four-Way Scripted Forensics</strong>: Compares policy vs expert actions, pass vs fail stats, dataset multimodality conflicts, and replay occlusions automatically.',
      '<strong>Fixes Three Root Defects</strong>: Resolves observability pauses/occlusions, conflicting grasp conventions, and fragile grasp margins.',
      '<strong>Source-Level Iteration</strong>: Rewrites collector code to regenerate clean data, transferring zero-shot to real hardware.'
    ],
    takeaway:
      '2026 年底“Data-Centric 具身范式”最硬核实证：在魔改模型之前，先查清是不是 10% 脏数据毒死了策略。',
    takeawayEn:
      'Definitive proof for data-centric robotics: fixing data defects beats architectural tinkering.',
    keywords: ['数据策展', 'Coding Agent', '34.5% → 98.0%', 'Teacher-Student Gap', 'Data-Centric'],
    historyNote: '12-17 数据处理 5 大方法论对话深度拆解四步闭环',
    historyNoteEn: '12-17 deep dive on the 4-step automated curation loop',
    links: {
      arxiv: 'https://arxiv.org/abs/2612.06252'
    },
    citation:
      'Zhu, Xie, Chen, Yoo, Goldberg, Zhu, Fan, Huang. Agentic Data Curation. arXiv:2612.06252, Dec 2026.'
  },
  {
    id: 'mind2act-world',
    short: 'Mind2Act World',
    track: 'data_sys',
    sources: ['history'],
    date: '2026-11',
    sortDate: '2026-11-26',
    venue: 'Mind2Act · arXiv:2611.26444',
    titleEn: 'Mind2Act World: Diagnostic Benchmark for Embodied Reasoning and Physical Manipulation',
    titleZh: '具身思维与物理动作组合诊断基准：面向长程推理操控评测',
    oneLiner:
      '将“大脑认知推理（Mind）”与“物理动作执行（Action）”做组合解耦诊断，定位具身模型究竟是没想明白还是手没做到。',
    oneLinerEn:
      'Decouples high-level embodied reasoning (Mind) from physical manipulation execution (Action) to diagnose long-horizon failure modes.',
    problem:
      '传统操作基准难以区分任务失败究竟来自高层空间/语义规划失误，还是底层控制执行误差。',
    problemEn:
      'Aggregate task scores obscure whether failures stem from semantic/spatial reasoning mistakes or low-level actuation errors.',
    mechanisms: [
      '<strong>Mind × Action 组合诊断矩阵</strong>：覆盖长程多步推理与物理交互，分别度量规划准确率与动作闭环成功率。',
      '<strong>适配快慢双系统评测</strong>：适合检验 EASG、Ora 与各类 VLM-based VLA 在“想对”与“做准”两端的真实落差。'
    ],
    mechanismsEn: [
      '<strong>Mind × Action Matrix</strong>: Evaluates planning accuracy and closed-loop physical execution jointly across long-horizon tasks.',
      '<strong>Dual-System Diagnostic Fit</strong>: Exposes the gap between static VLM reasoning and physical actuation.'
    ],
    takeaway:
      '历史调研中列入 L2 高阶评测集，也是审视“纯静态 VLM Benchmark vs 物理闭环验证 Benchmark”差异的绝佳参照。',
    takeawayEn:
      'Key benchmark reference when weighing static VLM benchmarks against closed-loop physical verifiers.',
    keywords: ['具身基准', 'Mind + Action 解耦', '长程推理', '诊断评测'],
    historyNote: '12-19/12-21 主线程 L2 高阶评测套件选型讨论',
    historyNoteEn: '12-19/12-21 L2 evaluation suite selection',
    links: {
      arxiv: 'https://arxiv.org/abs/2611.26444'
    },
    citation: 'Mind2Act World. arXiv:2611.26444, Nov 2026.'
  },
  {
    id: 'counterfactual-wm',
    short: 'Counterfactual WM',
    track: 'world',
    sources: ['history'],
    date: '2026-11',
    sortDate: '2026-11-24',
    venue: 'Yann LeCun 团队 · arXiv:2611.24778',
    venueEn: 'Yann LeCun et al. · arXiv:2611.24778',
    titleEn: 'Counterfactual World Models',
    titleZh: '反事实世界模型：从观测相关预测迈向物理因果干预推演',
    oneLiner:
      '研究世界模型在面对“如果改做另一动作会怎样”的反事实干预时的因果一致性，补齐纯观测相关性预测的分布外短板。',
    oneLinerEn:
      'Advances world models from observational correlation to causal counterfactual intervention consistency under out-of-distribution action queries.',
    problem:
      '常规观测拟合出的世界模型易把伪相关当因果律，在策略主动施加反事实动作干预时产生违背物理因果的幻觉状态。',
    problemEn:
      'Standard world models conflate spurious correlations with physics, hallucinating implausible futures under counterfactual action interventions.',
    mechanisms: [
      '<strong>反事实因果隔离</strong>：在状态转移建模中分离可控动作干预变量与环境外生变量，提升分布外规划可信度。',
      '<strong>调研避坑备忘</strong>：12-19 调研记录核查提醒，需警惕部分二次搬运渠道错配代码仓库，复现时务必核对论文官方链接。'
    ],
    mechanismsEn: [
      '<strong>Counterfactual Causal Separation</strong>: Isolates controllable action effects from exogenous environment factors during state-transition modeling.',
      '<strong>Verification Note</strong>: Flagged during 12-19 literature audit to verify official code links rather than mismatched third-party mirrors.'
    ],
    takeaway:
      '与 LAM 中的 <code>z_act / z_env</code> 解耦及我们调度论文里的“同态分支反事实检验”在思想方法上高度共鸣。',
    takeawayEn:
      'Resonates strongly with z_act/z_env disentanglement in LAMs and counterfactual branching verification in our systems work.',
    keywords: ['反事实因果', '世界模型', '分布外干预', 'LeCun 团队'],
    historyNote: '12-19/12-21 主线程前沿世界模型调研记录',
    historyNoteEn: '12-19/12-21 frontier world-model literature audit',
    links: {
      arxiv: 'https://arxiv.org/abs/2611.24778'
    },
    citation: 'Counterfactual World Models. arXiv:2611.24778, Nov 2026.'
  },
  {
    id: 'lingbot-touch',
    short: 'LingBot-Touch',
    track: 'dex',
    sources: ['history'],
    date: '2026-11',
    sortDate: '2026-11-12',
    venue: 'Robbyant · arXiv:2611.12806 (开源)',
    venueEn: 'Robbyant · arXiv:2611.12806 (Open-Source)',
    titleEn: 'LingBot-Touch: Learning Heterogeneous Tactile Representation for General Dexterous Manipulation',
    titleZh: '异构触觉通用基础模型：规范指尖 3D 坐标 + Tactile-JEPA 跨硬件插件',
    oneLiner:
      '把压阻、磁传感与视触觉三类异构指尖传感器统一到规范 3D 指尖坐标系，用 Tactile-JEPA 绕开稀疏空噪声，作为即插即用插件赋能 VLA/RL。',
    oneLinerEn:
      'Unifies piezoresistive, magnetic, and visuotactile sensors in canonical 3D fingertip coordinates and trains a plug-and-play Haptic Transformer via Tactile-JEPA.',
    problem:
      '触觉传感器硬件高度碎片化，且大部分时间手指悬空未接触（信号稀疏且底噪高），传统 MAE/VAE 重构会把容量浪费在拟合空噪声上。',
    problemEn:
      'Tactile hardware is severely fragmented and contact signals are sparse/noisy, causing reconstruction-based pretraining (MAE/VAE) to waste capacity on empty taxels.',
    mechanisms: [
      '<strong>规范 5 指 3D 坐标接口</strong>：统一 5 指排序并将所有 taxel 映射到连续 3D 空间坐标；切向力 X/Y 归一化至 <code>[-1, 1]</code>、法向力 Z 至 <code>[0, 1]</code>，缺切向通道补零对齐。',
      '<strong>模态专属 Tokenizer + 5D RoPE</strong>：不同硬件经轻量专属 MLP 后注入“时间 + 手指 ID + 3D 坐标”5D 旋转位置编码，送入共享 Haptic Transformer。',
      '<strong>Tactile-JEPA 自监督</strong>：遮罩时空上下文并在隐空间预测 EMA 目标编码器表征，跳过空信号噪声，聚焦滑移（slip）、受力与接触形变物理。'
    ],
    mechanismsEn: [
      '<strong>Canonical 5-Finger 3D Interface</strong>: Maps heterogeneous taxels onto standardized fingertip 3D coordinates with normalized shear/normal force channels.',
      '<strong>Modality Tokenizers + 5D RoPE</strong>: Per-sensor MLPs feed a shared Haptic Transformer indexed by time, finger ID, and 3D position.',
      '<strong>Tactile-JEPA Objective</strong>: Predicts masked latent targets from an EMA encoder to capture slip, force, and deformation without reconstructing empty noise.'
    ],
    takeaway:
      '冻结后的触觉编码器可直接拼进 π₀.₅、LingBot-VLA 或扩散策略跨硬件迁移，是 JEPA 范式落地真实物理触觉的教科书级应用。',
    takeawayEn:
      'Frozen tactile encoders drop cleanly into π₀.₅, LingBot-VLA, or diffusion policies across different sensor stacks.',
    keywords: ['Tactile-JEPA', '异构触觉', '规范指尖 3D 坐标', '5D RoPE', '即插即用 VLA'],
    historyNote: '2026-12-24 重点拆解 · 异构触觉基础模型核心论文',
    historyNoteEn: '2026-12-24 deep dive · Foundation model for heterogeneous tactile sensing',
    links: {
      arxiv: 'https://arxiv.org/abs/2611.12806',
      code: 'https://github.com/Robbyant/lingbot-touch'
    },
    citation:
      'Robbyant. LingBot-Touch: Learning Heterogeneous Tactile Representation for General Dexterous Manipulation. arXiv:2611.12806, Nov 2026.'
  },
  {
    id: 'policyik',
    short: 'PolicyIK',
    track: 'wbc',
    sources: ['history', 'benchmarked'],
    date: '2026-11',
    sortDate: '2026-11-05',
    venue: 'arXiv:2611.05372 · 开源复现',
    venueEn: 'arXiv:2611.05372 · Open-Source Reproduction',
    titleEn: 'PolicyIK: Learning Fast and Accurate Inverse Kinematics',
    titleZh: '学习式高速精准逆运动学：327 KB 常驻 L1/L2 缓存的神经 IK',
    oneLiner:
      '仅 327 KB 的紧凑神经策略替代迭代 QP-IK，在 OpenArm 4,120 道严苛位姿题（<1mm, <0.2°）上将成功率从 QP-IK 的 56.5% 拉升至 93.5%。',
    oneLinerEn:
      '327 KB cache-resident neural IK policy raising OpenArm 4,120-task strict success (<1mm, <0.2°) from 56.5% (QP-IK) to 93.5%.',
    problem:
      '传统数值优化逆解（Pink / QP-IK / DLS）在多约束和奇异构型下易陷局部极小且迭代耗时抖动，难以兼顾微秒确定性与高收敛率。',
    problemEn:
      'Numerical QP-IK solvers suffer from local minima, singular jumps, and variable iteration latencies.',
    mechanisms: [
      '<strong>327 KB 缓存常驻网络</strong>：参数完全驻留 CPU L1/L2 缓存（EPYC 0.118 ms、Orin NX 2.16 kHz、K3 0.637 ms），消除显存带宽墙。',
      '<strong>跨框架与跨物理引擎实证</strong>：同权重切换 PyTorch 与 ONNX Runtime 出现 12.3× 耗时反差，成为剥离“芯片硬伤 vs 软件栈背锅”的关键对照证据。'
    ],
    mechanismsEn: [
      '<strong>327 KB Cache-Resident Policy</strong>: Fits entirely inside L1/L2 caches (0.118 ms EPYC, 2.16 kHz Orin NX, 0.637 ms K3).',
      '<strong>Software-Stack Counterexample</strong>: Switching PyTorch vs ORT on identical weights yields a 12.3× gap, cleanly separating runtime overhead from silicon limits.'
    ],
    takeaway:
      'EmbodiedChipBench L3-2 实测负载（对照 L3-1 Pinocchio+Pink <code>daqp</code> 66.92% 与 <code>proxqp</code> 58.93%），也是本站四维瓶颈诊断的明星案例。',
    takeawayEn:
      'Benchmarked as L3-2 in EmbodiedChipBench alongside Pinocchio+Pink; central evidence in our 4D bottleneck hardware-vs-software attribution.',
    keywords: ['学习式逆解', '327 KB 缓存常驻', 'OpenArm 4120', 'L3-2 实测'],
    historyNote: '12-21 主线程跨平台实测与 12-23 四维瓶颈归因核心对象',
    historyNoteEn: '12-21 cross-platform evaluation + 12-23 4D bottleneck attribution',
    links: {
      arxiv: 'https://arxiv.org/abs/2611.05372',
      bench: 'https://norin.top/embodied-chip-bench/#record-L3-2'
    },
    citation: 'PolicyIK: Learning Fast and Accurate Inverse Kinematics. arXiv:2611.05372, Nov 2026.'
  },
  {
    id: 'sys-bench-suite',
    short: 'VLA-Perf / RobotPerf / MCSched',
    track: 'data_sys',
    sources: ['history', 'benchmarked'],
    date: '2023 – 2026.11',
    sortDate: '2026-11-03',
    venue: 'NVIDIA+Stanford / Harvard / Google / APSys\'26',
    titleEn:
      'Embodied Systems & Chip Benchmarks: RobotPerf (2309.09212), VLA-Perf (2602.18397), Characterizing VLA (2603.02271), VLALagBench (2611.03103), MCSched (APSys\'26)',
    titleZh: '具身系统与芯片架构评测五件套：EmbodiedChipBench 与论文主线的直接学术坐标',
    oneLiner:
      '涵盖跨芯片机器人流水线（RobotPerf）、异构 GPU VLA 剖析（VLA-Perf）、推理延迟物理后果（VLALagBench）与 Jetson 内存竞争（MCSched），完整锚定本站系统研究坐标。',
    oneLinerEn:
      'Core systems benchmarks spanning cross-chip robotics (RobotPerf), GPU VLA profiling (VLA-Perf), latency-induced task failure (VLALagBench), and Jetson memory contention (MCSched).',
    problem:
      '如何科学量化 L1–L4 具身负载在不同芯片上的吞吐、尾延迟、并发内存干扰及对闭环控制成功率与数据新鲜度的真实因果破坏？',
    problemEn:
      'Standard single-model latency tables fail to capture cross-chip bottlenecks, memory contention, data staleness, and closed-loop control degradation.',
    mechanisms: [
      '<strong>RobotPerf (2309.09212)</strong>：Harvard/CMU/AMD/Intel 跨 CPU/GPU/FPGA 端到端机器人计算流水线基准。',
      '<strong>VLA-Perf (2602.18397) &amp; Characterizing VLA (2603.02271)</strong>：NVIDIA+Stanford 与 Google+Purdue 系统剖析 π₀/OpenVLA 在 A100/4090/AGX 上的算子与 chunk 瓶颈。',
      '<strong>VLALagBench (2611.03103) &amp; MCSched (APSys\'26)</strong>：量化 VLA 推理延迟对闭环成功率的破坏以及 Jetson 上大模型与实时控制的内存带宽竞争。'
    ],
    mechanismsEn: [
      '<strong>RobotPerf (2309.09212)</strong>: Cross-hardware (CPU/GPU/FPGA) robotics pipeline benchmarking.',
      '<strong>VLA-Perf & Characterizing VLA</strong>: Granular operator, chunk, and heterogeneous deployment characterization for π₀/OpenVLA.',
      '<strong>VLALagBench & MCSched</strong>: Quantifies inference-lag control failure and Jetson memory contention between VLAs and real-time loops.'
    ],
    takeaway:
      '直接支撑 EmbodiedChipBench（4 平台 × 12 算法）及 <code>On Time with Old Data</code> / EEVDF 双核调度 / 尾延迟迁移界等系统论文立项与 Related Work。',
    takeawayEn:
      'Direct academic foundation for EmbodiedChipBench and our systems papers on data staleness, EEVDF preemption, and tail-latency transfer.',
    keywords: ['VLA-Perf', 'VLALagBench', 'RobotPerf', 'MCSched', '芯片与尾延迟', '系统研究基石'],
    historyNote: '12-18 论文立项对标 + 12-19/21 主线程体系结构调研',
    historyNoteEn: '12-18 paper scoping + 12-19/21 architecture literature anchor',
    links: {
      arxiv: 'https://arxiv.org/abs/2602.18397',
      code: 'https://github.com/NVlabs/vla-perf',
      noteZh: '/blog/embodied-chip-bench',
      noteEn: '/en/blog/embodied-chip-bench',
      bench: 'https://norin.top/embodied-chip-bench/papers.html'
    },
    citation:
      'RobotPerf (2309.09212); VLA-Perf (2602.18397); Characterizing VLA Models (2603.02271); VLALagBench (2611.03103); MCSched (APSys 2026).'
  },
  {
    id: 'nabla-mimic',
    short: '∇Mimic (NablaEngine)',
    track: 'wbc',
    sources: ['history'],
    date: '2026-10',
    sortDate: '2026-10-30',
    venue: 'UC Davis · arXiv:2610.41654',
    titleEn: 'Ultra-Efficient Humanoid Control with Differentiable Simulation (∇Mimic)',
    titleZh: '正面拷问 SuperMimic：逐样本中位数裁剪 + 单 Warp 隐函数可微引擎',
    oneLiner:
      '直指 SuperMimic 的胜利本质是一阶动力学导数；提出逐样本中位数梯度裁剪 + 单 Warp Megakernel 引擎 NablaEngine（反传仅 0.56ms），40 条 LAFAN1 零摔倒。',
    oneLinerEn:
      'Shows SuperMimic wins via first-order derivatives, then solves exact contact differentiation with per-sample median clipping and a warp-resident IFT engine (0.56 ms backward).',
    problem:
      '既然是对刚体动力学求导，为何不直接用精确可微物理？旧方法死在 0.1% 接触奇异点炸毁全局梯度裁剪，以及主流引擎反向传播比 MLP 慢 15–60 倍。',
    problemEn:
      'Exact differentiable simulators failed on humanoids because 0.1% geometric contact singularities broke global norm clipping and backward passes were 15–60× slower than MLP surrogates.',
    mechanisms: [
      '<strong>揭示“主体一致，长尾分岔” + 逐样本中位数裁剪（κ=3）</strong>：按批次模长中位数独立截断每个样本梯度，零连坐保留 80%–90% 无偏真实物理梯度与 10%–20% 尾部精确方向。',
      '<strong>物理弧度动作目标多步回归（PODS 风格）</strong>：沿梯度推演关节角设定点并做 8 步 Minibatch 回归，数学上严格锁死单步更新跳变 ≤0.13 rad。',
      '<strong>NablaEngine 单 Warp 引擎</strong>：1 台 G1 常驻单个 GPU Warp 共享内存，用<strong>隐函数定理（IFT）</strong>在收敛点直接解解析伴随（跳过 Newton 展开），反传仅 0.56 ms。'
    ],
    mechanismsEn: [
      '<strong>Per-Sample Median-Relative Clipping (κ=3)</strong>: Immunizes training from 0.1% singular contact spikes without zeroing healthy batch gradients.',
      '<strong>PODS-Style Action Target Regression</strong>: Bounds per-joint target steps rigorously to ≤0.13 rad across 8 minibatch updates.',
      '<strong>Warp-Resident NablaEngine</strong>: Computes exact adjoints via the Implicit Function Theorem in 0.56 ms (< half the 1.23 ms forward pass).'
    ],
    takeaway:
      '200s 长序列根部漂移仅 0.15 m（SuperMimic 为 1.17 m）；但硬特化仅限单机平地，多机交互、复杂地形与真机非解析残差仍是学习型世界模型的不可替代空间。',
    takeawayEn:
      'Cuts 200s root drift from 1.17 m to 0.15 m; best combined in the future with lightweight neural residual world models for multi-object/real-world non-analytic dynamics.',
    keywords: ['可微物理仿真', '逐样本中位数裁剪', '隐函数定理 IFT', 'NablaEngine', '反传 0.56ms'],
    historyNote: '12-20 专题精读 · 专门对比 SuperMimic 动力学拟合与可微物理',
    historyNoteEn: '12-20 dedicated deep dive comparing neural world models vs differentiable physics',
    links: {
      arxiv: 'https://arxiv.org/abs/2610.41654'
    },
    citation:
      'Lu, Chen. Ultra-Efficient Humanoid Control with Differentiable Simulation (∇Mimic). arXiv:2610.41654, Oct 2026.'
  },
  {
    id: 'supermimic',
    short: 'SuperMimic',
    track: 'wbc',
    sources: ['spotlight', 'history', 'benchmarked'],
    date: '2026-10',
    sortDate: '2026-10-28',
    venue: 'UC Berkeley BAIR · CoRL 2026 (arXiv:2610.28480)',
    titleEn: 'SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model',
    titleZh: '单可微世界模型驱动人形全身先验（准 S0）：单卡 3 小时省千倍算力',
    oneLiner:
      '用单个确定性可微 MLP 世界模型拟合共享刚体动力学，配合短时 BPTT 解析梯度与软存活权重，单卡 3 小时在 12.9 万动作上反超 128 卡 7 天的 SONIC。',
    oneLinerEn:
      'Fits one differentiable MLP dynamics surrogate in observation space with noise decoupling, soft survival weights, and short-horizon BPTT—beating SONIC in 3h on 1 GPU (>1000× less compute).',
    problem:
      '大规模人形全身跟踪（SONIC、BeyondMimic）靠零阶 PPO 烧上万 GPU 小时；而传统可微物理仿真遇多点碰撞炸梯度，隐空间世界模型又易生“物理幻觉”。',
    problemEn:
      'Model-free PPO requires cluster-scale compute for 100k+ humanoid motions, while naive differentiable physics explodes at contacts and latent world models hallucinate physics.',
    mechanisms: [
      '<strong>观测空间单可微世界模型 + 噪声解耦</strong>：3 层 2048 宽 SiLU MLP 天然全局 Lipschitz 有界，自动削平接触梯度尖峰；只预测干净传感器观测，外部再注噪训练抗噪策略。',
      '<strong>软存活权重 + 短时 BPTT</strong>：世界模型预测单步摔倒概率构造连乘可微存活权重，消除硬终止零梯度；短视野解析梯度回传 + Critic 引导长程平衡。',
      '<strong>零外部状态估计 + 低增益柔顺 PD</strong>：仅吃 10 帧（0.2s @ 50Hz）930 维纯机载传感器，免基座线速度零样本上真机宇树 G1，摔倒自恢复能力极强。'
    ],
    mechanismsEn: [
      '<strong>Observation-Space Differentiable Surrogate</strong>: Lipschitz-bounded MLP smooths contact spikes while predicting clean sensor states with external noise injection.',
      '<strong>Soft Survival Weights + Short-Horizon BPTT</strong>: Replaces discontinuous termination resets with differentiable survival products bootstrapped by a critic.',
      '<strong>Odometry-Free Low-Gain PD</strong>: Uses 10 frames (930D) of onboard proprioception for zero-shot Unitree G1 deployment and strong fall recovery.'
    ],
    takeaway:
      '本站 G1 侧研究核心实践对象（单卡 A100 4h 训练最高 101.7 cm 真滞空翻转、K3 板端 476.2 Hz 闭环，23+6 段录像上线）；属于准 S0 引擎，补齐多模式 S1/VLA 接口即可演化为完整 S0。',
    takeawayEn:
      'Reproduced and benchmarked in our Unitree G1 side study (101.7 cm airborne flip, 476.2 Hz on SpacemiT K3); forms an ultra-efficient S0 tracking core.',
    keywords: ['准 S0', '可微世界模型', 'BPTT', '1000× 省算力', '宇树 G1', '侧研究实测'],
    historyNote: '本轮指定 + 12-14 全链路精读 + 12-16 训练复现对比 SONIC v1.1',
    historyNoteEn: 'Spotlight + 12-14 full paper breakdown + 12-16 reproduction vs SONIC v1.1',
    links: {
      arxiv: 'https://arxiv.org/abs/2610.28480',
      bench: 'https://norin.top/embodied-chip-bench/g1-wbc-bench.html'
    },
    citation:
      'Liao, Lu, Li, Sreenath, Abbeel et al. SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model. CoRL 2026, arXiv:2610.28480.'
  },
  {
    id: 'fact',
    short: 'FACT',
    track: 'dex',
    sources: ['history'],
    date: '2026-10',
    sortDate: '2026-10-19',
    venue: 'Stanford + Microsoft Research · arXiv:2610.19155',
    titleEn: 'FACT: A Multimodal Force-Action-Track Foundation Model for Human-to-Robot Dexterity',
    titleZh: '力-动作-轨迹多模态灵巧基础模型：把“预期接触力”变成联合去噪目标',
    oneLiner:
      '构建 2,000 小时带力人类数据集 EgoForce，用视觉轨迹锚定粗规划、用“未来指尖力 + 动作”双向联合去噪精修，仅 10 条真机轨迹提点最高 +60%。',
    oneLinerEn:
      'Introduces the 2,000h EgoForce human tactile dataset, a visual-track coarse DiT planner, and a joint Force-Action flow-matching refiner achieving +60% gains with just 10 robot demos.',
    problem:
      '纯人类操作视频只见运动学、不见接触力，遇到用工具、系鞋带、精密实验等富接触灵巧操作时，光靠视觉迁移必然抓滑或压损。',
    problemEn:
      'Human video demonstrations expose kinematics but omit interaction forces, causing contact-rich dexterous transfers to slip or crush objects.',
    mechanisms: [
      '<strong>EgoForce 2,000 小时带力人类数据</strong>：大规模第一视角带指尖接触力数据预训练，把精细操作所需真机示范压缩至 10 条级别。',
      '<strong>Track-Guided 粗规划器（因果视频 DiT）</strong>：联合预测未来视频、<strong>视觉点轨迹（Visual Tracks）</strong>与粗动作，用轨迹作跨本体空间锚点。',
      '<strong>Force-Action 联合精修器</strong>：把<strong>预期未来指尖力</strong>与精细动作后缀作为双向自注意力的<strong>联合去噪目标</strong>，让受力意图与手指微调互相约束。'
    ],
    mechanismsEn: [
      '<strong>2,000h EgoForce Dataset</strong>: Large-scale egocentric human manipulation paired with fingertip force measurements.',
      '<strong>Track-Guided Coarse Planner</strong>: Causal video DiT forecasts future frames, embodiment-agnostic visual tracks, and coarse actions.',
      '<strong>Force-Action Joint Refiner</strong>: Co-denoises fine action suffixes and anticipated fingertip forces jointly via bidirectional attention.'
    ],
    takeaway:
      '仅 <strong>10 条机器人 + 90 条人类轨迹</strong>微调就在精细力控任务上暴涨最高 +60 个百分点；其级联视频 DiT 的端侧推理成本则是后续系统加速的绝佳研究靶点。',
    takeawayEn:
      'Demonstrates extreme data efficiency (10 robot + 90 human trajectories); optimizing its cascaded video DiT latency for edge hardware is an appealing systems angle.',
    keywords: ['EgoForce 2000h', '力-动作联合去噪', 'Visual Tracks', '级联流匹配', '人到机器手迁移'],
    historyNote: '2026-12-24 重点拆解 · 灵巧手带力迁移范式代表作',
    historyNoteEn: '2026-12-24 deep dive · Landmark force-aware human-to-robot dexterity paper',
    links: {
      arxiv: 'https://arxiv.org/abs/2610.19155',
      project: 'https://fact-1-0.github.io/'
    },
    citation:
      'Cao, Hong, Yang, Choi, Li, Wu, Huang. FACT: A Multimodal Force-Action-Track Foundation Model for Human-to-Robot Dexterity. arXiv:2610.19155, Oct 2026.'
  },
  {
    id: 'easg',
    short: 'EASG',
    track: 'vla',
    subtrack: 'ora-like',
    sources: ['history', 'benchmarked'],
    date: '2026-10',
    sortDate: '2026-10-12',
    venue: 'General-Robo · arXiv:2610.12832 (开源)',
    venueEn: 'General-Robo · arXiv:2610.12832 (Open-Source)',
    titleEn: 'VLMs are Native Action Models: Explicit Action-Space Grounding (EASG)',
    titleZh: '零动作头原生 VLM 操控：把 3D 坐标系像战斗机 HUD 画进画面',
    oneLiner:
      '不改 VLM 架构、不加固定维度动作头，将 TCP 三色坐标轴与 RGB-D 厘米深度投影到腕部画面，靠纯文本受限解码实现零样本 79.4% 真机成功率。',
    oneLinerEn:
      'Projects a 3D TCP coordinate HUD and centimeter RGB-D depth onto wrist views so unmodified VLMs output text actions zero-shot (79.4% real-robot success).',
    problem:
      '传统 VLA 为适配不同机器人反复魔改动作头，且强迫 VLM 回归预训练从未见过的裸数字，浪费了通用 VLM 自带的视觉空间常识。',
    problemEn:
      'Conventional VLAs discard pretrained VLM spatial priors by bolting on robot-specific regression heads over raw numerical deltas.',
    mechanisms: [
      '<strong>显式视觉 HUD 锚定</strong>：把工具端 TCP 局部红绿蓝三轴与当前 Z 轴厘米深度实时叠加渲染到腕部图像上。',
      '<strong>问题翻译而非魔改网络</strong>：把 3D 控制翻译为通用 VLM 最擅长的“看图说话”，去掉坐标轴或深度刻度后零样本成功率直接跌为 0%。',
      '<strong>快慢边界清晰</strong>：刚性抓取/关电脑可达 79.4%–100% 零样本，但文本自回归帧率低（&lt;1 Hz），柔性叠毛巾仅 33.3%，极适合作为慢思考大脑接高频小脑。'
    ],
    mechanismsEn: [
      '<strong>Explicit HUD Grounding</strong>: Renders 3-axis TCP frames and centimeter RGB-D depth directly onto wrist camera images.',
      '<strong>Problem Translation</strong>: Turns 3D control into native visual-language reasoning; ablating either axes or depth collapses zero-shot accuracy to 0%.',
      '<strong>Clear Slow-Brain Boundary</strong>: Excels on rigid tasks (79.4%–100%) but runs &lt;1 Hz, motivating fast-slow hierarchical pairing.'
    ],
    takeaway:
      'EmbodiedChipBench L2-1 实测模型（Qwen3.5-0.8B + spatial LoRA，LIBERO-Spatial 闭环 <code>parse_errors=0</code>）；完美呼应“直接利用 VLM 原生空间能力的动作表征”思路。',
    takeawayEn:
      'Benchmarked as L2-1 in EmbodiedChipBench (Qwen3.5-0.8B + spatial LoRA, zero parse errors on LIBERO-Spatial); a direct prototype for VLM-native spatial action interfaces.',
    keywords: ['原生 VLM 动作', 'HUD 坐标投影', '零样本 79.4%', '跨本体', 'L2-1 实测'],
    historyNote: '12-17 跨本体对话深度拆解 + EmbodiedChipBench L2-1 实测',
    historyNoteEn: '12-17 deep dive + EmbodiedChipBench L2-1 closed-loop evaluation',
    links: {
      arxiv: 'https://arxiv.org/abs/2610.12832',
      code: 'https://github.com/General-Robo/EASG',
      bench: 'https://norin.top/embodied-chip-bench/#record-L2-1'
    },
    citation: 'General-Robo. VLMs are Native Action Models (EASG). arXiv:2610.12832, Oct 2026.'
  },
  {
    id: 'when-reasoning-helps-action',
    short: 'When Reasoning Helps Action',
    track: 'vla',
    subtrack: 'ora-like',
    sources: ['history'],
    date: '2026-09-30',
    sortDate: '2026-09-30',
    venue: 'Stanford · arXiv:2610.00601',
    titleEn: 'When Reasoning Helps Action: Monitoring and Steering Chain-of-Thought in Vision-Language-Action Policies',
    titleZh: '推理何时有助于行动？监测和引导视觉语言动作策略的思维链',
    oneLiner: '模型说“松手”以后，夹爪张开了吗？干预 DeepThinkVLA 的推理后，1,509 个配对回合中，68 次由失败转为成功，77 次由成功转为失败。',
    oneLinerEn: 'When the model says “release”, do the fingers open? Steering DeepThinkVLA turned 68 failures into successes and 77 successes into failures across 1,509 paired episodes. What should a V-L-A training pair capture?',
    problem: '一段错误的推理能否被及时发现并改好？改好以后，接下来的动作会往预期的方向变吗？作者把这两个问题分开测。',
    problemEn: 'Can an error be caught and corrected while a policy reasons? Does the next action then change in the intended direction? The authors test these questions separately.',
    mechanisms: [
      'TRUST 离线训练一个价值模型，读到思维链的一部分就估计整段推理最终答对的可能性，用它引导后续生成。原策略的权重保持冻结。',
      '在 DeepThinkVLA 上，每类陈述评测 996 条推理记录。抓取状态的正确率从 69.3% 升到 90.2%，动作选择从 68.8% 升到 85.9%。LIBERO-Plus 闭环成功率从 78.86% 变到 78.26%，差异不显著。',
      '<a class="axi-cite-link" href="https://arxiv.org/html/2511.15669v3#A1.SS3">DeepThinkVLA</a> 先生成推理，再用语言模型输出头并行解码动作码。本文图 5 把抓取或释放意图与紧接着的动作块配对。夹爪开度沿所说方向变化超过 2 mm 的比例从 9.0% 升到 14.0%。这个指标只量手指运动，不能当作抓取成功率。',
      '同一方法用到驾驶策略 Alpamayo 1.5 上，在按基线表现选出的 300 个 AlpaSim 困难场景中，碰撞率从 15.33% 降至 10.67%。'
    ],
    mechanismsEn: [
      'TRUST trains a value model offline to estimate the correctness of a complete reasoning trace from its prefix. It steers generation while keeping the policy frozen.',
      'On DeepThinkVLA, the authors score 996 traces per claim type. Grasp-state accuracy rises from 69.3% to 90.2% and action-choice accuracy from 68.8% to 85.9%. LIBERO-Plus success changes from 78.86% to 78.26%, with no significant difference.',
      '<a class="axi-cite-link" href="https://arxiv.org/html/2511.15669v3#A1.SS3">DeepThinkVLA</a> generates reasoning and then decodes action tokens in parallel with the language model head. Figure 5 pairs each grasp or release intent with the next action chunk. The fraction with a change in finger separation over 2 mm in the stated direction rises from 9.0% to 14.0%. This measures finger motion. Grasp success is a separate question.',
      'For the driving policy Alpamayo 1.5, the collision rate falls from 15.33% to 10.67% on 300 challenging AlpaSim scenarios selected using baseline performance.'
    ],
    takeaway: '<strong>V-L-A 配对为什么重要？</strong> 同一句“把杯子放下”，杯底悬空时要继续托住，碰到桌面后才该松手。我会把当时能看到的画面和夹爪状态、那句话、随后实际执行的动作段配在一起，再查杯子是否站稳。TRUST 只改推理时生成的文字，没换训练数据。<br/><br/>更直接的证据见 <a class="axi-cite-link" href="https://arxiv.org/pdf/2607.01586v2#page=17">VLAFlow v2 表 7</a>。MindLPI 预训练时保留画面、任务指令和动作目标，仅在批内打乱动作段对应的辅助描述。LIBERO 从 97.2% 变到 97.0%，LIBERO-Plus 从 72.3% 降到 65.8%，WidowX 从 65.6% 降到 47.1%。在这组实验里，逐条配准确实影响了迁移。打乱也会引入矛盾监督，不能据此估算给 Ora 增加数据的收益。',
    takeawayEn: '<strong>Why pair vision, language and action?</strong> “Set the cup down” calls for support while the cup is in the air and release once the base touches the table. I would pair the available view and gripper state with the instruction and the motion actually executed, then check whether the cup stayed upright. TRUST changes inference-time reasoning with training data held fixed.<br/><br/><a class="axi-cite-link" href="https://arxiv.org/pdf/2607.01586v2#page=17">VLAFlow v2, Table 7</a> tests pairing directly. MindLPI pretraining shuffled auxiliary action descriptions within each batch, keeping observations, task instructions and action targets fixed. Success changed from 97.2% to 97.0% on LIBERO, 72.3% to 65.8% on LIBERO-Plus and 65.6% to 47.1% on WidowX. Matching mattered for transfer here. Shuffling also introduced contradictory labels. This experiment cannot predict the gain from more data for Ora.',
    keywords: ['TRUST', 'CoT', 'DeepThinkVLA', 'V-L-A pair', 'VLA 配对', '动作对齐', 'VLAFlow', 'MindLPI', 'LIBERO-Plus', 'Alpamayo 1.5', 'AlpaSim', '闭环评测'],
    historyNote: '归入 Ora-like 的是 DeepThinkVLA 实验。它用语言模型输出头并行解码动作码。TRUST 是研究推理干预的方法。',
    historyNoteEn: 'The Ora-like tag covers the DeepThinkVLA experiment, where the language model head decodes action codes in parallel. TRUST is a reasoning intervention.',
    links: {
      arxiv: 'https://arxiv.org/abs/2610.00601',
      noteZh: '/blog/skydive-ada-ora',
      noteEn: '/en/blog/skydive-ada-ora'
    },
    citation: 'Sathwik Karnik, Joseph JR. Lee, Aryaman Gupta, and Somil Bansal. When Reasoning Helps Action: Monitoring and Steering Chain-of-Thought in Vision-Language-Action Policies. arXiv:2610.00601, 2026.',
    bibtex: `@misc{karnik2026reasoning,
  author = {Karnik, Sathwik and Lee, Joseph JR. and Gupta, Aryaman and Bansal, Somil},
  title = {When Reasoning Helps Action: Monitoring and Steering Chain-of-Thought in Vision-Language-Action Policies},
  year = {2026},
  eprint = {2610.00601},
  archivePrefix = {arXiv},
  primaryClass = {cs.RO},
  url = {https://arxiv.org/abs/2610.00601}
}`
  },
  {
    id: 'action-sim-lam',
    short: 'Action-Sim LAM',
    track: 'vla',
    sources: ['history'],
    date: '2026-09',
    sortDate: '2026-09-19',
    venue: '东京大学等 · arXiv:2609.19846',
    venueEn: 'UTokyo et al. · arXiv:2609.19846',
    titleEn: 'Cross-Embodiment Latent Action Models via Action-Similarity Supervision',
    titleZh: '潜动作空间解耦与拓扑对齐：双潜变量去噪 + 打破人机潜空间孤岛',
    oneLiner:
      '拆出环境漂移“垃圾桶” z_env 提纯动作潜变量 z_act，并用相对动作相似度对齐把人手与不同机械臂的潜空间拓扑拧成同一张地图。',
    oneLinerEn:
      'Separates background/camera drift into a disposable z_env bottleneck and aligns cross-embodiment latent islands via relative action-similarity topology supervision.',
    problem:
      '自监督潜动作模型（LAM）存在两大死穴：相机晃动/光照漂移占据 85% 像素变化挤爆潜变量；且人手与机械臂外观迥异导致潜空间各自收敛成孤岛。',
    problemEn:
      'Self-supervised LAMs suffer from camera/lighting drift polluting latent actions and disconnected embodiment islands between human hands and robot arms.',
    mechanisms: [
      '<strong>双潜变量解耦（z_act vs z_env）</strong>：显式用 <code>z_env</code> 吸收头部晃动与背景光照变化，强迫窄瓶颈 <code>z_act</code> 专注主体操作动作，预训练后直接丢弃 <code>z_env</code>。',
      '<strong>动作相似度拓扑对齐</strong>：不强求异构电机维度相等，而是强制物理运动趋势相似的跨本体动作在潜空间保持高余弦相似度。',
      '<strong>2026 Q3–Q4 潜动作生态</strong>：历史对话一并对比了 <code>LAC-WM</code>、<code>H2RB</code> 解耦解码器与 <code>UHAS</code> 虚拟球形变级联 IK。'
    ],
    mechanismsEn: [
      '<strong>Dual Latent Disentanglement</strong>: Routes viewpoint/lighting shifts into a throwaway <code>z_env</code> so <code>z_act</code> stays pure for manipulation.',
      '<strong>Action-Similarity Topology Alignment</strong>: Aligns pairwise motion similarity across embodiments rather than incompatible raw joint dimensions.',
      '<strong>Latent Action Ecosystem</strong>: Studied alongside LAC-WM, H2RB decoupled decoders, and UHAS cascade IK.'
    ],
    takeaway:
      '深刻揭示“自监督 ≠ 跨本体对齐监督”，是理解人类第一视角视频预训练如何真正赋能下游 VLA 的钥匙。',
    takeawayEn:
      'Clarifies why pure self-supervision does not imply cross-embodiment alignment—key for unlocking web-scale human video pretraining.',
    keywords: ['Latent Action', 'z_act / z_env 解耦', '跨本体拓扑对齐', '人类视频预训练'],
    historyNote: '12-17 LeRobot 跨本体对话深度拆解 z_env 数学直觉',
    historyNoteEn: '12-17 deep dive on z_env disentanglement and cross-embodiment alignment',
    links: {
      arxiv: 'https://arxiv.org/abs/2609.19846'
    },
    citation:
      'Action-Similarity Supervision for Cross-Embodiment Latent Action Models. arXiv:2609.19846, Sep 2026.'
  },
  {
    id: 'simlingo-recogdrive',
    short: 'SimLingo / ReCogDrive',
    track: 'vla',
    sources: ['history', 'benchmarked'],
    date: '2025 / 2026-07',
    sortDate: '2026-07-28',
    venue: '站内 VLA 压缩与蒸馏实战基准',
    venueEn: 'In-House VLA Compression & Distillation Study',
    titleEn: 'Multimodal VLA Compression, Logit + Vision Feature KD & ROS2/PyBullet Sim2Real',
    titleZh: '多模态 VLA 压缩与跨模态蒸馏实践：VLM 拆分重组 + 双路 KD 联合微调',
    oneLiner:
      '围绕 SimLingo / ReCogDrive 开展 VLM 权重拆分重组与 Logit KD + 余弦 Vision Feature KD 联合微调，将困惑度由 24.17 降至 7.41，并打通 ROS2 + PyBullet 闭环。',
    oneLinerEn:
      'Hands-on VLM weight restructuring with combined Logit KD + cosine Vision Feature KD around SimLingo / ReCogDrive (PPL 24.17 → 7.41), coupled with a ROS2 + PyBullet Sim2Real loop.',
    problem:
      'VLM 骨干占据 VLA 绝大部分参数与延迟，直接剪枝易破坏跨模态对齐与空间可操作性，且仿真与真机观测分布割裂。',
    problemEn:
      'VLM backbones dominate VLA latency and memory; naive pruning breaks spatial-semantic alignment while sim and real data pipelines remain decoupled.',
    mechanisms: [
      '<strong>VLM 模块边界拆分重组</strong>：按视觉编码器、多模态融合层与输出投影拆分重组，保留对空间几何关键的层并重接 Action Head 共享中间特征。',
      '<strong>双路蒸馏联合优化</strong>：结合温度缩放 KL 散度 <code>L_logit</code> 与余弦对齐 <code>L_vision</code> 联合训练，避免学生只学任务捷径，CE Loss 3.1851 → 2.0031、PPL 24.17 → 7.41。',
      '<strong>ROS2 + PyBullet 虚实闭环</strong>：统一真机轮式底盘遥测与 PyBullet 抓取正负样本语义对齐，为迈向 WAM 打通数据管线。'
    ],
    mechanismsEn: [
      '<strong>Modular VLM Restructuring</strong>: Reorganizes vision encoder and fusion layers to preserve geometric representations before reattaching the Action Head.',
      '<strong>Joint Logit KD + Vision Feature KD</strong>: Combines temperature-scaled KL divergence and cosine visual feature alignment (CE 3.1851 → 2.0031, PPL 24.17 → 7.41).',
      '<strong>ROS2 + PyBullet Data Loop</strong>: Aligns real wheeled-robot telemetry with PyBullet grasping rollouts toward WAM training.'
    ],
    takeaway:
      '站内已有完整技术笔记记录公式与实测收敛曲线，是连接“模型压缩与蒸馏”研究经历与“异构具身芯片部署”的核心桥梁。',
    takeawayEn:
      'Documented in a full blog post on this site, bridging model compression experience directly into heterogeneous embodied hardware deployment.',
    keywords: ['VLA 压缩', 'Logit KD', 'Vision Feature KD', 'ROS2 + PyBullet', '站内笔记'],
    historyNote: '2026-07-28 站内实战技术笔记 · SimLingo / ReCogDrive 蒸馏复盘',
    historyNoteEn: 'Published on Norin Blog (2026-07-28) · Hands-on VLA distillation notes',
    links: {
      noteZh: '/blog/vla-distillation-and-sim2real',
      noteEn: '/en/blog/vla-distillation-and-sim2real'
    },
    citation:
      'Norin. Multimodal VLA Compression, Cross-Modal Knowledge Distillation, and ROS2/PyBullet Sim2Real Notes (SimLingo / ReCogDrive). Jul 2026.'
  },
  {
    id: 'sieve',
    short: 'SIEVE',
    track: 'data_sys',
    sources: ['history'],
    date: '2026-07',
    sortDate: '2026-07-06',
    venue: '华东师大 / 中关村学院等 · arXiv:2607.06442',
    venueEn: 'ECNU / ZGC Academy et al. · arXiv:2607.06442',
    titleEn: 'SIEVE: Structure-Aware Data Selection for Imitation Learning with VLA Models',
    titleZh: '结构感知 VLA 数据精选：按“动作积木 + 过渡接口”去重，50% 数据反超全量',
    oneLiner:
      '将长程演示拆成视觉-运动原语（动作积木）与过渡接口，按边际收益分配配额并在每桶选 Medoid 中心轨迹，仅用 50% 数据与步数反超 100% 全量训练。',
    oneLinerEn:
      'Decomposes demonstrations into visuo-motor primitives and transition interfaces, selecting bucket Medoids so 50% data and steps outperform 100% training.',
    problem:
      '演示数据里 80% 都是重复平移，真正决定成败的“抓取→转腕→插入”过渡衔接段却稀缺；整条打分或随机抽样会破坏结构覆盖。',
    problemEn:
      'Demonstrations are dominated by redundant motions while critical transition segments are rare; uniform sampling wastes compute on duplicates and outliers.',
    mechanisms: [
      '<strong>原语与过渡接口发现</strong>：自动切分聚类出可复用视觉-运动原语及其衔接模式。',
      '<strong>边际收益配额分配 + Medoid 筛选</strong>：压缩高频冗余桶、保底稀缺过渡桶，并在每桶选几何最居中的中心代表轨迹自动甩掉抖动噪点。'
    ],
    mechanismsEn: [
      '<strong>Primitive & Transition Discovery</strong>: Segments episodes into reusable visuo-motor primitives and transition interfaces.',
      '<strong>Diminishing-Returns Allocation + Medoid Selection</strong>: Balances structural coverage while discarding outlier trajectories.'
    ],
    takeaway:
      '历史对话梳理的“数据价值精选”核心方法（与 Stanford/NV CUPID 并列），非常适合算力有限团队高效微调 VLA。',
    takeawayEn:
      'Practical data-selection companion for compute-constrained VLA fine-tuning alongside influence-based pruning (CUPID).',
    keywords: ['数据筛选', '动作原语', 'Medoid 去噪', '50% 反超全量', 'VLA 高效训练'],
    historyNote: '12-17 数据处理 5 大办法对话精读拆解',
    historyNoteEn: '12-17 data curation taxonomy deep dive',
    links: {
      arxiv: 'https://arxiv.org/abs/2607.06442'
    },
    citation:
      'Wu, Yu, Shen, Zhang, Chen et al. SIEVE: Structure-Aware Data Selection for Imitation Learning with VLA Models. arXiv:2607.06442, Jul 2026.'
  },
  {
    id: 'lingbot-vla-v2',
    short: 'LingBot-VLA 2.0',
    track: 'vla',
    sources: ['history', 'benchmarked'],
    date: '2026-07',
    sortDate: '2026-07-05',
    venue: 'Robbyant · arXiv:2607.06403 (开源)',
    venueEn: 'Robbyant · arXiv:2607.06403 (Open-Source)',
    titleEn: 'From Foundation to Application: Improving VLA Models in Practice (LingBot-VLA 2.0)',
    titleZh: '工业级 6.38B 稀疏 MoE VLA：55 维规范槽位与 45% 脏数据硬洗工程',
    oneLiner:
      '面向 20 种异构真机的工业级 VLA 实践：用 55D 固定语义超集槽位 + Loss Mask 统一多本体，并狠砍 45% 脏数据（9 万h → 5 万h）换取稳定混训。',
    oneLinerEn:
      'Industrial 6.38B sparse-MoE VLA across 20 robot embodiments using a 55D canonical slot superset with loss masking and an aggressive 45% dirty-data purge.',
    problem:
      '多构型真机混训易互相覆盖权重，且数万小时遥操作与人类视频混杂大量传感器毛刺、多视角不同步与空录废片。',
    problemEn:
      'Multi-embodiment co-training suffers from representation interference, while tens of thousands of raw teleop/human hours contain severe jitter, desync, and idle noise.',
    mechanisms: [
      '<strong>55 维固定语义超集槽位 + Loss Mask</strong>：定义涵盖双臂、灵巧手与底盘的统一 55 列动作表，各设备按 Schema 映射入座，空槽位补 0 并在算 Loss 时乘 0 掩码隔离梯度。',
      '<strong>双路 45% 极限清洗</strong>：机器人流（9 万h → 5 万h）用加加速度 Jerk Z-score、95% 静止剔除与视频-状态时间戳校验硬洗；人类视频流（2 万h → 1 万h）用 VLM 软洗筛选有效手-物交互。',
      '<strong>稀疏 MoE 与端侧内存墙</strong>：6.38B 参数在云端高效，但暴露出 16GB 边缘统一内存的硬容量边界。'
    ],
    mechanismsEn: [
      '<strong>55D Canonical Action Slots + Loss Mask</strong>: Fixed superset spanning dual arms, dexterous hands, and mobile bases with zero-gradient masking on unused slots.',
      '<strong>45% Dual-Stream Purge</strong>: Filters robot data (90k → 50k h) via jerk Z-score, 95% static check, and sync checks; filters human video (20k → 10k h) via VLM hand-object vetting.',
      '<strong>Edge Memory Boundary</strong>: 6.38B sparse MoE hits the 16 GiB unified memory ceiling on compact edge modules.'
    ],
    takeaway:
      'EmbodiedChipBench L2-2 实测负载：A100 BF16 峰值 14.59 GiB（较 FP32 省电 2.73×），在 Orin NX 16GB 上触发统一内存分配红线，成为边缘部署容量审计的经典案例。',
    takeawayEn:
      'Benchmarked as L2-2 in EmbodiedChipBench: BF16 cuts A100 energy by 2.73× (14.59 GiB peak), while hitting the 16 GiB allocation wall on Orin NX.',
    keywords: ['稀疏 MoE', '55D 语义槽位', 'Loss Mask', 'Jerk 清洗', 'L2-2 实测'],
    historyNote: '12-17 跨本体与清洗精读 + EmbodiedChipBench L2-2 四平台实测',
    historyNoteEn: '12-17 data/embodiment deep dive + EmbodiedChipBench L2-2 benchmark',
    links: {
      arxiv: 'https://arxiv.org/abs/2607.06403',
      code: 'https://github.com/robbyant/lingbot-vla-v2',
      bench: 'https://norin.top/embodied-chip-bench/#record-L2-2'
    },
    citation:
      'Robbyant. From Foundation to Application: Improving VLA Models in Practice (LingBot-VLA 2.0). arXiv:2607.06403, 2026.'
  },
  {
    id: 'flashsac',
    short: 'FlashSAC',
    track: 'wbc',
    sources: ['history'],
    date: '2026-04',
    sortDate: '2026-04-04',
    venue: 'arXiv:2604.04539 · 离策略高维控制',
    venueEn: 'arXiv:2604.04539 · Off-Policy High-DoF RL',
    titleEn: 'FlashSAC: Fast and Stable Off-Policy Reinforcement Learning for High-Dimensional Robot Control',
    titleZh: '高维机器人高速稳定离策略强化学习：打破 PPO 样本效率枷锁',
    oneLiner:
      '针对高维连续控制中 SAC 易发散、吞吐慢的顽疾，通过网络归一化与更新稳定化设计实现高样本效率离策略控制。',
    oneLinerEn:
      'Stabilizes and accelerates off-policy SAC for high-dimensional parallel robot control, challenging PPO sample-efficiency dominance.',
    problem:
      '高维人形与机械臂控制长期受限于低样本效率的 on-policy PPO，而传统 off-policy SAC 在高维并行仿真下极易因 Q 值过估计崩溃。',
    problemEn:
      'On-policy PPO wastes simulation samples in high-dimensional robotics, whereas vanilla off-policy SAC suffers from Q-overestimation and instability.',
    mechanisms: [
      '<strong>高更新比稳定化架构</strong>：针对并行仿真优化网络归一化与 Critic 更新稳定性，大幅压缩训练样本量。',
      '<strong>亚毫秒级端侧足迹</strong>：紧凑策略 MLP 天然适配 500Hz–1kHz 实时控制闭环与并发尾延迟剖析。'
    ],
    mechanismsEn: [
      '<strong>Stabilized High-UTD Off-Policy Design</strong>: Architectural normalization stabilizes Q-learning across massively parallel robot simulators.',
      '<strong>Sub-Millisecond Edge Footprint</strong>: Lightweight policy network ideal for 500Hz–1kHz control loops.'
    ],
    takeaway:
      '项目早期 Tier 4 高频离策略控制与 PCIe 小网络尾延迟剖析的重要参考基线（本地配套 <code>rsl_rl_flashsac</code> 仓库）。',
    takeawayEn:
      'Used in early Tier-4 high-frequency control and PCIe micro-batch tail-latency profiling studies.',
    keywords: ['Off-Policy RL', '高维控制', 'SAC 稳定化', '高频推理'],
    historyNote: '12-19/12-21 主线程早期 Tier 4 基准调研与仓库复现',
    historyNoteEn: '12-19/12-21 Tier-4 RL benchmark investigation',
    links: {
      arxiv: 'https://arxiv.org/abs/2604.04539'
    },
    citation:
      'FlashSAC: Fast and Stable Off-Policy Reinforcement Learning for High-Dimensional Robot Control. arXiv:2604.04539, 2026.'
  },
  {
    id: 'jepa-series',
    short: 'JEPA 系列 (I/V/VL)',
    shortEn: 'JEPA Series (I/V/VL)',
    track: 'world',
    sources: ['history'],
    date: '2023 – 2026.03',
    sortDate: '2026-03-14',
    venue: 'Meta FAIR / Yann LeCun · arXiv:2506.09985 / 2603.14482',
    titleEn: 'JEPA Family: I-JEPA (2301.08243) → V-JEPA 2 (2506.09985) → VL-JEPA (2512.10942) → V-JEPA 2.1 (2603.14482)',
    titleZh: '联合嵌入预测世界模型：放弃像素重构，在抽象隐空间做物理预测与规划',
    oneLiner:
      'Yann LeCun 主导的非生成式世界模型主线——不在像素空间死磕不可预测的高频细节，而在隐空间预测未来表征，在 V-JEPA 2/2.1 打通零样本机器人操作规划。',
    oneLinerEn:
      'Non-generative Joint-Embedding Predictive Architectures that forecast masked/future latents instead of noisy pixels, scaling to zero-shot robot planning in V-JEPA 2 and 2.1.',
    problem:
      '生成式像素重构世界模型被迫预测树叶抖动、光影纹理等无关随机细节，既烧算力又容易在稀疏高噪传感器信号下崩溃。',
    problemEn:
      'Pixel-generative world models waste capacity predicting stochastic textures unrelated to control and break down under sparse or noisy sensory modalities.',
    mechanisms: [
      '<strong>核心哲学（I-JEPA, 2301.08243）</strong>：上下文编码器 + 预测器在<strong>隐特征空间</strong>预测 EMA 目标编码器的遮罩块表示，天然过滤不可预测噪声。',
      '<strong>V-JEPA 2 (2506.09985) &amp; V-JEPA 2.1 (2603.14482)</strong>：互联网视频自监督预训练 + 少量机器人交互轨迹，动作条件预测器配 MPC/CEM 实现零样本真机抓取与导航；2.1 进一步解锁稠密空间特征。',
      '<strong>多模态延伸与具身辐射</strong>：<code>VL-JEPA (2512.10942)</code> 拓至视觉-语言联合嵌入，并直接启发了 <code>LingBot-Touch</code> 的 Tactile-JEPA 与 π₁ 的潜空间物理监督理念。'
    ],
    mechanismsEn: [
      '<strong>Core Paradigm (I-JEPA)</strong>: Predicts EMA target embeddings in latent space rather than raw pixels, filtering stochastic background noise.',
      '<strong>V-JEPA 2 & 2.1</strong>: Scales self-supervised web video + robot trajectories for zero-shot MPC robot manipulation and dense spatial features.',
      '<strong>Cross-Modal Ripple Effect</strong>: Extends to VL-JEPA (2512.10942) and directly inspires LingBot-Touch Tactile-JEPA and implicit WAM supervision.'
    ],
    takeaway:
      '理解当代具身表征与 WAM 的必读底座：清晰对照显式 MPC 世界模型（V-JEPA 2 测试期搜索）与隐式世界模型（π₁ 训练期联合流匹配、推理期一步直出）。',
    takeawayEn:
      'Core foundation for modern WAMs, contrasting test-time MPC search (V-JEPA 2) against train-time implicit world modeling (π₁).',
    keywords: ['JEPA', 'V-JEPA 2 / 2.1', 'VL-JEPA', '非生成式世界模型', '零样本 MPC 规划'],
    historyNote: '本轮指定 + 12-17 潜空间讨论 + π₁ 笔记与 LingBot-Touch 核心参照',
    historyNoteEn: 'Spotlight + 12-17 latent action notes + referenced in π₁ & LingBot-Touch',
    links: {
      arxiv: 'https://arxiv.org/abs/2506.09985',
      project: 'https://arxiv.org/abs/2603.14482'
    },
    citation:
      'Assran, Bardes, LeCun et al. I-JEPA (2301.08243), V-JEPA 2 (2506.09985), VL-JEPA (2512.10942), V-JEPA 2.1 (2603.14482).'
  },
  {
    id: 'xl-vla',
    short: 'XL-VLA (DexLatent)',
    track: 'dex',
    sources: ['history'],
    date: '2026-03',
    sortDate: '2026-03-10',
    venue: 'UC Berkeley + UCSD · CVPR 2026 Highlight (arXiv:2603.10158)',
    titleEn: 'Cross-Hand Latent Representation for Vision-Language-Action Models',
    titleZh: '跨灵巧手统一隐动作空间：多头 VAE + 可微正运动学重定向',
    oneLiner:
      '为异构多指灵巧手（Ability / Inspire / X-Hand1 / Paxini）学习构型无关的共享隐动作空间，直接即插即用进标准 VLA 底座。',
    oneLinerEn:
      'Learns an embodiment-invariant latent action space across diverse multi-finger hands via a multi-headed VAE + differentiable FK retargeting, pluggable into standard VLAs.',
    problem:
      '每款灵巧手自由度、连杆尺寸与关节定义各不相同，直接预测原始关节角使数据无法跨手共享，换一只手就得重训整个 VLA。',
    problemEn:
      'Heterogeneous dexterous hands have incompatible DoFs and joint definitions, preventing multi-hand data pooling in raw joint space.',
    mechanisms: [
      '<strong>多头 VAE 翻译层</strong>：每款手配备轻量专属编码器 E_h 与解码器 D_h 映射至共享隐空间 z；主干 VLA（如 π₀）只在 z 空间预测动作块，接入新手只需训轻翻译器。',
      '<strong>三重联合损失（L₁ + L₂ + L₃）</strong>：<code>L₁</code> 关节 MSE 重构保精度；<code>L₂</code> 借<strong>可微正运动学（Differentiable FK）</strong>将同一 z 解码到不同手的笛卡尔指尖位置/距离对齐；<code>L₃</code> KL 散度正则平滑隐流形。',
      '<strong>跨手数据池化增益</strong>：汇集多款灵巧手演示混训后，在精细操作任务上显著优于原始关节空间 VLA。'
    ],
    mechanismsEn: [
      '<strong>Multi-Headed VAE Translators</strong>: Lightweight per-hand encoders/decoders map into a shared latent space z consumed directly by a standard VLA backbone.',
      '<strong>Three-Term Loss (L₁ + L₂ + L₃)</strong>: Joint MSE reconstruction (L₁), differentiable FK Cartesian fingertip retargeting alignment (L₂), and Gaussian KL regularization (L₃).',
      '<strong>Cross-Hand Scaling</strong>: Enables pooling heterogeneous dexterous datasets with consistent gains over raw-joint VLAs.'
    ],
    takeaway:
      '打通“灵巧手 + VLA”最优雅的运动学接口之一；局限在于目前主要对齐几何姿态，尚未融合接触力/阻抗信息——与 FACT、LingBot-Touch 天然互补。',
    takeawayEn:
      'Cleanest kinematic interface for dexterous VLAs; naturally pairs with FACT/LingBot-Touch to add force and tactile compliance.',
    keywords: ['灵巧手 VLA', '多头 VAE', '可微 FK 重定向', '跨构型', 'CVPR 2026 Highlight'],
    historyNote: '2026-12-24 重点拆解（含三项损失公式）+ 12-17 跨本体表初涉',
    historyNoteEn: '2026-12-24 deep dive on multi-head VAE losses + 12-17 cross-embodiment survey',
    links: {
      arxiv: 'https://arxiv.org/abs/2603.10158',
      code: 'https://github.com/EmptyBlueBox/DexLatent'
    },
    citation:
      'Jiang, Liang, Ye, Abbeel, Wang, Zou et al. Cross-Hand Latent Representation for Vision-Language-Action Models (XL-VLA). CVPR 2026 Highlight, arXiv:2603.10158.'
  },
  {
    id: 'vggt',
    short: 'VGGT (含 SLAM 2.0 / eVGGT)',
    shortEn: 'VGGT (w/ SLAM 2.0 & eVGGT)',
    track: 'vision',
    sources: ['history', 'benchmarked'],
    date: '2025-03 → 2026-01',
    sortDate: '2026-01-19',
    venue: 'Meta AI + Oxford VGG · CVPR 2025 Best Paper (arXiv:2503.11651)',
    titleEn: 'VGGT: Visual Geometry Grounded Transformer (with eVGGT & VGGT-SLAM 2.0)',
    titleZh: '前馈 3D 几何基础大模型：单次前向统一输出相机、深度、点云与追踪',
    oneLiner:
      '抛弃耗时迭代式 COLMAP，1B 纯 Transformer 一次吞入 1 到数百张图联合回归相机外参、深度、3D 点图与点追踪；衍生出蒸馏版 eVGGT 与在线 VGGT-SLAM 2.0。',
    oneLinerEn:
      'Feed-forward 1B Transformer predicting camera poses, depth, 3D point maps, and point tracks in one pass; extended to real-time eVGGT and online VGGT-SLAM 2.0.',
    problem:
      '传统三维重建（SfM/SLAM）与深度估计流程割裂且需慢速迭代优化，难以直接为具身策略提供端到端全局 3D 几何先验。',
    problemEn:
      'Classical SfM/SLAM and monocular depth pipelines are fragmented and iterative, resisting tight end-to-end integration with robot policies.',
    mechanisms: [
      '<strong>交替帧内/全局注意力（Alternating-Attention）</strong>：1B 纯前馈 Transformer 交替执行单帧局部注意力与跨帧全局注意力，秒级同时输出相机、深度、点云与追踪。',
      '<strong>具身实时化演进（对应 VGG2/VGGT 线）</strong>：<code>eVGGT (arXiv:2509.15880)</code> 蒸馏提速 9×、瘦身 5× 接入操作策略；<code>VGGT-SLAM 2.0 (arXiv:2601.19887)</code> 解决 15-DOF 漂移并在 Jetson Thor 跑通在线稠密建图；<code>VGGT-DP (arXiv:2509.18778)</code> 借帧级 Token 复用加速扩散策略。',
      '<strong>边缘部署代价</strong>：大全局注意力带来显著激活显存与算力开销，贴近 16GB 边缘模组容量红线。'
    ],
    mechanismsEn: [
      '<strong>Alternating Frame/Global Attention</strong>: Unified feed-forward 1B backbone jointly predicts camera parameters, depth, point maps, and 3D tracks.',
      '<strong>2025–2026 Robotics Extensions</strong>: eVGGT (9× faster distilled encoder), VGGT-SLAM 2.0 (online dense SLAM on Jetson Thor), and VGGT-DP (token-reused diffusion policy).',
      '<strong>Edge Memory Profile</strong>: Heavy global attention pushes 16 GB edge modules to their memory ceiling.'
    ],
    takeaway:
      'EmbodiedChipBench L1-2 核心实测模型：HiRoom 30 景 Pose <strong>AUC@30 = 88.04%</strong>（A100）与 <strong>87.98%</strong>（Orin NX 16GB，VmHWM 14.42 GiB），与原文 88.2% 精确对齐。（注：你提到的 VGG2 已按历史精读的 VGGT + 演进版 VGGT-SLAM 2.0 / eVGGT 归档）',
    takeawayEn:
      'Benchmarked as L1-2 in EmbodiedChipBench: HiRoom Pose AUC@30 88.04% (A100) and 87.98% (Orin NX 16GB, 14.42 GiB VmHWM), matching the paper 88.2%.',
    keywords: ['CVPR 2025 Best Paper', '3D 几何基础模型', 'VGGT-SLAM 2.0', 'eVGGT', 'L1-2 实测'],
    historyNote: '本轮指定（VGG2→VGGT 演进）+ 12-16 三维感知精读 + EmbodiedChipBench L1-2 实测',
    historyNoteEn: 'Spotlight (VGG2/VGGT line) + 12-16 3D vision deep dive + L1-2 benchmark',
    links: {
      arxiv: 'https://arxiv.org/abs/2503.11651',
      code: 'https://github.com/facebookresearch/vggt',
      project: 'https://vgg-t.github.io/',
      bench: 'https://norin.top/embodied-chip-bench/#record-L1-2'
    },
    citation:
      'Wang et al. VGGT: Visual Geometry Grounded Transformer. CVPR 2025 Best Paper (arXiv:2503.11651); eVGGT (2509.15880); VGGT-SLAM 2.0 (2601.19887).'
  },
  {
    id: 'fast-foundationstereo',
    short: 'Fast-FoundationStereo',
    track: 'vision',
    sources: ['history', 'benchmarked'],
    date: '2025-12',
    sortDate: '2025-12-11',
    venue: 'NVIDIA Research · CVPR 2026 (arXiv:2512.11130)',
    titleEn: 'Fast-FoundationStereo: Real-Time Zero-Shot Stereo Matching',
    titleZh: '实时零样本双目立体匹配：蒸馏 + NAS + 剪枝压缩 3D 代价体',
    oneLiner:
      '借知识蒸馏（EdgeNeXt 14.6M 学生主干）、NAS 与结构化剪枝将重型零样本双目基座压进边缘实时预算，实现跨芯片数值零漂移度量深度。',
    oneLinerEn:
      'Compresses FoundationStereo into a real-time 14.6M EdgeNeXt student via distillation, NAS, and structured pruning for zero-shot metric stereo depth.',
    problem:
      '零样本双目基础模型泛化极强，但混合主干与 3D 代价体迭代开销过大，无法直接满足机器人 30Hz+ 实时感知周期。',
    problemEn:
      'Foundation stereo backbones generalize zero-shot across domains but exceed real-time edge latency budgets due to heavy 3D cost volumes.',
    mechanisms: [
      '<strong>三管齐下模型压缩</strong>：蒸馏重型教师主干进轻量 EdgeNeXt（导出 ONNX 约 14.6M 参数），结合 NAS 与结构化剪枝大幅瘦身 3D 代价体。',
      '<strong>高效迭代细化</strong>：保留相关金字塔 + 轻量 ConvGRU 视差迭代，兼顾弱纹理/反光精度与实时帧率。',
      '<strong>Amdahl 算子瓶颈实证</strong>：在本站算子拆解中实现局部算子提速 30.13× 但整网仅快 1.27×，直观刻画端侧内存与长尾开销。'
    ],
    mechanismsEn: [
      '<strong>Distillation + NAS + Pruning</strong>: Distills the heavy hybrid teacher into a 14.6M EdgeNeXt student with pruned 3D cost volumes.',
      '<strong>Iterative Disparity Refinement</strong>: Preserves correlation pyramid + lightweight ConvGRU refinement for zero-shot robustness.',
      '<strong>Operator Amdahl Case Study</strong>: 30.13× kernel speedup yields 1.27× end-to-end gain in our EmbodiedChipBench operator breakdown.'
    ],
    takeaway:
      'EmbodiedChipBench L1-1 核心负载（ETH3D 27 景 A100 0.1927 px vs K3 0.1926 px 数值等价），亦是本站 AGX 视觉与 SONIC 并发干扰实验的视觉源。',
    takeawayEn:
      'Benchmarked as L1-1 in EmbodiedChipBench (ETH3D ΔEPE 0.0001 px between A100 and K3) and used as the vision stressor in AGX concurrency tests.',
    keywords: ['双目深度', 'EdgeNeXt 蒸馏', 'NAS 剪枝', '算子瓶颈', 'L1-1 实测'],
    historyNote: '12-16 三维空间感知精读 + EmbodiedChipBench L1-1 与算子剖析负载',
    historyNoteEn: '12-16 3D perception breakdown + EmbodiedChipBench L1-1 benchmark',
    links: {
      arxiv: 'https://arxiv.org/abs/2512.11130',
      project: 'https://nvlabs.github.io/Fast-FoundationStereo/',
      bench: 'https://norin.top/embodied-chip-bench/#sec-operators'
    },
    citation:
      'Wen, Dewan, Birchfield. Fast-FoundationStereo: Real-Time Zero-Shot Stereo Matching. CVPR 2026, arXiv:2512.11130.'
  },
  {
    id: 'depth-anything-3',
    short: 'Depth Anything 3 (DA3)',
    track: 'vision',
    sources: ['history', 'benchmarked'],
    date: '2025-11',
    sortDate: '2025-11-10',
    venue: 'ByteDance Seed · arXiv:2511.10647',
    titleEn: 'Depth Anything 3: Recovering the Visual Space from Any Views',
    titleZh: '任意视角统一 3D 视觉空间恢复：极简轻量的单/多目深度与位姿估计',
    oneLiner:
      '以极简“深度 + 射线图”统一输出表征从任意视角恢复一致 3D 空间，DA3-BASE 仅 0.54 GB 即可在边缘端稳健估计深度与相机位姿。',
    oneLinerEn:
      'Unified minimal Depth-Ray representation recovering 3D geometry from arbitrary view counts; DA3-BASE weighs only 0.54 GB for compact edge deployment.',
    problem:
      '单目深度缺全局尺度一致性，而 1B 级多目几何大模型（VGGT）在边缘模组上过重，需要体积、速度与多视角几何兼顾的轻量底座。',
    problemEn:
      'Monocular estimators lack cross-view consistency while 1B multi-view transformers strain compact edge GPUs.',
    mechanisms: [
      '<strong>极简 Depth-Ray 统一表征</strong>：用最小化的深度与相机射线输出统一单图、多图及带位姿输入，免除冗余多头设计。',
      '<strong>轻量高效部署（0.54 GB）</strong>：依托大规模合成+真实几何蒸馏压缩体积，成为边缘 25W 模组上最均衡的 3D 视觉候选。'
    ],
    mechanismsEn: [
      '<strong>Minimal Depth-Ray Output</strong>: Unifies single-view, multi-view, and posed estimation under one lean Transformer head.',
      '<strong>Compact 0.54 GB Footprint</strong>: Strong accuracy-per-joule tradeoff on 25W edge SoCs.'
    ],
    takeaway:
      'EmbodiedChipBench L1-3 实测模型：HiRoom 30 景 Pose <strong>AUC@30 = 83.25%</strong>（A100）与 <strong>83.21%</strong>（Orin NX，P50 2.90s / 78.0J），与原文 83.2% 小数点重合。',
    takeawayEn:
      'Benchmarked as L1-3 in EmbodiedChipBench: HiRoom Pose AUC@30 83.25% (A100) and 83.21% (Orin NX, 2.90s P50), aligning with the paper 83.2%.',
    keywords: ['单/多目 3D', '0.54GB 轻量', 'Depth-Ray', 'HiRoom 83.25%', 'L1-3 实测'],
    historyNote: '12-16 三维空间感知精读 + EmbodiedChipBench L1-3 四平台实测',
    historyNoteEn: '12-16 3D perception breakdown + EmbodiedChipBench L1-3 benchmark',
    links: {
      arxiv: 'https://arxiv.org/abs/2511.10647',
      code: 'https://github.com/ByteDance-Seed/Depth-Anything-3',
      bench: 'https://norin.top/embodied-chip-bench/#record-L1-3'
    },
    citation:
      'ByteDance Seed. Depth Anything 3: Recovering the Visual Space from Any Views. arXiv:2511.10647, Nov 2025.'
  },
  {
    id: 'sonic',
    short: 'SONIC (GEAR-SONIC)',
    track: 'wbc',
    sources: ['history', 'benchmarked'],
    date: '2025-11',
    sortDate: '2025-11-07',
    venue: 'NVIDIA GEAR · Science Robotics / arXiv:2511.07820',
    titleEn: 'SONIC: Supersizing Motion Tracking for Natural Humanoid Whole-Body Control',
    titleZh: '规模化人形全身行为基础模型：42M 参数与 700 小时动捕先验',
    oneLiner:
      '将动作跟踪作为基础预训练任务，三向拉满模型（42M）、动捕数据（700h+ / 1 亿帧）与算力（2.1 万 GPUh），是学术界最接近 Figure Helix 02 S0 的大一统基座。',
    oneLinerEn:
      'Scales humanoid motion tracking to 42M parameters, 700h+ mocap, and 21k GPU-hours, serving as an open-ecosystem S0 behavior prior.',
    problem:
      '任务特定 RL 控制器需要为每种动作手调复杂奖励函数，难以在单个策略内自然统一行走、蹲起、舞蹈与操作过渡。',
    problemEn:
      'Task-specific RL demands brittle reward engineering and fails to unify natural locomotion, agility, and manipulation in one policy.',
    mechanisms: [
      '<strong>三维度 Scaling 范式</strong>：用大规模无模型 PPO 在海量动作库上训练通用运动先验，零手工奖励工程涌现拟人步态与全身协调。',
      '<strong>编解码解耦接口</strong>：参考动作编码器 + 50Hz 实时状态解码器，可直接对接 Isaac Lab / GR00T-WBC、VR 遥操与上层 VLA。',
      '<strong>高增益刚性跟踪特性</strong>：SONIC v1.1（K_p ≈ 99）卡点锐利精准，但在爆发转身失稳或视觉并发长尾超时下更容易刚性倾覆。'
    ],
    mechanismsEn: [
      '<strong>Three-Axis Scaling</strong>: Model-free PPO scaled over 100M+ mocap frames learns natural human priors without bespoke rewards.',
      '<strong>Encoder-Decoder Interface</strong>: Cleanly plugs into GR00T-WBC, kinematic planners, VR teleoperation, and upstream VLAs.',
      '<strong>High-Gain Tracking Profile</strong>: Crisp tracking (K_p ≈ 99) but higher sensitivity to concurrency deadline misses than compliant low-gain policies.'
    ],
    takeaway:
      'EmbodiedChipBench L4-1 核心负载：四平台 13/13 动捕全完赛（K3 借 IME2 达 11.98 ms / 83.5 Hz），并作为 AGX 视觉并发与 1,440 次超时窗口干预的核心实验对象。',
    takeawayEn:
      'Benchmarked as L4-1 in EmbodiedChipBench across all 4 chips (13/13 clips; 83.5 Hz on K3 via IME2) and central to our AGX concurrency/deadline studies.',
    keywords: ['S0 基座', '42M 人形先验', '无模型 PPO', 'GR00T-WBC', 'L4-1 实测'],
    historyNote: '12-16 对比 SuperMimic + EmbodiedChipBench L4-1 & 并发实验核心负载',
    historyNoteEn: '12-16 SuperMimic comparison + EmbodiedChipBench L4-1 & concurrency workload',
    links: {
      arxiv: 'https://arxiv.org/abs/2511.07820',
      code: 'https://github.com/NVlabs/GR00T-WholeBodyControl',
      bench: 'https://norin.top/embodied-chip-bench/#sec-sonic'
    },
    citation:
      'NVIDIA GEAR. SONIC: Supersizing Motion Tracking for Natural Humanoid Whole-Body Control. arXiv:2511.07820, 2025.'
  },
  {
    id: 'dreamer-series',
    short: 'Dreamer 系列 (v1→4)',
    shortEn: 'Dreamer Series (v1→4)',
    track: 'world',
    sources: ['history'],
    date: '2019 – 2025.09',
    sortDate: '2025-09-24',
    venue: 'Danijar Hafner et al. · Nature 2025 (v3) / arXiv:2509.24527 (v4)',
    titleEn: 'Dreamer Series: V1 (1912.01603) → V2 (2010.02193) → V3 (2301.04104, Nature) → Dreamer 4 (2509.24527)',
    titleZh: '隐空间想象世界模型代际全谱系：从连续 RSSM 到可扩展交互世界模型',
    oneLiner:
      'Model-Based RL 教科书级主线——在学到的隐空间世界模型里做“梦中想象 rollout”并回传梯度训策略，跨越 6 年从单游戏演进到可扩展世界模型。',
    oneLinerEn:
      'Foundational Model-Based RL lineage evolving from continuous RSSM (v1) and discrete latents (v2) to fixed-hyperparameter mastery (v3, Nature 2025) and scalable world models (Dreamer 4).',
    problem:
      '真实物理/复杂环境交互代价极高，如何让智能体学会紧凑环境模拟器并在想象中高效优化长程策略，同时跨悬殊数值量纲免调参稳定训练？',
    problemEn:
      'Real-world rollouts are expensive; agents need accurate learned dynamics simulators that support long-horizon imagination across diverse reward scales without per-domain tuning.',
    mechanisms: [
      '<strong>V1 (1912.01603) → V2 (2010.02193)</strong>：V1 用连续隐状态 RSSM 回传想象梯度；V2 改用<strong>离散分类隐变量 + 直通估计</strong>，消除模糊预测并在 Atari 视觉控制首超人类。',
      '<strong>DreamerV3 (2301.04104, Nature 2025)</strong>：引入 <code>symlog</code> 变换、双热分箱奖励预测、自由比特 KL 平衡与百分位回报归一化，<strong>一套固定超参通吃 150+ 领域</strong>（首次免人类数据在 Minecraft 挖出钻石）。',
      '<strong>Dreamer 4 (arXiv:2509.24527)</strong>：迈向 <strong>Scalable World Models</strong>，全面升级世界模型容量与架构，直接在可扩展交互世界模型内部训练通用智能体。'
    ],
    mechanismsEn: [
      '<strong>V1 → V2</strong>: Continuous RSSM latent imagination followed by categorical discrete latents with straight-through gradients.',
      '<strong>DreamerV3 (Nature 2025)</strong>: Symlog predictions, two-hot reward bins, free-bits KL balancing, and percentile return scaling conquer 150+ tasks with one hyperparameter set.',
      '<strong>Dreamer 4 (arXiv:2509.24527)</strong>: Scales world-model architecture and capacity to train capable agents directly inside scalable interactive world models.'
    ],
    takeaway:
      '历史对话中重点将其与 SuperMimic 对照：隐空间 + 神经预测奖励在 12.9 万条 29-DoF 人形高动态库上易产生“物理幻觉”，而 SuperMimic 改回显式物理观测空间 + 解析奖励才在人形 Sim2Real 击败 PPO。',
    takeawayEn:
      'Contrasted closely with SuperMimic in our notes: abstract latent spaces with learned rewards hallucinate on 129k agile humanoid clips, whereas explicit observation-space surrogates succeed.',
    keywords: ['Model-Based RL', 'RSSM 隐空间想象', 'DreamerV3 Nature', 'Dreamer 4', 'symlog'],
    historyNote: '本轮指定 + 12-14 SuperMimic 线程深度对照 Dreamer 隐空间幻觉边界',
    historyNoteEn: 'Spotlight + 12-14 SuperMimic discussion contrasting latent vs explicit surrogates',
    links: {
      arxiv: 'https://arxiv.org/abs/2509.24527',
      project: 'https://arxiv.org/abs/2301.04104'
    },
    citation:
      'Hafner et al. DreamerV1 (1912.01603), DreamerV2 (2010.02193), DreamerV3 (Nature 2025, 2301.04104), Dreamer 4 (2509.24527).'
  },
  {
    id: 'groot-series',
    short: 'GR00T N1 & Dreams',
    track: 'vla',
    sources: ['history'],
    date: '2025-03 / 2025-05',
    sortDate: '2025-05-12',
    venue: 'NVIDIA GEAR Lab · arXiv:2503.14734 & 2505.12705',
    titleEn: 'GR00T N1 & GR00T-Dreams: Open Humanoid Foundation Model and Neural Trajectories',
    titleZh: '人形双系统基础模型与神经轨迹合成：本体路由 MLP + 视频做梦反推动作',
    oneLiner:
      'GR00T N1 用共享 DiT 主干 + 本体路由 MLP 转接头实现跨人形迁移；GR00T-Dreams 用 Cosmos 视频模型“做梦”再经逆动力学模型（IDM）批量提取神经轨迹。',
    oneLinerEn:
      'GR00T N1 pairs a shared DiT backbone with embodiment-routed MLP adapters; GR00T-Dreams synthesizes Cosmos rollouts and extracts action labels via an Inverse Dynamics Model (IDM).',
    problem:
      '不同人形构型自由度迥异导致小数据微调主干易过拟合，且真机遥操作采集海量多技能轨迹成本居高不下。',
    problemEn:
      'Cross-humanoid fine-tuning easily overfits large action backbones on small datasets, while real-world teleoperation scales poorly.',
    mechanisms: [
      '<strong>双系统 + 本体路由转接头（GR00T N1）</strong>：内层 DiT 在抽象隐空间共享通用运动韵律，外层为每个新本体挂轻量 State/Action MLP 转接头（“多国电源插头”）。',
      '<strong>视频做梦 + Critic 质检（GR00T-Dreams）</strong>：微调 Cosmos 视频世界模型生成新任务合成视频，再由 Cosmos Reason 过滤物理合理性（≥4/5 分）。',
      '<strong>IDM 反推神经轨迹</strong>：逆动力学模型看合成视频相邻帧 <code>(o_t, o_{t+1})</code> 反推动作标签，批量造出虚拟训练轨迹并与 Isaac Lab 在线 RL 联动。'
    ],
    mechanismsEn: [
      '<strong>Dual-System + Embodiment MLP Adapters</strong>: Shared DiT captures universal motion priors while lightweight per-robot MLP adapters absorb kinematic differences.',
      '<strong>Cosmos Video Dreaming & Critic Filtering</strong>: Generates synthetic rollouts filtered by Cosmos Reason for physical plausibility.',
      '<strong>IDM Neural Trajectories</strong>: An Inverse Dynamics Model infers action labels from adjacent generated frames, complementing Isaac Lab online Sim2Real RL.'
    ],
    takeaway:
      '与 Physical Intelligence 的真机离线优势条件化（RECAP）构成 2026 年 Flow-RL 的双峰范式，工业界“用算力换人工遥操”的典型代表。',
    takeawayEn:
      'Forms the simulation-heavy counterpart to Physical Intelligence RECAP offline RL, demonstrating compute-for-teleop scaling.',
    keywords: ['GR00T', '本体路由 MLP', 'Cosmos', 'IDM 逆动力学', '神经轨迹'],
    historyNote: '12-17 跨本体与神经轨迹对话精读 + π₁ 笔记对照引用',
    historyNoteEn: '12-17 cross-embodiment deep dive + cited in the π₁ blog post',
    links: {
      arxiv: 'https://arxiv.org/abs/2503.14734',
      code: 'https://github.com/NVIDIA/Isaac-GR00T'
    },
    citation:
      'NVIDIA GEAR Lab. GR00T N1 (arXiv:2503.14734) & GR00T-Dreams (arXiv:2505.12705), 2025.'
  },
  {
    id: 'pi05',
    short: 'π₀.₅ (含 π₀ / FAST)',
    shortEn: 'π₀.₅ (with π₀ / FAST)',
    track: 'vla',
    sources: ['history', 'benchmarked'],
    date: '2025-04',
    sortDate: '2025-04-16',
    venue: 'Physical Intelligence · arXiv:2504.16054 (openpi 开源)',
    venueEn: 'Physical Intelligence · arXiv:2504.16054 (openpi Open-Source)',
    titleEn: 'π₀.₅: a Vision-Language-Action Model with Open-World Generalization',
    titleZh: '开放世界泛化 VLA：知识隔离 + 异构协同训练与流匹配动作专家',
    oneLiner:
      '以 3.62B 稠密流匹配 + 知识隔离（Knowledge Insulation）将机器人策略泛化到全新未见家庭环境，配套 openpi 开源栈成为行业标准微调基线。',
    oneLinerEn:
      '3.62B dense Flow Matching VLA with Knowledge Insulation and heterogeneous co-training for unseen homes; open-sourced via openpi as the community standard.',
    problem:
      '早期 VLA 在实验室见过的桌面尚可工作，一旦迁入全新家庭面对未见物体布局和长程指令时泛化剧烈退化，且连续动作微调易冲毁 VLM 原有语义先验。',
    problemEn:
      'Early VLAs struggle to generalize to completely unseen homes, and continuous action fine-tuning frequently degrades pretrained VLM semantic representations.',
    mechanisms: [
      '<strong>异构数据协同训练 + 知识隔离</strong>：联合多机器人移动操作、静态桌面、高层子任务预测与网页图文数据，借 Knowledge Insulation 保护预训练语义不被动作梯度洗掉。',
      '<strong>流匹配动作块与微调配方</strong>：沿用 π₀ (arXiv:2410.24164) 的 50Hz 流匹配头，强调 <code>q01/q99</code> 分位数归一化与 Beta 偏置采样以抵御遥操尖峰噪声。',
      '<strong>离散动作分词支线（FAST, arXiv:2501.09747）</strong>：同团队以 DCT 频域压缩 + BPE 将动作块压成紧凑离散 Token，自回归训练提速 5×，直接启发 Ora 等离散 VLA。'
    ],
    mechanismsEn: [
      '<strong>Heterogeneous Co-Training & Knowledge Insulation</strong>: Combines mobile manipulation, static tabletop, subtask prediction, and web VQA while insulating VLM priors.',
      '<strong>Flow Matching Action Chunking</strong>: Extends π₀ (arXiv:2410.24164) with q01/q99 quantile normalization and Beta-biased denoising schedules.',
      '<strong>FAST Tokenization Companion (arXiv:2501.09747)</strong>: DCT + BPE frequency-space tokenization speeds up autoregressive VLA training by 5×.'
    ],
    takeaway:
      'EmbodiedChipBench L2-3 实测模型：Orin NX 16GB（BF16 峰值 8.55 GiB / VmHWM 13.51 GiB）与 A100 上 LIBERO 四套件均跑出 <strong>91.25%</strong> 闭环成功率（n=5 滚动重规划 libero_10 达 100%）。',
    takeawayEn:
      'Benchmarked as L2-3 in EmbodiedChipBench: achieves 91.25% LIBERO closed-loop success on both A100 and Orin NX 16GB (8.55 GiB BF16 peak; 100% on libero_10 with n=5 replanning).',
    keywords: ['Flow Matching', 'Knowledge Insulation', 'openpi', 'FAST 分词', 'LIBERO 91.25%', 'L2-3 实测'],
    historyNote: '本轮指定 + 12-17 VLA 全链路微调指南 + EmbodiedChipBench L2-3 四平台实测',
    historyNoteEn: 'Spotlight + 12-17 VLA fine-tuning pipeline + EmbodiedChipBench L2-3 benchmark',
    links: {
      arxiv: 'https://arxiv.org/abs/2504.16054',
      code: 'https://github.com/Physical-Intelligence/openpi',
      bench: 'https://norin.top/embodied-chip-bench/#record-L2-3'
    },
    citation:
      'Physical Intelligence et al. π₀.₅: a Vision-Language-Action Model with Open-World Generalization. arXiv:2504.16054, 2025.'
  },
  {
    id: 'oscbf',
    short: 'OSCBF',
    track: 'wbc',
    sources: ['history', 'benchmarked'],
    date: '2025-03',
    sortDate: '2025-03-06',
    venue: 'Stanford ASL · IROS 2025 (arXiv:2503.06736)',
    titleEn: 'OSCBF: Operational Space Control Barrier Functions for Safe Manipulation',
    titleZh: '1kHz 动力学闭环安全控制屏障函数：将 2,061 次安全违约清零',
    oneLiner:
      '把控制屏障函数（CBF）与操作空间动力学控制（OSC）融进实时 QP，在 168–400+ 动态约束下以亚毫秒周期保证零碰撞、零超限。',
    oneLinerEn:
      'Couples Operational Space Control with Control Barrier Function QPs at >1 kHz across 168–400+ constraints, cutting PyBullet safety violations from 2,061 to 0.',
    problem:
      '上层 VLA 或云端规划器输出的末端目标缺乏物理硬安全保证，在多障碍物、自碰撞与关节限位密集区极易碰撞损坏。',
    problemEn:
      'Upstream VLA and planner targets provide no hard safety guarantees around dense obstacles, self-collisions, or joint limits.',
    mechanisms: [
      '<strong>操作空间动力学 CBF-QP</strong>：把球形障碍物、自碰撞、工作空间边界与关节限位直接编码为线性安全不等式，实时求最小修正力矩。',
      '<strong>硬实时安全兜底</strong>：EPYC 实测单步 0.272 ms（&gt;1 kHz），Franka Panda PyBullet 2,400 步闭环将安全违约从 <strong>2,061 步清零至 0 步</strong>。'
    ],
    mechanismsEn: [
      '<strong>Operational-Space CBF-QP</strong>: Encodes obstacle avoidance, self-collision, workspace bounds, and joint limits as real-time linear safety inequalities.',
      '<strong>1 kHz Safety Guardrail</strong>: Runs in 0.272 ms on EPYC, reducing 2,400-step PyBullet violations from 2,061 to 0.'
    ],
    takeaway:
      'EmbodiedChipBench L3-3 实测负载；印证即使大脑模型再强，底层 1kHz 确定性安全护栏依然是物理部署的最后一道刚需防线。',
    takeawayEn:
      'Benchmarked as L3-3 in EmbodiedChipBench; illustrates why deterministic 1 kHz safety filters remain indispensable beneath frontier VLAs.',
    keywords: ['CBF-QP', '操作空间安全', '1kHz 闭环', '零违约', 'L3-3 实测'],
    historyNote: '12-21 主线程与 EmbodiedChipBench L3-3 四平台实测',
    historyNoteEn: '12-21 main thread & EmbodiedChipBench L3-3 evaluation',
    links: {
      arxiv: 'https://arxiv.org/abs/2503.06736',
      code: 'https://github.com/StanfordASL/oscbf',
      bench: 'https://norin.top/embodied-chip-bench/#record-L3-3'
    },
    citation:
      'Stanford ASL. OSCBF: Operational Space Control Barrier Functions for Safe Manipulation. IROS 2025, arXiv:2503.06736.'
  },
  {
    id: 'openvla',
    short: 'OpenVLA & OFT',
    track: 'vla',
    subtrack: 'ora-like',
    sources: ['history'],
    date: '2024-06 / 2025-02',
    sortDate: '2025-02-19',
    venue: 'Stanford + UC Berkeley · CoRL 2024 (arXiv:2406.09246 / 2502.19645)',
    titleEn: 'OpenVLA: An Open-Source Vision-Language-Action Model (and OpenVLA-OFT)',
    titleZh: '开源 7B VLA 里程碑与 OFT 优化微调：离散动作基座与数据清洗铁律',
    oneLiner:
      '首个广泛落地的 7B 开源 VLA 底座；官方 LIBERO 清洗脚本确立双条件 no-op 过滤铁律，后续 OFT 引入并行解码与连续动作块再提近 20 个点。',
    oneLinerEn:
      'Landmark open-weight 7B VLA trained on OXE; established dual-condition no-op filtering, while OpenVLA-OFT added parallel decoding and continuous action chunks (+~20 pts on LIBERO).',
    problem:
      '早期闭源 VLA 无法复现微调；单步离散自回归在高频操作中吞吐低，且人类演示里的静止发呆帧会诱发推理期半空冻死（Policy Freezing）。',
    problemEn:
      'Early proprietary VLAs were inaccessible; single-step autoregressive binning suffered from low throughput and policy freezing caused by idle teleop frames.',
    mechanisms: [
      '<strong>Prismatic-7B + OXE 预训练</strong>：融合 DINOv2 + SigLIP 双视觉编码器与 Llama-2 7B，在 97 万条 Open X-Embodiment 轨迹上将 7-DoF 动作量化为 256 个离散分箱 Token。',
      '<strong>教科书级硬洗规则（<code>regenerate_libero_dataset.py</code>）</strong>：双条件 <code>is_noop</code> 过滤（末端位移趋 0 且夹爪状态不变才裁，防止误删闭合关键帧）+ 失败局硬剔除。',
      '<strong>OpenVLA-OFT (arXiv:2502.19645)</strong>：改为并行解码 + 连续动作块 + L1 回归，推理吞吐提升数十倍并在 LIBERO 显著拉高闭环成功率。'
    ],
    mechanismsEn: [
      '<strong>Prismatic-7B on OXE</strong>: Pairs DINOv2 + SigLIP with Llama-2 7B over 970k trajectories using 256-bin discretized 7-DoF action tokens.',
      '<strong>Canonical Data Cleaning</strong>: Popularized dual-condition <code>is_noop</code> trimming and failed-episode removal to eliminate policy freezing.',
      '<strong>OpenVLA-OFT (arXiv:2502.19645)</strong>: Parallel decoding, action chunking, and continuous L1 regression deliver massive speedups and ~20% LIBERO gains.'
    ],
    takeaway:
      '必读历史基线与“避坑手册”——读懂 OpenVLA 到 OFT 的演进，即可理解为何当代 VLA 全面转向 Action Chunking、数据清洗与流匹配/高效分词。',
    takeawayEn:
      'Essential historical baseline explaining why modern VLAs converged on action chunking, strict no-op curation, and continuous or compressed token decoding.',
    keywords: ['7B 开源 VLA', 'OXE', 'is_noop 清洗', 'OpenVLA-OFT', 'Action Chunking'],
    historyNote: '本轮指定 + 12-17 LeRobot 数据清洗对话精读官方 LIBERO 脚本',
    historyNoteEn: 'Spotlight + 12-17 data curation deep dive on regenerate_libero_dataset.py',
    links: {
      arxiv: 'https://arxiv.org/abs/2406.09246',
      code: 'https://github.com/openvla/openvla'
    },
    citation:
      'Kim et al. OpenVLA: An Open-Source Vision-Language-Action Model. CoRL 2024 (arXiv:2406.09246); OpenVLA-OFT (arXiv:2502.19645).'
  },
  {
    id: 'shac-pilco',
    short: 'SHAC & PILCO',
    track: 'world',
    sources: ['history'],
    date: '2011 / 2022',
    sortDate: '2022-04-07',
    venue: 'ICML 2011 (PILCO) · ICLR 2022 (SHAC, arXiv:2204.07137)',
    titleEn: 'PILCO (ICML 2011) & SHAC: Accelerated Policy Learning with Parallel Differentiable Simulation (ICLR 2022)',
    titleZh: '一阶解析梯度控制先驱：从高斯过程求导到短视野可微 Actor-Critic',
    oneLiner:
      'SuperMimic 与 ∇Mimic 共同的 15 年思想源头——确立“短视野展开求一阶解析梯度 + 末端 Critic 引导”的数学骨架。',
    oneLinerEn:
      'The 15-year mathematical lineage behind SuperMimic and ∇Mimic—analytic first-order policy gradients through learned/differentiable dynamics with short-horizon critic bootstrapping.',
    problem:
      '长视野直接 BPTT 会遭遇梯度爆炸与多峰优化悬崖，而纯零阶 PPO 忽略动力学导数导致样本效率极低。',
    problemEn:
      'Full-horizon BPTT explodes across non-smooth physics, whereas zeroth-order RL ignores rich first-order dynamics derivatives.',
    mechanisms: [
      '<strong>PILCO (ICML 2011)</strong>：最早用高斯过程学概率动力学模型，解析传播不确定性与梯度直接优化控制策略。',
      '<strong>SHAC (ICLR 2022)</strong>：在并行可微物理引擎中切分短视野 H 步展开 + 末端 Critic 截断，直接奠定 SuperMimic 与 ∇Mimic 的核心算法骨架。',
      '<strong>历史断点解释</strong>：SHAC 用全局梯度范数裁剪，遇 29-DoF 人形 0.1% 接触奇异点即连坐清零整批梯度，直到 2026 年才被 SuperMimic 与 ∇Mimic 双线捅破。'
    ],
    mechanismsEn: [
      '<strong>PILCO (ICML 2011)</strong>: Pioneered analytic gradient propagation through learned Gaussian-process dynamics.',
      '<strong>SHAC (ICLR 2022)</strong>: Short-horizon differentiable simulation rollouts with terminal critic bootstrapping.',
      '<strong>Historical Bottleneck</strong>: Global norm clipping failed on full-collision humanoids until 2026 breakthroughs (SuperMimic & ∇Mimic).'
    ],
    takeaway:
      '12-14 追问“世界模型 + BPTT 是不是 SuperMimic 首创”时梳理出的谱系基石，帮你一眼看穿新控制论文的真实增量边界。',
    takeawayEn:
      'Establishes the exact novelty boundary of 2026 differentiable-control papers relative to classical model-based RL.',
    keywords: ['一阶解析梯度', '短视野 BPTT', 'SHAC', 'PILCO', '15 年技术谱系'],
    historyNote: '12-14 SuperMimic 追问原创边界时系统梳理的前驱脉络',
    historyNoteEn: '12-14 lineage review analyzing SuperMimic originality boundaries',
    links: {
      arxiv: 'https://arxiv.org/abs/2204.07137'
    },
    citation:
      'Deisenroth & Rasmussen, PILCO (ICML 2011); Xu et al., SHAC, ICLR 2022 (arXiv:2204.07137).'
  }
]

export function buildPaperBibtex(p: PaperEntry): string {
  if (p.bibtex) return p.bibtex
  const yearMatch = p.sortDate.match(/^(\d{4})/)
  const year = yearMatch ? yearMatch[1] : '2026'
  const key = `${p.id.replace(/[^a-z0-9]/gi, '')}${year}`
  const arxivMatch = (p.links.arxiv || p.citation).match(/(\d{4}\.\d{4,5})/)
  const authorRaw = p.citation.split('.')[0]?.trim() || p.venue.split('·')[0]?.trim() || 'Authors'
  const url = p.links.arxiv || p.links.project || p.links.code || ''
  if (arxivMatch) {
    return `@article{${key},\n  title={${p.titleEn}},\n  author={${authorRaw}},\n  journal={arXiv preprint arXiv:${arxivMatch[1]}},\n  year={${year}}${url ? `,\n  url={${url}}` : ''}\n}`
  }
  return `@misc{${key},\n  title={${p.titleEn}},\n  author={${authorRaw}},\n  year={${year}}${url ? `,\n  howpublished={\\url{${url}}}` : ''}\n}`
}
