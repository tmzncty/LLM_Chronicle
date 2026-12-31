# 《AI 基础设施与芯片》

> 一套机器何时问世，至少有设计公开、整机交付和用户实际开跑三个可查的日子。本篇按产品家族叙述，逐日的公告、论文和部署记录见[《大模型硬件史料表》](../表/大模型硬件史料表.md)。

---

## 一、概述

AI 基础设施的物理层由三个核心要素构成：计算芯片、互连网络和存储系统。其中计算芯片是最核心、最受关注、也最稀缺的环节——它直接决定了训练一个前沿模型需要多少天、花多少钱、消耗多少电。

2017 年，开发者已可在亚马逊云上租用[V100](../编年/2017/10.md#hw-2017-10-25-g1052)。同年，谷歌团队交代了[两代 TPU 怎样分担 AlphaZero 的工作](../编年/2017/12.md#hw-2017-12-05-cloud0)。次年二月，外部用户也有了[申请云端 TPU 配额](../编年/2018/02.md#hw-2018-02-12-cloud1)的渠道。把这些时间放在一起，便能看出通用 GPU 和专用芯片很早就在并行发展。

2020 年之后，三股力量打破了这种单一依赖：**缩放定律带来的算力需求爆炸**让 NVIDIA GPU 供不应求，倒逼云厂商自研替代方案；**美国对华芯片出口管制**（详见《地缘与封锁》）重新划定了全球 AI 芯片的流通边界；**制程工艺逼近物理极限**让每一代芯片的升级变得更加昂贵和困难。三股力量交织，共同塑造了 2025 年的 AI 芯片格局：不再是 NVIDIA 一家独大，而是"NVIDIA 仍然主导，但每一层都出现了替代者"。

---

## 二、NVIDIA GPU：从 A100 到 GB200 的三代跃迁

> 同一年发布的两块卡，可能一块在增加计算单元，一块在扩大显存。比较时要把架构、内存规格、数值精度和交付日期分开。

### 2.1 A100：大模型训练的"基础设施之母"

NVIDIA A100 基于 Ampere 架构，2020 年 5 月发布。FP16 算力 312 TFLOPS，引入多实例 GPU（MIG）技术，允许将单块 GPU 分割为最多 7 个独立实例以提高利用率。[^1] A100 采用第三代 NVLink。早在 2017 年，V100 已经配备 Tensor Core，次年亮相的 [Summit](../编年/2018/06.md#hw-2018-06-08-g4326) 也用 NVLink 连接同一服务器内的处理器。[^30]

2020 年 5 月，英伟达宣布 A100 已量产出货。11 月 16 日公布的 80GB 版把显存容量翻倍，厂商预告部分合作伙伴的整机将在 2021 年上半年供应。[^30][^31] 后来披露的[萤火二号](../编年/2024/08.md#hw-2024-08-26-g4349)用了约一万块 PCIe 版 A100。仅凭卡数还算不出整机表现，团队还要处理网络拥塞和通信等待。与此相对，OpenAI 的 GPT-4 技术报告没有披露训练硬件的具体配置。[^2]

### 2.2 H100：Transformer Engine 与 FP8 的硬件突破

H100 基于 Hopper 架构，2022 年发布、2023 年大规模出货。FP16 算力约 990 TFLOPS，是 A100 的约 3 倍；更重要的是引入了 **Transformer Engine**——一个专门针对 Transformer 模型训练优化的硬件单元，支持 FP8 精度训练，在不显著损失精度的前提下将训练吞吐量提升到 A100 的 2—4 倍。[^3]

H100 的另一项关键升级是 **NVLink 4.0**，单 GPU 互连带宽提升至 900 GB/s，并支持 NVLink Switch 以实现多机架级别的全互联。对于万卡级集群来说，互连带宽和拓扑架构决定了实际训练效率——单卡算力再高，如果通信成为瓶颈，集群效率也会大打折扣。（详见《算力变迁》）

H100 的供需失衡是 2023 年科技行业最突出的硬件叙事。等待时间达到数月，云 GPU 按小时计费的 H100 实例成为最稀缺的计算资源。NVIDIA 的数据中心业务收入在 FY2024 达到约 475 亿美元，同比增长超过 200%。[^4]

### 2.3 B200 / GB200 NVL72：双 Die 封装与 AI 工厂

**2024-03-18**，NVIDIA 在 GTC 2024 上发布 Blackwell 架构与 B200 GPU。B200 采用 **双 Die 封装**——将两块 GPU 芯片封装在同一基板上，FP4 推理算力达到 20 PFLOPS，约为 H100 的 3—5 倍。[^5]

真正的系统级创新是 **GB200 NVL72**：一个机架包含 72 块 B200 GPU 和 36 块 Grace CPU，通过第五代 NVLink 和 NVLink Switch 全互联，总 FP4 算力达到 1.44 EFLOPS。Grace CPU（基于 Arm 架构）与 B200 GPU 通过 NVLink-C2C 直连，CPU-GPU 间带宽达到 900 GB/s，远超传统 PCIe。

2024 年夏天，Blackwell 能不能如期交货，先要看等的是样品还是整套系统。NVIDIA 在 2025 财年第一季报中预计，第二财季给客户送样，财年下半年扩大出货。[^23] 8 月 7 日，TrendForce 仍预计 B100 和 B200 能在当年下半年推出，同时指出先进封装产能有限，云服务商的订单会优先安排。[^24]

送样按计划进行，量产却碰到了困难。NVIDIA 在第二季报中确认已向客户送样，也披露为了提高良率修改了 GPU 光罩。低良率的 Blackwell 材料使公司计提了存货准备，压低了当季毛利率。公司当时预计第四财季才开始扩大生产。[^25] 10 月 8 日，TrendForce 将量产推迟到自然年第四季度中段归因于光罩设计调整。[^26] NVIDIA 随后在第三季报中称良率已经改善，量产出货仍定在第四财季。[^27]

到年报发布时，NVIDIA 确认已在截至 2025 年 1 月 26 日的第四财季开始交付 Blackwell 量产系统。[^28] 这个财季跨了年，不能据此推定每家客户在 2024 年底前都收到了货，也不能算出各自等了多久。另一个能单独核实的日期是 **2025-03-18**：微软宣布，采用 GB200 NVL72 的 Azure ND GB200 V6 虚拟机正式商用（GA）。这是云服务开放的日期，不是芯片首次出货日。[^29]

> *黄仁勋将 GB200 NVL72 定义为"AI 工厂"而不是"服务器"——这不只是营销话术。当一个机架的算力超过 1 EFLOPS 时，传统数据中心的供电、散热、网络架构全部需要重新设计。AI 基础设施不再是"把 GPU 插进服务器机柜"，而是"为 AI 训练专门建造一座工厂"。*

### 关键数据

| GPU | 架构 | 发布年份 | FP16 算力 | FP4 算力 | 关键特性 |
|-----|------|----------|-----------|----------|----------|
| A100 | Ampere | 2020 | 312 TFLOPS | — | MIG、NVLink 3.0 |
| H100 | Hopper | 2022 | 990 TFLOPS | — | Transformer Engine、FP8、NVLink 4.0 |
| B200 | Blackwell | 2024 | — | 20 PFLOPS | 双 Die 封装、NVLink 5.0 |

*注：A100/H100 报 FP16，B200 报 FP4，精度标准不同，不能直接倍数比较。*

---

## 三、Google TPU：自研芯片的先行者

> 第一代 TPU 何时投入使用，谷歌研究人员在 2017 年的论文里追溯到 2015 年。到 2026 年，[第八代 TPU](../编年/2026/04.md#hw-2026-04-22-cloud24) 已分出训练和推理两种设计。[^6]

### 3.1 TPU 的起源：为 TensorFlow 而生

TPU（Tensor Processing Unit）是 Google 为张量运算设计的专用芯片。第一代 TPU 自 2015 年起在数据中心承担神经网络推理，核心是一组可以进行 65,536 路八位乘加的矩阵运算单元。[^6]

**TPUv2** 已经能承担训练任务。2017 年的 AlphaZero 论文同时列出两代 TPU 的用途。次年，[云端 TPU 开放测试](../编年/2018/02.md#hw-2018-02-12-cloud1)，BERT 团队也在论文中列出了 TPU 训练配置。[^7]

### 3.2 TPUv4 与 TPUv5：规模化与竞争力跃升

**TPUv4** 自 2020 年起部署。2022 年，PaLM 论文披露了 6,144 颗 TPUv4 的训练规模。[^8] 一组 TPUv4 Pod 有 4,096 颗芯片。次年，团队发表[光路交换论文](../编年/2023/04.md#hw-2023-04-04-cloud9)，说明怎样按作业需要重新编排连接。

**TPUv5e** 和 **TPUv5p** 在 2023 年相继公布。前者兼顾训练和推理，后者面向更大规模的训练。谷歌还把[两款芯片的单位成本和性能](../编年/2023/12.md#hw-2023-12-06-cloud14)放在同一篇文章里比较。[^9]

### 3.3 TPUv6（Trillium）：对标 Blackwell

**2024-05-14**，Google 介绍第六代 TPU Trillium。与 v5e 相比，厂商给出的 4.7 倍指每颗芯片的峰值计算能力。两代芯片运行同一个模型时能相差多少，还要看程序本身。高带宽内存容量、内存带宽和芯片间互连带宽各翻一倍。[^10] 后来的[Ironwood](../编年/2025/04.md#hw-2025-04-09-cloud20)和[第八代 TPU](../编年/2026/04.md#hw-2026-04-22-cloud24)又分别留下了公告、预览或供货计划。

Google TPU 与 NVIDIA GPU 的竞争逻辑不同：NVIDIA 卖芯片给所有人，Google 用 TPU 训练自己的模型并作为云服务出租。TPU 的竞争力不在于"能不能打败 H100"，而在于"能不能让 Google Cloud 客户不再依赖 NVIDIA"——这是一个生态系统问题，不是一个硬件 benchmark 问题。

### 关键数据

| 版本 | 时间 | 可查的记录 |
|---|---|---|
| TPUv1 | 2015 年起 | 数据中心推理 [^6] |
| TPUv3 | 2019 年 | [按不同规模租用](../编年/2019/05.md#hw-2019-05-07-cloud3) |
| TPUv4 | 2020 年起部署 | [光路交换与 4,096 颗芯片的机群](../编年/2023/04.md#hw-2023-04-04-cloud9) |
| TPUv5p | 2023 年 | 大规模训练 [^9] |
| TPUv6e | 2024 年 | 单芯片峰值算力为 v5e 的 4.7 倍 [^10] |
| TPU7x | 2025 年预览 | [2026 年 3 月正式可用](../编年/2025/04.md#hw-2025-04-09-cloud20) |
| TPU 8t 与 8i | 2026 年公布 | [训练与推理分成两款](../编年/2026/04.md#hw-2026-04-22-cloud24) |

---

## 四、华为昇腾：封锁下的国产替代

> 2021 年，[盘古论文](../编年/2021/04.md#record-2021-04-26-1)记下了使用 2,048 颗昇腾 910 的训练集群。2025 年，[CloudMatrix384 论文](../编年/2025/06.md#hw-2025-06-15-g4352)披露超节点上的模型推理。两份论文所列任务、机器和计数单位都有区别。

### 4.1 昇腾 910 系列

华为 Ascend（昇腾）系列 AI 芯片由海思半导体设计，基于华为自研 Da Vinci（达芬奇）计算架构。

**昇腾 910B**（2023 年）：是目前中国市场上最接近 NVIDIA A100 竞争力的 AI 训练芯片。2024 年公开的 MLPerf 评测数据显示，910B 在部分推理场景中接近 A100 水平，FP16 算力标称约 320 TFLOPS。[^11] 但在训练场景中，910B 的实际吞吐量与 A100 仍有差距，尤其是在大模型分布式训练中，互连带宽和软件栈的成熟度是主要瓶颈。

**昇腾 910C**（2024 年下半年传出消息）：据报道采用中芯国际 N+2 工艺（约等效 7nm），目标是在 910B 基础上进一步提升训练性能。[^12] 但由于无法获得台积电先进制程（5nm 及以下）和 EUV 光刻设备，昇腾在制程上存在硬性天花板。

### 4.2 软件生态：CANN 与 MindSpore

华为围绕昇腾构建了自研软件栈：**CANN**（Compute Architecture for Neural Networks）算子库对标 CUDA，**MindSpore** 深度学习框架对标 PyTorch/TensorFlow。但 CUDA 生态经过二十年积累，拥有数百万行优化代码和数十万开发者的使用习惯（详见《NVIDIA 本纪》），这不是 CANN 短期能复制的。

现实中的兼容策略是：华为提供 PyTorch 插件（torch_npu）以降低迁移成本，但在实际部署中，大量算子需要针对昇腾硬件重新适配和优化。2024 年的共识是：**推理可以用昇腾，训练仍严重依赖 NVIDIA 存量**。字节跳动、百度等大厂虽然在适配昇腾，但核心前沿模型的训练仍以 NVIDIA GPU 为主。

### 4.3 其他国产芯片

华为之外，中国 AI 芯片市场还有一批追赶者：

- **寒武纪（Cambricon）**：从[思元命名](../编年/2019/06.md#hw-2019-06-20-china0)到[双芯片板卡训练](../编年/2022/03.md#hw-2022-03-21-china6)，再到 2022 年 9 月公开披露在研的思元 590。披露研发进度与按批供货分开记。[^13]
- **壁仞科技（Biren）**：BR100 系列曾标称"中国最强"，但受美国制裁（2022 年被列入实体清单）影响，出货受阻。[^14]
- **海光信息（Hygon）**：DCU 系列基于 AMD CDNA 架构授权，技术路线与 AMD MI250 接近，但制程和软件生态同样受限。

2024—2025 年的共识是：**国产 AI 芯片在推理场景已具备可用性，训练场景仍存在代际差距。** 封锁并没有让中国 AI 停滞——DeepSeek-V3 在 H800 上训练出前沿模型就是明证——但它确实让中国在先进制程 GPU 的长期供给上面临结构性约束。（详见《地缘与封锁》）

---

## 五、云厂商自研芯片：从依赖到多源

> *当 NVIDIA GPU 的供应紧张到"有钱也买不到"时，云厂商的应对策略是：自己造。这不只是降本——更是一种供应链安全的战略对冲。*

### 5.1 Amazon：Trainium 与 Inferentia

Amazon（AWS）是云厂商自研 AI 芯片最早、最积极的玩家。

**Inferentia**（2019 年，第一代）：推理专用芯片，面向成本敏感的推理场景。[^15]

**Trainium** 的第一代云实例于[2022 年开放按需租用](../编年/2022/10.md#hw-2022-10-10-cloud8)。2024 年 12 月，AWS 推出[装有十六颗 Trainium2 的 Trn2 实例](../编年/2024/12.md#hw-2024-12-03-cloud19)，另有六十四颗芯片的 UltraServer 尚在预览。到 2025 年 12 月，[Trainium3 超级服务器](../编年/2025/12.md#hw-2025-12-02-cloud21)的规模扩到一百四十四颗。[^16]

AWS 的自研芯片策略不追求在单卡性能上超越 NVIDIA，而是追求**集群级别的成本效率**——通过定制互连（EFA，Elastic Fabric Adapter）和优化软件栈（AWS Neuron SDK），在大集群上实现接近 NVIDIA 的训练效率，但价格更低。

### 5.2 Microsoft：Maia 100 与 Cobalt

**2023-11-15**，Microsoft 在 Ignite 2023 上发布 **Maia 100**——首款自研 AI 加速器，基于台积电 5nm 工艺。[^17] Maia 100 的详细规格未完全公开，但据报道采用 4-bit 低精度推理优化，配合 Microsoft 自研的 Sidekick 液冷系统。

Microsoft 同时发布了 **Cobalt 100**——基于 Arm 架构的通用 CPU，用于云实例中的非 AI 计算负载。Maia + Cobalt 的组合表明 Microsoft 试图构建从 CPU 到 AI 加速器的完整自研基础设施——减少对 NVIDIA 和 Intel 的依赖。

但 Maia 的实际部署进度较慢。2025 年初，Azure 的 AI 训练仍以 NVIDIA GPU（H100、GB200）为主，Maia 主要用于内部工作负载和特定客户试点。

### 5.3 Apple：M 系列芯片的 AI 维度

Apple 的 M 系列（M1—M4）SoC 中的 Neural Engine 虽然不是数据中心芯片，但在端侧 AI 推理（iPhone、Mac 上运行大模型）领域有独特地位。M4 Pro/Max 的 Neural Engine 算力达到 38 TOPS，支持在本地运行 70B 参数级模型的量化推理。[^18]

Apple 的存在提示了一个容易被忽略的趋势：**AI 芯片不只有数据中心**。随着模型压缩和端侧推理技术的成熟，消费级芯片中的 AI 加速单元正变得越来越重要。

---

## 六、制程竞赛：摩尔定律的 AI 维度

> *AI 芯片的性能提升有两条腿：架构创新和制程进步。架构创新可以带来数倍的效率提升（如 Tensor Core、Transformer Engine），但制程进步是更底层、更持久的推动力。当制程逼近物理极限时，每一代升级都变得更昂贵、更困难——而 AI 芯片对先进制程的需求比任何其他芯片品类都更饥渴。*

### 6.1 台积电：AI 芯片制造的唯一选择

台积电（TSMC）是 AI 芯片先进制程的事实垄断者。NVIDIA 的 A100（台积电 7nm）、H100（台积电 4nm）、B200（台积电 4nm，改进版）全部由台积电代工。Google TPU、Amazon Trainium、Microsoft Maia 也大多依赖台积电 5nm 或更先进工艺。[^19]

**CoWoS（Chip-on-Wafer-on-Substrate）先进封装**是另一个关键瓶颈。H100 和 B200 的 HBM（高带宽内存）堆叠需要 CoWoS 封装，而台积电的 CoWoS 产能长期供不应求。2023—2024 年间，CoWoS 产能一度成为制约 NVIDIA GPU 出货的最关键瓶颈——比芯片本身更紧张。[^20]

### 6.2 三星与 Intel：追赶者

**三星（Samsung Foundry）** 的 3nm GAA（Gate-All-Around）工艺于 2022 年投产，但良率和性能均不及台积电同期产品。部分 NVIDIA 消费级 GPU 使用三星代工，但数据中心级产品全部选择台积电。

**Intel Foundry Services** 在 2024 年推出 Intel 18A（约等效 1.8nm），但大规模量产尚未得到验证。Intel 的 Gaudi 3 AI 加速器（原 Habana Labs 产品线）使用 Intel 自有工艺，市场渗透率有限。

### 6.3 中芯国际：7nm 的天花板

中芯国际（SMIC）是中国大陆最先进的晶圆代工厂。2023 年 8 月，华为 Mate 60 Pro 搭载的麒麟 9000S 芯片被拆解证实使用中芯国际 N+1 工艺（约等效 7nm）。[^21] 但 7nm 是 SMIC 不使用 EUV 光刻技术的极限——台积电的 5nm、4nm、3nm 工艺依赖 ASML 的 EUV 设备，而 ASML 受荷兰出口管制限制无法向中国出售 EUV 机器。

这意味着华为昇腾芯片在制程上面临硬性天花板：**在可以预见的未来，国产 AI 芯片将停留在 7nm 级别**，而 NVIDIA 的下一代产品将使用台积电 3nm 甚至更先进工艺。制程差距转化为能效差距——相同算力下功耗更高，相同功耗下算力更低。

---

## 七、自研芯片趋势：为什么每个云厂商都要造芯片

从 Google 数据中心里的第一代 TPU 到微软特地为 Maia 100 添置的[液冷柜](../编年/2024/04.md#hw-2024-04-03-cloud15)，云厂商自研硬件的范围逐步从芯片延伸到整座机房。[^6]

**供应链安全**：NVIDIA GPU 的供需失衡（2023 年）让所有云厂商意识到"依赖单一供应商"的风险。H100 的等待时间让客户的模型训练计划被迫推迟，也让云厂商的扩张节奏被 NVIDIA 的供货排期绑架。自研芯片是一种"不把鸡蛋放在一个篮子里"的对冲。

**定价权**：NVIDIA 数据中心 GPU 的毛利率超过 70%——这意味着客户每花 1 美元买 GPU，NVIDIA 赚走 70 美分以上。自研芯片让云厂商可以自己控制成本结构。即使自研芯片的绝对性能不如 NVIDIA，只要集群总成本更低（包括芯片采购、电力、冷却、软件），就值得投资。

**垂直整合**：从芯片到云服务的垂直整合，让云厂商可以针对自己的软件栈优化硬件设计——Google 针对 JAX 优化 TPU，AWS 针对 Neuron SDK 优化 Trainium。这种"软件-硬件协同设计"是 NVIDIA 作为第三方芯片供应商无法做到的。

但自研芯片的挑战同样巨大：

- **软件生态**：CUDA 生态是 NVIDIA 最深的护城河。自研芯片必须构建自己的软件栈（TPU 的 JAX/XLA、Trainium 的 Neuron SDK、昇腾的 CANN），而开发者的学习和迁移成本极高。
- **投资回报周期**：芯片研发从设计到量产通常需要 3—5 年。在 AI 技术迭代速度以月计的行业里，一颗芯片的设计决策可能在量产时已经过时。
- **NVIDIA 的迭代速度**：NVIDIA 保持着每 1—2 年一代新架构的节奏，每一代性能提升 2—5 倍。自研芯片要追上这个速度，投入的人力和资本是惊人的。

---

## 八、事实脉络表

| 时间 | 事件 | 意义 |
|------|------|------|
| 2015 | Google 开始部署第一代 TPU | 用于神经网络推理，见 2017 年论文回溯 [^6] |
| 2020-05 | NVIDIA A100 发布 | 成为 2020—2023 AI 训练事实标准 [^1] |
| 2022-04 | PaLM 论文发表 | 训练使用 6,144 颗 TPUv4 [^8] |
| 2022-09 | [H100 进入量产](../编年/2022/09.md#hw-2022-09-20-g680) | 合作伙伴计划十月起推出产品和服务 |
| 2022-10 | BIS 对华 AI 芯片禁运 | A100/H100 断供，全球芯片供应链重构 [^22] |
| 2023-08 | Google TPUv5e 发布 | 推理成本优化路线 [^9] |
| 2023-11 | Microsoft Maia 100 发布 | 首款微软自研 AI 加速器 [^17] |
| 2024-03 | NVIDIA B200 / GB200 NVL72 发布 | 双 Die 封装，单机架 1.44 EFLOPS [^5] |
| 2024-05 | Google TPUv6e (Trillium) 发布 | 单芯片峰值算力为 v5e 的 4.7 倍，SparseCore [^10] |
| 2024-09 | [中国电信开放 TeleChat2-115B](../编年/2024/09.md#hw-2024-09-20-china8) | 模型卡称全程使用国产算力，未细列卡型 |
| 2024-12 | AWS Trainium2 发布 | Trn2 实例配十六颗芯片，六十四颗配置尚在预览 [^16] |

---

## 九、趋势分析

- **NVIDIA 仍然主导，但护城河正在被侵蚀**。2025 年，NVIDIA 在 AI 训练 GPU 市场的份额仍超过 80%，但 Google TPU、AWS Trainium、华为昇腾各自在特定场景中建立了竞争力。侵蚀的速度取决于自研芯片的软件生态能否达到"开发者不觉得痛苦"的门槛——目前还没有。

- **自研芯片是云厂商的战略必然，不是技术理想**。驱动自研的核心原因不是"造出比 NVIDIA 更好的芯片"，而是"不被 NVIDIA 的供货排期和定价权绑架"。即使自研芯片的绝对性能低于 NVIDIA，只要成本效率和供应链可控性更好，就值得投资。

- **制程竞赛的赢家仍然是台积电**。无论 NVIDIA、Google 还是 Amazon，先进制程芯片的代工都依赖台积电。台积电的 CoWoS 先进封装产能是比芯片设计更稀缺的资源。在这个意义上，AI 芯片的竞争不只是"谁设计得更好"，也是"谁能在台积电拿到更多产能"。

- **软件生态是真正的长期壁垒**。硬件可以追赶，制程可以等——但 CUDA 生态的二十年积累是一个无法用一代芯片绕过的障碍。自研芯片要成功，最终要解决的不是"算力"问题，而是"开发者愿意在你的平台上写代码"的问题。

- **AI 芯片正在从"通用 GPU"向"专用加速器"分化**。NVIDIA 的 Transformer Engine、Google 的 SparseCore、Amazon 的自定义精度支持——每一代新芯片都在往"为特定 AI 工作负载优化"的方向走。通用计算 GPU 的时代正在结束，AI 专用硬件的时代正在开始。

---

## 评曰

AI 芯片的历史读到 2025 年，有一条清晰的主线浮现出来：**从"谁的芯片最快"变成了"谁的芯片最不可替代"。**

NVIDIA 的 GPU 不是最快的——Google TPU 在部分推理任务上效率更高，Apple Neural Engine 在端侧延迟上更低，甚至华为昇腾在特定中国客户场景中性价比更好。但 NVIDIA 之所以不可替代，是因为整个 AI 行业的软件栈——从 PyTorch 的每一行算子优化，到每一位博士生的代码习惯——都绑定在 CUDA 上。这是一种"集体惯性"构成的垄断：不是你不能用别的，而是你不想付出迁移的代价。

但惯性不会永远持续。Google 在 2025 年已经证明 JAX + TPU 的组合可以在 Gemini 系列上训练出世界级模型。DeepSeek 用 H800（NVIDIA 针对中国的降规版）和自研 MoE 架构做出了前沿模型——这说明硬件约束可以被算法效率部分突破。如果开源软件栈（如 Triton、ROCm）继续成熟，如果自研芯片的开发者体验不再那么痛苦，NVIDIA 的 CUDA 护城河可能在未来五年内被侵蚀到"优势明显但不再垄断"的程度。

对整个 AI 行业来说，芯片的多极化是一件好事。单一供应商的过度依赖——无论是 NVIDIA 还是台积电——都是系统性风险。当 Google、Amazon、Microsoft、华为都在造自己的芯片时，行业对任何单一供应商的脆弱性都在下降。但多极化也意味着碎片化：不同芯片、不同软件栈之间的兼容性问题，可能成为未来十年 AI 基础设施的最大工程挑战之一。

---

## 补记：算力订单与有效算力之间的交付链（2026年12月）

2026年12月初，迈信林与行云科技的128台服务器采购出现解约与预付款追偿；同期GPU Mart自报B300/GB300撤单货源增加，另一供应商Blade AI亦刊出撤单货源。前者有双方上市公司公告，后者为商业中介自报，不能据此估算全球撤单率，亦不能推定两案有关。详细事实、出处和证据边界见[《编年·2026年12月》](../编年/2026/12.md)。

算力基础设施研究还应记录设备取得与商业化的状态链：采购意向 → 合同 → 预付款 → 在制品/可核验现货 → 实物交付 → 验收 → 机房供电与联网 → 稳定运行 → 有效工作负载 → 计费与回款。各环节不是必然单向转移，撤单、延迟、重新匹配及信用追偿都可能使状态回退或分叉。设备供给、机房容量和客户需求必须在地点、时间、合规与技术规格上匹配；局部短缺与局部过剩可以同时存在。

后续研究应跟踪取消率的分母、供应商信用、预付款回收、实际交付率、挂牌和成交价之差、上架率、有效利用率及资金成本。区分厂商峰值指标与生产有效算力，也区分订单金额和现金流，避免用任一单项指标代表整个产业的真实规模。

---

## 补记：智能生产基础设施的递归优化（2026年12月）

OpenAI 2026 年 11 月 18 日报告称，自 2025 年初用 o3-mini 辅助 Jalapeño 推理芯片设计；部分算术逻辑的面积与延迟改善已进入硅片验证，向量及矩阵单元标准单元面积分别估计减少约 13% 和 10%。12 月 15 日（美东时间），SemiAnalysis 公布该芯片首次 AgentX 提交，在 Meta Muse Spark Open 816B 的特定近等延迟工作点，报道的单位配置供电容量吞吐量优势最高约为 Vera Rubin NVL72 的 17 倍。精确数据所在详情页自标非官方镜像，待原始记录复核。详细数值、证据分层及出处见[《编年·2026年12月》](../编年/2026/12.md)。

此案把芯片史和模型史连接起来：模型可参与 RTL 设计、PPA 优化和验证；改良后的硬件与服务系统可能降低单位有效推理的资源需求，从而为后续模型和工程研发提供更多可用计算。这是具有实物设计证据的反馈机制，而不是已量化的无限递归自我改进。局部 PPA 改善不可直接解释整个系统的能效倍率；设计、验证、流片、量产、安装、利用率与成本是不同阶段。应分别追踪每代模型的设计能力、人工投入、EDA 验证、实硅结果、同质量和延迟条件下的单位资源产出，以及研发周期是否实际缩短。

---

*本篇由终末地工业史官团队编纂：符玄（理论框架审核）。*

---

[^1]: NVIDIA, "NVIDIA A100 Tensor Core GPU Architecture", 2020-05. https://images.nvidia.com/aem-dam/en-zz/Solutions/data-center/nvidia-ampere-architecture-whitepaper.pdf
[^2]: OpenAI, "GPT-4 Technical Report", arXiv:2303.08774, 2023-03. https://arxiv.org/abs/2303.08774
[^3]: NVIDIA, "NVIDIA H100 Tensor Core GPU Architecture", 2022. https://resources.nvidia.com/en-us-tensor-core/gtc22-whitepaper-hopper
[^4]: NVIDIA, "FY2024 Earnings Report", 2024-02-21. https://investor.nvidia.com/financial-info/quarterly-results
[^5]: NVIDIA, "NVIDIA Blackwell Platform Arrives to Power a New Era of Computing", GTC 2024, 2024-03-18. https://nvidianews.nvidia.com/news/nvidia-blackwell-platform-arrives-to-power-a-new-era-of-computing
[^6]: Jouppi 等，In-Datacenter Performance Analysis of a Tensor Processing Unit。https://arxiv.org/abs/1704.04760
[^7]: Devlin et al., "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding", arXiv:1810.04805, 2018-10. https://arxiv.org/abs/1810.04805
[^8]: Chowdhery et al., "PaLM: Scaling Language Modeling with Pathways", arXiv:2204.02311, 2022-04. https://arxiv.org/abs/2204.02311
[^9]: Google Cloud Blog, "Cloud TPU v5e and AI Hypercomputer", 2023-08-29. https://cloud.google.com/blog/products/ai-machine-learning/introducing-cloud-tpu-v5e-and-a3-hypercomputer
[^10]: Introducing Trillium, sixth-generation TPUs | Google Cloud Blog（页面署 5 月 14 日，结构化元数据记 15 日）。https://cloud.google.com/blog/products/compute/introducing-trillium-6th-gen-tpus
[^11]: MLPerf Inference v4.0 Results, 2024. https://mlcommons.org/benchmarks/inference-datacenter/
[^12]: SCMP, "Huawei's next-gen Ascend 910C AI chip reportedly in testing", 2024-08. https://www.scmp.com/tech/big-tech/article/3275000/huaweis-next-gen-ascend-910c-ai-chip-reportedly-testing
[^13]: 2022 WAIC：寒武纪展现全算力产品实力 用“芯”助力行业快速升级 - 公司新闻 - 寒武纪。https://www.cambricon.com/index.php?m=content&c=index&a=show&catid=127&id=51
[^14]: Reuters, "U.S. adds China's Biren, Moore Threads to export control list", 2022-10. https://www.reuters.com/technology/us-adds-chinas-biren-moore-threads-export-control-list-2022-10-07/
[^15]: AWS, "Amazon EC2 Inf1 Instances", 2019. https://aws.amazon.com/ec2/instance-types/inf1/
[^16]: AWS, "AWS Trainium2 and UltraServer", re:Invent 2024. https://aws.amazon.com/blogs/aws/new-amazon-ec2-trn2-instances-for-high-performance-gen-ai-model-training/
[^17]: Microsoft, "Microsoft unveils its first custom AI chip and Arm-based CPU", 2023-11-15. https://blogs.microsoft.com/blog/2023/11/15/microsoft-unveils-its-first-custom-ai-chip-and-cobalt-arm-based-cpu/
[^18]: Apple, "Apple Introduces M4 Pro and M4 Max", 2024-10-28. https://www.apple.com/newsroom/2024/10/apple-introduces-m4-pro-and-m4-max/
[^19]: TSMC, "TSMC N4P Technology", 2024. https://www.tsmc.com/english/dedicatedFoundry/technology/logic/l_4nm
[^20]: TrendForce, "CoWoS Capacity Becomes Bottleneck for AI Chip Shipments", 2024-03. https://www.trendforce.com/presscenter/news/20240301-12060.html
[^21]: TechInsights, "Huawei Mate 60 Pro — Kirin 9000s Die Analysis", 2023-08. https://www.techinsights.com/blog/huawei-mate-60-pro-teardown
[^22]: US Department of Commerce, BIS, "Implementation of Additional Export Controls", 2022-10-07. 87 FR 62186. https://www.federalregister.gov/documents/2022/10/13/2022-21658/
[^23]: NVIDIA，FY2025 Q1 Form 10-Q，Demand and Supply。https://www.sec.gov/Archives/edgar/data/1045810/000104581024000124/nvda-20240428.htm
[^24]: TrendForce，NVIDIA’s New B200A Targets OEM Customers，2024-08-07。https://www.trendforce.com/presscenter/news/20240807-12244.html
[^25]: NVIDIA，FY2025 Q2 Form 10-Q，Demand and Supply、Product Transitions and New Product Introductions。https://www.sec.gov/Archives/edgar/data/1045810/000104581024000264/nvda-20240728.htm
[^26]: TrendForce，ODMs Slow Stocking，2024-10-08，AI servers 段。https://www.trendforce.com/presscenter/news/20241008-12322.html
[^27]: NVIDIA，FY2025 Q3 Form 10-Q，Demand and Supply。https://www.sec.gov/Archives/edgar/data/1045810/000104581024000316/nvda-20241027.htm
[^28]: NVIDIA，FY2025 Form 10-K，Demand and Supply，财年截至 2025-01-26。https://www.sec.gov/Archives/edgar/data/1045810/000104581025000023/nvda-20250126.htm
[^29]: Microsoft，Microsoft and NVIDIA accelerate AI development and performance，2025-03-18。https://azure.microsoft.com/en-us/blog/microsoft-and-nvidia-accelerate-ai-development-and-performance/
[^30]: NVIDIA’s New Ampere Data Center GPU in Full Production。https://nvidianews.nvidia.com/news/nvidias-new-ampere-data-center-gpu-in-full-production
[^31]: NVIDIA Doubles Down: Announces A100 80GB GPU, Supercharging World’s Most Powerful GPU for AI Supercomputing。https://nvidianews.nvidia.com/news/nvidia-doubles-down-announces-a100-80gb-gpu-supercharging-worlds-most-powerful-gpu-for-ai-supercomputing
