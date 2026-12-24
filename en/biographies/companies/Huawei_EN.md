# The Annals of Huawei

> Export controls forced Huawei to walk the entire chain — "chip–framework–cloud–model–terminal–Agent" — on its own. Its AI history is not the story of "surpassing NVIDIA," but of **trading interconnect, software, and systems for compute under a 7nm ceiling**: when a single chip concedes a gap, wire eight thousand, or fifteen thousand, cards into one logical machine; when the CUDA ecosystem cannot be moved, open-source CANN and thicken the migration tools; when the model cannot reach the top of the consumer charts, turn Pangu into industry models and turn the Agent platform into a private-deployment business.

---

## I. Overview

Huawei was founded in Shenzhen in 1987, starting out in telephone switches; today it has 213,000 employees and business across more than 170 countries and regions.[^1]

Its place in this book is made up of three fronts:

| Front | Vehicles | Problem to solve |
|---|---|---|
| Compute | Ascend NPU, CANN, MindSpore, supernodes and clusters | Produce usable compute when advanced processes and NVIDIA cannot be bought |
| Models and Agents | Pangu, ModelArts, Huawei Cloud AgentArts / openJiuwen | Turn compute into industry-usable model and agent platforms |
| Terminals and physical AI | HarmonyOS, Xiaoyi / HMAF, CloudRobo, intelligent vehicles | Put Agents into the system layer and into devices |

---

## II. Embargo: the starting point of Huawei's AI history

Almost every technical choice in Huawei's AI history can be traced back to the same external constraint.

In **May 2019**, the US Department of Commerce added Huawei and 68 of its non-US affiliates to the Entity List (effective 2019-05-16).[^2] On **2022-10-07**, BIS issued export control rules on advanced computing and semiconductor manufacturing for China, cutting off high-end accelerators such as the A100 / H100.[^3] From 2020, constrained by US rules, TSMC stopped foundry work for Huawei on advanced processes; in September 2025, Huawei's rotating chairman Xu Zhijun (徐直军) put it bluntly in a public speech:

> "Because we are sanctioned by the United States and cannot go to TSMC for tape-out, the compute of our single chip does have a gap compared with NVIDIA."[^4]

The process ceiling has physical evidence. In August 2023, teardown of the Kirin 9000S in Huawei's Mate 60 Pro confirmed SMIC's N+1 process (roughly 7nm equivalent).[^5] Without EUV lithography machines, SMIC's 7nm is the current limit of mass production, while NVIDIA's next-generation products use TSMC's 3nm or even more advanced processes. The process gap translates directly into an energy efficiency gap: for the same compute, higher power consumption.[^6]

The software stack has also been called out. In September 2024, the Financial Times reported that Ascend chips were not stable enough in training and that the accompanying CANN lacked documentation and was hard to test and to debug, an important reason Ascend lagged NVIDIA in training scenarios.[^7] A single report may not cover the whole picture, but the problem it points to — **an ecosystem is not finished once the operator libraries are written** — is indeed the threshold Ascend has to cross.

---

## III. Ascend: building clusters on 7nm

### 3.1 From 910B to 910C

The Ascend series is designed by HiSilicon on the in-house Da Vinci architecture. **910B** (2023) was the training chip then closest to NVIDIA's A100 in the Chinese market: the [Treatise: AI Infrastructure and Chips](../../treatises/AI基础设施与芯片_EN.md) compiles public benchmark material and states its nominal FP16 at about 320 TFLOPS, approaching the A100 in some inference scenarios; but in large-model distributed training, interconnect bandwidth and software stack maturity are the main bottlenecks.[^8] Reports of the **910C** emerged in the second half of 2024; it is reported to use SMIC's N+2 process (roughly 7nm equivalent), aiming to further improve training performance over the 910B.[^9]

### 3.2 September 2025: answering "the single chip has a gap" with supernodes

On **2025-09-18**, at Huawei Connect, Xu Zhijun announced the Atlas 950 SuperPoD (supporting 8,192 Ascend cards) and the Atlas 960 SuperPoD (15,488 cards), as well as the Atlas 950 / 960 SuperCluster with compute scale exceeding 500,000 cards and reaching one million cards respectively; at the same time he announced the four-year Ascend roadmap: 950PR, 950DT, 960, 970.[^4]

The logic of this approach is plain: if a single card cannot win, make the interconnect thick. The official product page for the **Ascend 950PR**, coming to market in 2026, gives 128GB of on-package memory, 1.6TB/s bandwidth, a maximum of 1,784 TFLOPS (the page does not state the precision format corresponding to that peak), and support for Lingqu (灵衢) 2.0 interconnect with up to 2TB/s bidirectional bandwidth.[^10]

### 3.3 Ecosystem and the procurement reality of 2026

The 2025 annual report discloses: 3.8 million Kunpeng developers, 4 million Ascend developers, and more than 9,800 partners; CANN and the Mind software series fully open-sourced; and the Ascend 384 supernode already serving the internet, finance, telecom, and power industries at scale.[^11]

On **2026-06-05**, Huawei Cloud proposed "Agentic Infra": based on the Lingqu network, supporting clusters at the 100,000-card level, total compute of 200 EFLOPS, and token generation latency reduced to within 10 milliseconds.[^12] These are vendor launch figures, without independent performance measurement yet.

On the procurement side harder numbers appeared. On **2026-12-21**, China Mobile's second batch notice for its 2026–2027 new-generation AI supernode equipment centralized procurement: 52,160 AI accelerator cards, about RMB 26.656 billion excluding tax, with all seven shortlisted suppliers being Ascend server ecosystem partners, the highest share 21.05% and no single supplier above 30%.[^13]

### 3.4 The gap has not disappeared; it has only been partly filled by price and supply

On **2026-12-02**, Caixin reported a set of online figures disclosed by DeepSeek itself. DeepSeek deployed DeepInfer on the Ascend 950DT and carries production traffic for DeepSeek-V4.1-Flash; compared with NVIDIA's platform codenamed "SM100," the 950DT reaches about 33% of the other's per-card Prefill efficiency and about 42% on Decode, with per-user output speed of 138 token/s against 239 token/s, and revenue per card per hour at off-peak prices of USD 17.6 against USD 47.5.[^14] This is third-party production data, but published by a model company other than the one being evaluated, and not independently reproduced.

Caixin's estimate gives the other side: after August 2026, B200 servers on the resale market rose to about RMB 18 million per unit, and the amortized per-card price of the Ascend 950DT was about 30% of that; a 950DT machine rented for about RMB 90,000 a month against about RMB 335,000 for a B200. The report also said that under a new round of export controls in November 2026, demand for the 950DT surged, with some orders scheduled for delivery in the second half of 2027.[^14] The generation gap remains, but "good enough + available + factory support" makes it add up in inference scenarios.

In the same period, DeepSeek's new model training used NVIDIA alongside Ascend 950DT, and Moonshot AI's Kimi K3.2 Flash announced adaptation to the Ascend 950DT (see [Annals: December 2026](../../annals/2026/12_EN.md)). Domestic chips began appearing in the technical reports of frontier models, not only in the alternative plans.

---

## IV. Pangu: from a trillion parameters to industry models

In **March 2023**, Huawei published the PanGu-Σ paper: a 1.085-trillion-parameter sparse MoE model, trained for more than 100 days on a cluster of 512 Ascend 910 chips with MindSpore, processing 329 billion tokens, with training throughput 6.3 times that of a dense MoE with the same hyperparameters.[^15] That paper was an early answer to "can Ascend train large models."

On **2023-07-07**, at its developer conference Huawei released Pangu Model 3.0, with a "5+N+X" three-layer architecture aimed at government, finance, manufacturing, mining, meteorology and other industries.[^16] On **2024-06-21**, Pangu 5.0 was released in four series: E (billion-level), P (ten-billion-level), U (135 billion / 230 billion), and S (trillion-level).[^16] In **2025**, Huawei Cloud released Pangu 5.5 and a new-generation Ascend AI cloud service based on the CloudMatrix 384 supernode.[^17]

Open-sourcing also moved forward. On **2025-06-30**, Huawei open-sourced the Pangu 7B dense model and Pangu Pro MoE 72B.[^18]

This history contains a controversy. On **2025-07-04**, a newly created GitHub account published a report claiming that the attention parameters of Pangu Pro MoE 72B and Qwen 2.5-14B had a "standard deviation fingerprint" correlation coefficient of 0.927, inferring from this that it had not been trained from scratch; an anonymous long post circulating at the same time alleged that the team had used "wrapper" practices. On **July 5**, Huawei's Noah's Ark Lab responded that the Pangu series is trained full-stack on in-house Ascend chips, that no incremental training was done on third-party model weights, that the Qwen license in the repository is a compliant reference to open-source code, and that the "standard deviation fingerprint" method lacks recognized validation.[^19] Both claims are on record; no independent conclusion has appeared; this is recorded here as a **disputed controversy**, with no verdict.

By 2026 Pangu was no longer Huawei Cloud's only model. At the Huawei Cloud launch in **June 2026**, ModelArts' model routing claimed access to more than 15 SOTA models, dispatch accuracy above 95%, and an average call cost reduction of 20%; Huawei Cloud also announced an ecosystem partnership plan with more than 20 model vendors including Zhipu, DeepSeek, MiniMax, Kimi, StepFun, and Baidu.[^12] Huawei Cloud had shifted at the model layer from "selling only Pangu" to "selling both in-house models and distribution." Huawei Cloud's product page still lists Pangu as one of five foundation models (LLM, multimodal, vision, prediction, scientific computing).[^20]

---

## V. Cloud and Agents: making reliability into a product

On **2026-06-05**, the Huawei Cloud INSPIRE conference was held in Shanghai. Huawei Cloud released / opened public beta of the enterprise agent platform **AgentArts (智果)**, and at the same time launched the open-source version **openJiuwen**, officially stating that its kernel shares more than 90% with the AgentArts enterprise edition; it also introduced the Agentic Huawei Cloud entry point "Zhiguoyuan" (智果园).[^12]

AgentArts is positioned as harness engineering: production-grade long-horizon tasks, enterprise-grade security, deep industry knowledge, full-link observability. Subsequent official documentation lists state persistence, task interruption and recovery, multi-instance state isolation, Agent behavior trace monitoring, an agent guard, runtime canary releases, session persistence, API / MCP gateway, and similar capabilities.[^21] These capabilities point to one judgment: what enterprises buy in an Agent is not "how many Skills it knows" but **whether it can recover after a failure and whether it can be investigated after an incident**.

Huawei Cloud's own operations are also changing. In 2025 Huawei's cloud computing business revenue was RMB 32.161 billion (RMB 72.075 billion including inter-segment transactions); the 2025 annual report says cloud services focused on core business to build competitiveness.[^11] At the conference Huawei Cloud claimed 1,037 consecutive days with zero major incidents and 99.95% availability for 10,000-card-level clusters in online service — all vendor figures.[^12] In July 2026, public material relayed that Gartner's 2026 Magic Quadrant for Cloud AI Infrastructure placed Huawei Cloud in the Leaders quadrant (the original has not been checked; recorded as a relay).[^22]

---

## VI. Terminals and physical AI: Xiaoyi, HarmonyOS, and robots

Huawei's terminal line is another separate history. HarmonyOS 1.0 was released on 2019-08-09; on 2024-10-22 came HarmonyOS NEXT (5.0), no longer dependent on AOSP; on 2025-06-20 it entered developer testing for HarmonyOS 6, formally released on October 22 of the same year; on 2026-09-07 HarmonyOS 7 was released.[^23] The 2025 annual report says that by the end of 2025 devices running HarmonyOS 5 and 6 exceeded 36 million, registered HarmonyOS ecosystem developers exceeded 10 million, and apps and services available in the app market exceeded 350,000.[^11]

**Xiaoyi** (小艺; overseas known as Celia) launched on 2018-10-26 with the Mate 20 series; after connecting to the Pangu model in 2023 it turned into an LLM assistant, and by August 2023 its phone edition in China exceeded 200 million monthly active users.[^24] From 2025, Huawei's official Xiaoyi page lists the **HarmonyOS Agent Framework (HMAF)** and the **A2A** agent protocol as system capabilities: support for voice, image, gesture and other multimodal input, app and device capabilities opened up, multi-agent collaboration, and communication with Agents from other platforms, frameworks, or vendors; the page says more than 80 app agent partners are already live.[^25]

But Huawei's own documentation also draws boundaries around capability. The official support page for "Xiaoyi Bangbangmang" (小艺帮帮忙) explicitly marks it as **in public beta** with limited supported models, with capabilities that include having the phone complete shopping, flight booking, and video downloads, and teaching a dedicated skill with one image, one sentence, or one demonstration.[^26] The FAQ for "Xiaoyi Phone Assistant" answers directly "why are answers inaccurate, wrong, or repeated": generative AI is uncertain, content is for reference only and users must judge for themselves.[^27] By this book's evidence stratification, these belong to "product available (public beta) + vendor admits limitations," and cannot be written as "Xiaoyi can already stably book flights for you."

Physical AI is an added branch in 2026. On **2026-06-05**, Huawei Cloud released the full-process embodied intelligence development platform **CloudRobo** (saying it would open public beta on June 30), and launched four "industry AI dream factories": smart healthcare, embodied intelligence, smart manufacturing, and scientific computing.[^12] In the more profitable car business, Huawei's 2025 intelligent automotive solutions revenue was RMB 45.018 billion, up 72.1% year on year.[^11] This shares the same "device–cloud–chip" logic with consumer terminals, cloud, and chips: Agents will sooner or later land on things that move.

---

## Appraisal

Huawei's annals are not a history of chip victory but a history of **turning constraints into system design**: when a single chip lags, scale up supernodes and clusters; when CUDA cannot be moved, open-source CANN and thicken the migration tools; when the model cannot reach the top of the chart, make Pangu into industry models and make the Agent platform a private-deployment business.

Two sets of hard 2026 figures show the substance: China Mobile's RMB 26.656 billion centralized procurement, with all shortlisted bidders from the Ascend ecosystem; and DeepSeek's data showing the 950DT's per-card inference efficiency at about 30–40% of NVIDIA's latest platform, yet priced, supplied, and supported so that it adds up. The generation gap has not disappeared; it has been partly filled by scale and price.

The risks sit in the same place: software ecosystem inertia, the problems once named in connection with CANN, the energy-efficiency arithmetic under 7nm, and capacity. China can build an AI stack that does not depend on NVIDIA, but it has not yet caught up on efficiency.

---

> 📖 See also [AI Infrastructure and Chips](../../treatises/AI基础设施与芯片_EN.md), [Geopolitics and Blockades](../../treatises/地缘与封锁_EN.md), [Treatise: China's Agent Ecosystem and Commercialization](../../treatises/中国Agent生态与商业化_EN.md), [Treatise: Agent Marketing Claims, Field Testing, and Reliability](../../treatises/Agent宣传、实测与可靠性_EN.md), [Treatise: China's Device and Vertical Agent Ecosystem](../../treatises/中国终端与垂直Agent生态_EN.md), [Annals: December 2026](../../annals/2026/12_EN.md), [The Annals of NVIDIA](./NVIDIA_EN.md), [Three Routes of Chinese AI](../../commentary/Three_Routes_of_Chinese_AI_EN.md).

---

*This biography was compiled by the Endfield Industrial Historian Team.*

---

[^1]: Huawei, "公司简介" (founded 1987; 213,000 employees; more than 170 countries and regions). https://www.huawei.com/cn/corporate-information
[^2]: U.S. Department of Commerce, BIS, "Addition of Entities to the Entity List" (Huawei and 68 non-US affiliates, effective 2019-05-16), 84 FR 22961, 2019-05-21. https://www.federalregister.gov/documents/2019/05/21/2019-10616/addition-of-entities-to-the-entity-list
[^3]: U.S. BIS, "Implementation of Additional Export Controls" (advanced computing and semiconductor manufacturing), 2022-10-07, 87 FR 62186. https://www.federalregister.gov/documents/2022/10/13/2022-21658/
[^4]: Semiconductor Industry Observer (半导体产业纵横), "华为：明年 Q1 推出昇腾 950PR 芯片" (Huawei Connect 2025, 2025-09-18; includes Xu Zhijun's quoted speech, the Atlas 950 / 960 and the 950PR / 950DT / 960 / 970 roadmap). https://www.163.com/dy/article/K9OP2VDL0552OH9Y.html
[^5]: TechInsights, "Huawei Mate 60 Pro — Kirin 9000s Die Analysis", 2023-08. https://www.techinsights.com/blog/huawei-mate-60-pro-teardown
[^6]: For a compilation of the process and EUV constraints see [Treatise: AI Infrastructure and Chips](../../treatises/AI基础设施与芯片_EN.md) §6.3; ASML's EUV export restrictions to China are the background described in that section.
[^7]: Financial Times, "Huawei's bug-ridden software hampers China's efforts to replace Nvidia in AI", 2024-09. https://www.ft.com/content/3dab07d3-3d97-4f3b-941b-cc8a21a901d6
[^8]: MLPerf Inference v4.0 Results, 2024; for the compilation of 910B parameters and training bottlenecks see [Treatise: AI Infrastructure and Chips](../../treatises/AI基础设施与芯片_EN.md) §4.1. https://mlcommons.org/benchmarks/inference-datacenter/
[^9]: SCMP, "Huawei's next-gen Ascend 910C AI chip reportedly in testing", 2024-08. https://www.scmp.com/tech/big-tech/article/3275000/huaweis-next-gen-ascend-910c-ai-chip-reportedly-testing
[^10]: Huawei Ascend, "Ascend 950PR" product page (128GB, 1.6TB/s, up to 1,784 TFLOPS, Lingqu 2.0 up to 2TB/s bidirectional bandwidth). https://www.hiascend.com/hardware/processor
[^11]: Huawei, "2025 年年度报告", 2026-03 (sales revenue RMB 880.941 billion, +2.2%; net profit RMB 68.036 billion; R&D expenses RMB 192.3 billion, 21.8% of revenue; cloud computing business RMB 32.161 billion, RMB 72.075 billion including inter-segment; intelligent automotive RMB 45.018 billion, +72.1%; 4 million Ascend developers, 3.8 million Kunpeng; 36 million HarmonyOS 5/6 devices). https://www.huawei.com/cn/annual-report/2025
[^12]: Huawei, "华为云发布 Agentic AI 系列新品 打造智能时代'硅基黑土地'", 2026-06-08 (conference 2026-06-05; 100,000-card-level clusters, 200 EFLOPS, AgentArts public beta, openJiuwen kernel sharing above 90%, Zhiguoyuan, CloudRobo, 1,037 days, 99.95%, ModelArts routing metrics — all vendor figures). https://www.huawei.com/cn/news/2026/6/inspire-agenticera-agenticinfra
[^13]: TechNode, "China Mobile places $3.9 billion order for 52,000 AI chips, all from Huawei's Ascend ecosystem", 2026-12-22. https://technode.com/2026/12/22/china-mobile-places-3-9-billion-order-for-52000-ai-chips-all-from-huaweis-ascend-ecosystem/
[^14]: Caixin (《财经》), "DeepSeek 披露，昇腾 950DT 推理性能约为 B200 四成", 2026-12-02 (relayed via QQ News; includes DeepSeek's disclosed Prefill 33%, Decode 42%, 138 vs 239 token/s, and price and delivery-cycle data). https://news.qq.com/rain/a/20261202A0DKZF00
[^15]: Ren et al., "PanGu-Σ: Towards Trillion Parameter Language Model with Sparse Heterogeneous Computing", arXiv:2303.10845, 2023-03-20 (1.085T parameters, 512 Ascend 910, MindSpore, 329B tokens, 6.3× throughput). https://arxiv.org/abs/2303.10845 ; "trained for more than 100 days" from Wikipedia, "盘古大模型" (auxiliary source): https://zh.wikipedia.org/wiki/%E7%9B%98%E5%8F%A4%E5%A4%A7%E6%A8%A1%E5%9E%8B
[^16]: Wikipedia, "盘古大模型" (Pangu 3.0 on 2023-07-07, 5.0 on 2024-06-21, E/P/U/S series; auxiliary source). https://zh.wikipedia.org/wiki/%E7%9B%98%E5%8F%A4%E5%A4%A7%E6%A8%A1%E5%9E%8B
[^17]: Wikipedia, "华为云" (in 2025 released a new-generation Ascend AI cloud service based on the CloudMatrix 384 supernode and announced the formal release of Pangu 5.5; auxiliary source). https://zh.wikipedia.org/wiki/%E5%8D%8E%E4%B8%BA%E4%BA%91
[^18]: Wikipedia, "盘古大模型" (2025-06-30 open-sourced the Pangu 7B dense model and Pangu Pro MoE 72B; auxiliary source). https://zh.wikipedia.org/wiki/%E7%9B%98%E5%8F%A4%E5%A4%A7%E6%A8%A1%E5%9E%8B
[^19]: Wikipedia, "盘古大模型," controversy section (the 2025-07-04 "Honest AGI" report and the 2025-07-05 Huawei Noah's Ark Lab statement; a one-sided relay with no independent conclusion, recorded as disputed). https://zh.wikipedia.org/wiki/%E7%9B%98%E5%8F%A4%E5%A4%A7%E6%A8%A1%E5%9E%8B
[^20]: Huawei Cloud, "盘古大模型 panguLM" product page (five foundation models). https://www.huaweicloud.com/product/pangu.html
[^21]: Huawei Cloud, AgentArts product documentation and latest updates (state persistence, task interruption and recovery, behavior trace monitoring, agent guard, etc.). https://support.huaweicloud.com/productdesc-agentarts/agentarts_03_0002.html ; https://support.huaweicloud.com/wtsnew-agentarts/index.html
[^22]: Wikipedia, "华为云" (2026-07-06 Gartner Magic Quadrant for Cloud AI Infrastructure, Leaders quadrant; a relay, the original not checked). https://zh.wikipedia.org/wiki/%E5%8D%8E%E4%B8%BA%E4%BA%91
[^23]: Wikipedia, "HarmonyOS" (2019-08-09, 2024-10-22 NEXT/5.0, 2025-06-20 HarmonyOS 6 developer testing, 2025-10-22 HarmonyOS 6 release, 2026-09-07 HarmonyOS 7; auxiliary source). https://zh.wikipedia.org/wiki/HarmonyOS
[^24]: Wikipedia, "小艺" (released 2018-10-26; connected to Pangu in 2023; phone edition in China over 200 million MAU in 2023-08; auxiliary source). https://zh.wikipedia.org/wiki/%E5%B0%8F%E8%89%BA
[^25]: Huawei Consumer Business, "小艺" official page (HarmonyOS Agent Framework HMAF, A2A protocol, 80+ app agent partners). https://consumer.huawei.com/cn/mobileservices/celia/
[^26]: Huawei Consumer Business, "小艺帮帮忙服务功能介绍" (in public beta, limited supported models). https://consumer.huawei.com/cn/support/content/zh-cn16073021/
[^27]: Huawei Consumer Business, "玩机助手智能体介绍" FAQ (acknowledges generative AI uncertainty). https://consumer.huawei.com/cn/support/content/zh-cn16065931/
