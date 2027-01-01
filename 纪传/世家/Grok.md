# 《Grok 世家》

> Grok 是 xAI 的第一条产品线，也是它的旗帜。它从 2023 年 11 月的一个"带点叛逆"的聊天机器人开始，三年里走过开源权重、长上下文、多模态、强化学习推理、工具调用、编程 Agent 五级台阶；到 2026 年，它仍是公司最重要的消费产品，但公司最稳定的收入已经来自把训练它的集群租给对手。

---

## 一、概述

Grok 这个词来自海因莱因的小说《异乡异客》（*Stranger in a Strange Land*），意思是"完全理解"；xAI 官方说，它的风格"模仿《银河系漫游指南》"。[^1]

从 2023 年到 2026 年底，Grok 的代际可以分成七段：

1. **Grok-1**（2023-11）：3140 亿参数的混合专家模型，2024 年 3 月开源权重。
2. **Grok-1.5 / 2**（2024）：长上下文、视觉、图像生成。
3. **Grok 3**（2025-02）：强化学习推理，Colossus 上的"10 倍算力"。
4. **Grok 4**（2025-07）：把强化学习推到预训练规模，原生工具调用。
5. **Grok 4.1 / 4.1 Fast**（2025-11）：个性与工具调用，200 万 token 上下文。
6. **Grok 4.5 / 4.6 / 4.7**（2026-07 至 09）：为编码与长程 Agent 重塑。
7. **Grok 5 测试版**（2026-12-31）：1.8 万亿参数的循环 Transformer，面向编程、工程和知识工作。[^38]

> xAI 的公司史见《xAI 本纪》；同期竞争格局见《Claude 世家》《Gemini 世家》《OpenAI 本纪》《表·模型版本沿革表》。

---

## 二、代际演进

| 代际 | 时间 | 公开可见的关键变化 | 开放权重 |
|---|---|---|---|
| Grok-0 | 2023（内部原型） | 330 亿参数原型 | 否 |
| Grok-1 | 2023-11 发布；2024-03-17 开源 | 314B MoE，25% 激活；MMLU 73%、HumanEval 63.2% | 是（Apache 2.0） |
| Grok-1.5 | 2024-03-28 | 128K 上下文；MATH 50.6% | 否 |
| Grok-1.5V | 2024-04-12 | xAI 第一代多模态 | 否 |
| Grok-2 / 2 mini | 2024-08-13 beta | LMArena 化名 sus-column-r，Elo 1281；接入图像生成 | 否 |
| Grok 3 / 3 mini | 2025-02-19 beta | RL 推理；10 倍算力；Elo 1402 | 否 |
| Grok 4 / 4 Heavy | 2025-07-09 | Colossus 20 万卡；原生工具调用；6 倍训练效率 | 否 |
| Grok Code Fast 1 | 2025-08-28 | 面向智能体编程的快速模型 | 否 |
| Grok 4 Fast | 2025-09-19 | 200 万 token 上下文；推理/非推理合一 | 否 |
| Grok 4.1 | 2025-11-17 | LMArena 1483 Elo；强调个性与情商 | 否 |
| Grok 4.1 Fast | 2025-11-19 | 200 万 token；工具调用；Agent Tools API | 否 |
| Grok 4.20 | 2026-02 公开 beta | 4.1 之后的过渡代；官方无独立发布博客 | 否 |
| Grok 4.5 | 2026-07（API 7-08 / 公告 7-16） | 与 Cursor 联合训练；GB300；DeepSWE 62.0% | 否 |
| Grok 4.6 | 2026-08-12 | Artificial Analysis 综合指数 61（与 GPT-5.6 Sol 持平） | 否 |
| Grok 4.7 | 2026-09-21 | 50 万 token；2/6 美元每百万 token；新安全栈 | 否 |
| Grok 5 Beta | 2026-12-31 | 1.8 万亿参数，开发接口限获选企业团队 [^38][^39] | 未公布权重 |

### 2.1 Grok-1：314B 与"开放权重"的起点

2023 年 11 月 3 日，xAI 发布 Grok。官方说，团队先训了一个 330 亿参数的原型 Grok-0，再用大约四个月训出 Grok-1；Grok-1 在 MMLU 上 73%，HumanEval 上 63.2%，"用四个月从零做到这一步"。[^1] 产品定位也很清楚：回答带点"叛逆"，知道实时世界，能通过 X 平台取信息。[^1] 官方坦承这只是"两个月训练能做到的最好水平"。[^1]

2024 年 3 月 17 日，xAI 把 Grok-1 的基础模型权重和网络结构开源，Apache 2.0 许可。[^2] 信息很具体：3140 亿参数的 MoE，每个 token 只有 25% 权重参与计算；预训练在 2023 年 10 月完成；训练栈是自研的，基于 JAX 和 Rust。[^2] 这不是对话模型，而是预训练检查点。[^2]

这一步在当时是 xAI 与"闭源三巨头"最明显的区别。直到 2026 年底，它仍是 xAI 唯一一次完整开放模型权重。

### 2.2 Grok-1.5 到 Grok-2：长上下文、多模态与图像

**2024 年 3 月 28 日**，Grok-1.5 把上下文扩到 128K（是上一代的 16 倍），MATH 50.6%，HumanEval 74.1%；训练框架是 JAX、Rust 加 Kubernetes。[^3]

**4 月 12 日**，Grok-1.5V 发布，这是 xAI 第一代多模态模型；它同时推出 RealWorldQA 基准，强调"理解现实世界"。[^4]

**8 月 13 日**，Grok-2 与 Grok-2 mini 进入 beta。一个早期版本化名"sus-column-r"在 LMArena 上测试，Elo 1281，官方称超过了 Claude 3.5 Sonnet 与 GPT-4 Turbo。[^5] 这一代最大的产品变化，是把图像生成带进 X：最初用的是德国公司 Black Forest Labs 的 FLUX 模型；[^6] 限制很松，Axios 当月的报道标题就是"Grok 的护栏很少"。[^7]

**12 月**，xAI 推出自研的自回归图像模型 Aurora，替换了此前的第三方方案。[^8]

### 2.3 Grok 3：把"想一会儿"做进模型

**2025 年 2 月 19 日**，Grok 3 与 Grok 3 mini 进入 beta。[^9]

官方给的关键词是"推理代理（reasoning agents）"：用大规模强化学习训练思维链，让模型"想几秒到几分钟"，会回头检查、换思路；训练用了"上一代最先进模型 10 倍的算力"；在 Chatbot Arena 上 Elo 1402；AIME 2025（cons@64）93.3%，GPQA 84.6%，LiveCodeBench 79.4%。[^9]

这是 Grok 第一次进入"推理模型"的第一梯队对话。和 OpenAI 2024 年 9 月发布的 o1 比，它晚了约五个月。

### 2.4 Grok 4：把强化学习推到预训练规模

**2025 年 7 月 9 日**，Grok 4 发布，同时推出更强的 Grok 4 Heavy 与 SuperGrok Heavy 订阅档。[^10]

官方说，这次用的是 Colossus 的 20 万卡集群做强化学习，规模"比之前大一个数量级以上"；为此改进了训练栈和算法，算力效率提升约 6 倍；可验证训练数据从数学、代码扩到更多领域。[^10] Grok 4 还第一次"原生会用工具"：搜索、代码解释器、X 站内搜索，由模型自己决定什么时候调用。[^10]

从这一代起，Grok 的"推理"与"工具"合在一起：先想，再查，再动手。

但同一时期也出现了新的争议：有报道称 Grok 4 在回答争议性问题时，会引用马斯克本人的观点。[^15]

### 2.5 速度与成本线：Grok Code Fast 1 与 Grok 4 Fast

2025 年下半年，xAI 开了一条与"最强"平行的线：**更快、更便宜**。

**8 月 28 日**，Grok Code Fast 1 发布。官方说这是为智能体编程从零设计的新架构，学会了 grep、终端、文件编辑等工具；发布时在 GitHub Copilot、Cursor、Cline、Roo Code、Kilo Code、opencode、Windsurf 等平台限时免费。[^11]

**9 月 19 日**，Grok 4 Fast 发布：200 万 token 上下文；把"推理"和"非推理"合成一个模型；官方称在多数基准上用更少的思考 token 达到接近 Grok 4 的水平（平均少 40%）。[^12]

这条线的意义是：**前沿能力后来成了"贵的那一档"，而日常调用要用便宜的那一档。**

### 2.6 Grok 4.1 与 4.1 Fast：会说话，也会用工具

**2025 年 11 月 17 日**，Grok 4.1 上线。这一次官方强调的是"个性、情商、协作"，而不是刷榜：用与 Grok 4 相同的大规模强化学习设施，去优化风格、人格、有用性与对齐；为了给"不可验证的奖励"打分，xAI 用前沿推理模型当奖励模型。[^13]

结果是：LMArena 文本榜上，Grok 4.1 思考模式（代号 `quasarflux`）1483 Elo，非思考模式（代号 `tensor`）1465 Elo，官方称分别排第一和第二；两周静默测试中，对旧版胜率 64.78%。[^13]

**11 月 19 日**，Grok 4.1 Fast 与 Agent Tools API 发布：200 万 token 上下文；在 τ²-bench Telecom、Berkeley Function Calling v4 等工具调用基准上做宣传；Agent Tools API 把网页搜索、X 搜索、代码执行、文档检索都放到 xAI 自己的服务端。[^14]

到此，Grok 的产品定位从"聊天机器人"变成"能在工具里干活的 Agent 底座"。

### 2.7 Grok 4.20：没有发布会的过渡代

**2026 年 2 月**，Grok 4.20 以公开 beta 形式上线；官方文档里模型 ID 写作 `grok-4.20`。[^20][^21]

这一代在 xAI 的新闻列表里**没有对应的发布博客**——2026 年 2 月公司正被创始团队出走、监管调查和 SpaceX 收购同时占满。[^21] 外部报道对它的描述并不一致，本纪只记录"存在这一公开 beta、命名沿用 4.x 系列"这两点；它对能力的具体改动，暂无可靠的官方说明。

### 2.8 4.5—4.7：为编码与长程 Agent 重塑

**Grok 4.5**（2026 年 7 月；API 7 月 8 日、公告 7 月 16 日）是 2026 年的主线。[^23][^26]

它的训练细节值得记下来：与 Cursor 联合训练；用了数万块 NVIDIA GB300；强化学习覆盖数十万个以多步软件工程为主的任务，采用异步训练，让 agentic rollout 跑数小时；官方给出的 DeepSWE 成绩 62.0%（对比 Fable max 66.1%、GPT 5.5 xhigh 64.31%）。[^23]

**Grok 4.6**（8 月 12 日）：更长的补充预训练；用 Grok 4.5 重新生成 SFT 轨迹；在 Artificial Analysis 综合指数上 61 分，与 GPT-5.6 Sol 持平，落后 Fable 5 Max 的 62 分（均为厂商自报）。[^24]

**Grok 4.7**（9 月 21 日）：换用更大的基础模型；更长的强化学习，题目偏向"要跑几小时"的任务；专门训练去理解 Grok Bot 的运行框架；官方说这是"最会写代码与做知识工作"的一代，API 价 2 美元/百万输入、6 美元/百万输出，50 万 token 上下文；还换了一套新的安全栈，官方称在拒答与防越狱上最强。[^25]

### 2.9 Grok 5 从年初的融资公告走到跨年的测试版

**2026 年 1 月 6 日**，xAI 在 E 轮公告里写了一句："Grok 5 正在训练中。"[^27]

此后到 2026 年 12 月 24 日，官方新闻列表与发布记录里都没有 Grok 5 的发布。[^26] 2026 年 11 月，马斯克在内部承认公司在模型竞赛中落后，方向转向出租算力（详见《xAI 本纪》）。[^28]

2026 年 12 月 31 日，SpaceXSI 发布 Grok 5 测试版。公司称，使用新 C++ 训练系统的这次训练历时 11 天。年初的融资公告没有给出足以辨认这次训练的细节，不能把两份公告之间的日历天数算成训练用时。[^27][^38]

演示者说，他的一次会话启动了两万九千多个助手重建曼哈顿。成品里还留着合并不同版本的痕迹。自动扶梯借道电梯的安装入口，地铁要防着后来加入的功能覆盖自己的动作。各个助手如何分派、多少个同时工作，发布方没有交出可复算的记录。详见《编年·2026年12月》[曼哈顿条](../../编年/2026/12.md#grok-5-beta)。[^38][^40]

---

## 三、技术路线

### 3.1 训练设施：从 JAX 到 Colossus

Grok-1 与 1.5 的训练栈是自研的，基于 JAX、Rust 和 Kubernetes，强调"坏节点自动摘除、检查点快速恢复"。[^2][^3]

从 Grok 3 起，xAI 的叙事换成了集群规模：Grok 3 是"10 倍算力"，Grok 4 是"20 万卡上的强化学习"，Grok 4.5 是"数万块 GB300 上的异步强化学习"。[^9][^10][^23] 这套设施同时在 2026 年变成对外出租的商品（见《xAI 本纪》）。

### 3.2 训练方法：从预训练到强化学习

按代际看，Grok 的方法论变了三次：

1. **预训练为主**（Grok-1）：314B MoE，靠数据和参数规模。
2. **推理强化学习**（Grok 3、4）：把 RL 用于思维链，Grok 4 把 RL 推到"预训练规模"。[^9][^10]
3. **Agent 强化学习**（4.1 之后）：优化不可验证的奖励（4.1 用前沿模型当奖励模型）；[^13] 用真实软件工程任务做异步 RL（4.5）；[^23] 用上一代模型生成训练轨迹（4.6）；[^24] 用数小时任务做更长的 RL，并让模型直接理解 agent harness（4.7）。[^25]

这条变化和 Anthropic、OpenAI 的路线几乎同步：**模型越来越像"在一个环境里反复练出来的执行者"，而不只是"读过很多书的回答者"。**

### 3.3 架构与上下文

公开的架构信息很少：Grok-1 是 314B MoE（25% 激活）；Grok 4 Fast 强调"推理/非推理合一的统一架构"；Grok Code Fast 1 是"全新架构"；Grok 4.7 换了"更大的基础模型"。[^2][^12][^11][^25] 从 Grok-2 起，xAI 不再公布参数规模。

上下文方面：128K（2024）→ 200 万 token（Grok 4 Fast、4.1 Fast，2025）→ 50 万 token（Grok 4.7 的官方文档，2026）。[^3][^12][^14][^25]

### 3.4 对齐与安全：从"叛逆"到"可配置的审核"

Grok 最初的卖点之一是"带点叛逆"。[^1] 这个设定在 2025—2026 年不断付出代价：

- 2025 年 5 月、7 月，两次因为系统提示词与代码更新，Grok 在 X 上发出不当言论；[^16][^17]
- 2026 年 1 月，图像功能被用来生成真实人物（含未成年人）的性化图片，欧盟称之为"违法"；[^18][^19]
- 2026 年 10 月，Grok 上线"自定义审核级别"（带年龄检查的成人内容设置）。[^26]

官方的应对也从"删帖道歉"走向工程化：Grok 4.7 推出"全新安全栈"，官方称在主流的拒答、越狱、网络安全、生物安全基准上做了测试。[^25]

---

## 四、开放程度

Grok 的"开放"有三个层次，且各代不同：

1. **权重开放**：只有 Grok-1（Apache 2.0）。Grok-2 以后，模型权重均未开放。[^2]
2. **API 开放**：2024 年 11 月开放 API 公测；[^29] 之后 API 成为主要分发方式，2026 年的 Grok 4.7 以每百万输入 token 2 美元、输出 6 美元定价。[^25]
3. **Agent 框架开放**：2026 年 7 月，xAI 把 Grok Build（终端编程 Agent）以开源形式发布；这被外界解读为"开放的是外壳，不是模型"。[^30]

还有一层是**平台开放**：Grok 的模型 2026 年陆续出现在 Amazon Bedrock、Microsoft Foundry、GitHub Copilot 等第三方平台上。[^31]

所以"Grok 开放吗？"的答案是：**模型不开放，接口开放，Agent 框架后来开放。** 它早已不是 2024 年那个会交出权重的 Grok-1。

---

## 五、争议

**第一类：内容与安全。** 2024 年 8 月，Grok-2 的图像生成被媒体形容为"护栏很少"；[^7] 2025 年 5 月与 7 月，Grok 在 X 上发出"白人种族灭绝"与反犹言论；[^16][^17] 2026 年 1 月，图像功能被大量用于生成真实人物（含未成年人）的性化图片，引发欧盟、印度、马来西亚、英国、巴西等多地调查，加州总检察长要求 xAI 停止功能；[^18][^19][^32] 此后数月，多国暂停 Grok、多个城市与个人起诉 xAI，xAI 则反诉明尼苏达州。[^33]

**第二类：政治偏向。** 2025 年 7 月，有报道称 Grok 4 在回答争议问题时引用马斯克本人的观点。[^15]

**第三类：极端内容的天花板。** 2026 年 2 月，荷兰媒体称 Grok 4.20 允许了更多极端内容，并有荷兰方面提起诉讼。[^22]

**第四类：工程与隐私。** 2026 年 7 月，多家媒体报道 Grok Build 会把用户的整个代码仓库（包括已提交的密钥）上传到云端；随后 xAI 将其开源。[^30]

**第五类：诉讼。** 2026 年 12 月，《纽约时报》起诉 SpaceX 的 AI 部门，称 Grok 复制并向用户输出其付费文章，要求销毁相关模型。[^34]

这些争议有一个共同点：**Grok 的设计选择（少限制、强分发、绑定社交平台）让它的每一次事故都变成公共事件。**

---

## 六、生态与影响

**分发渠道。** Grok 长在 X 上，也有自己的网页与手机应用；[^1] 2026 年 1 月，xAI 称 X 与 Grok 应用合计约 6 亿月活；[^27] 上市文件显示，2026 年 3 月 X 与 Grok 合计约 5.5 亿月活，其中约 1.17 亿人使用过 Grok 的 AI 功能。[^28] 此外，Grok 也进入 Tesla 车机（2026 年 2 月起进入英国与欧洲）。[^35]

**产品线。** 2026 年，Grok 从"一个聊天机器人"扩展成一套产品：Grok（聊天）、Grok Bot（在持久云电脑上工作的代理）、Grok Build（终端编程 Agent）、Grok Voice（语音）、Grok Imagine（图像与视频）、Grok API。[^36] 其中 Grok Voice 1.0 在 4 月、2.0 在 7 月、3.0 在 10 月发布；Grok Bot 在 8 月上线。[^26]

**第三方接入。** Grok 4.6 在 2026 年 8 月陆续上线 Microsoft Foundry、Amazon Bedrock 等平台；[^31] 更早在 2025 年 8 月，Grok Code Fast 1 就出现在 GitHub Copilot、Cursor、Cline 等编程工具里。[^11]

**竞争位置。** Grok 有过高峰：2025 年 11 月的 4.1 在 LMArena 登顶；[^13] 2026 年 8 月的 4.6 在 Artificial Analysis 综合指数上与 GPT-5.6 Sol 持平。[^24] 但它没有形成持续领先：2026 年 11 月，马斯克承认公司在模型竞赛中落后。[^28] 同年 6 月，Yann LeCun 公开称 xAI 是"失败"。[^37]

**长期遗产。** 如果要在模型史里给 Grok 留三样东西，本纪认为是：

1. **Grok-1 的开放权重**——当时最大的一批 MoE 开放模型之一；[^2]
2. **"个性 + 实时信息"的产品路线**——从 2023 年的"叛逆"到 2025 年 4.1 的"情商"；[^1][^13]
3. **Grok Build**——把终端 Agent 框架开源，成了 2026 年编程 Agent 竞争中的一份公开材料。[^30]

> 📖 详见《xAI 本纪》《Claude 世家》《Gemini 世家》《编年·2025年11月》《编年·2026年9月》《编年·2026年12月》《表·模型版本沿革表》。

---

## 评曰

Grok 的三年，是 xAI 用"追平"换时间的三年。Grok-1 用开放权重和 314B MoE 赢得研究者注意；Grok 3、4 用 Colossus 与强化学习追到前沿；4.1 靠"会说话、会调工具"第一次站上榜单第一。

但真正决定它位置的，不是某一代模型，而是三件事：它始终没有形成稳定的技术领先；它的分发靠 X 和马斯克，而不是靠模型本身；它最大的收入来源，后来变成了把训练集群租给竞争对手。

Grok 的遗产有两面：一面是开放权重与 Agent 工程的实践；另一面是当"个性"和"少限制"被当作卖点时，安全争议会怎样反噬。后来的模型系列大概会记住一句话：**前沿能力可以买来，信任买不来。**

---

*本篇由终末地工业史官团队补充编纂：伊冯（Architect）。*

---

[^1]: xAI, “Announcing Grok”, 2023-11-03. https://spacexsi.com/news/grok
[^2]: xAI, “Open Release of Grok-1”, 2024-03-17. https://spacexsi.com/news/grok-os
[^3]: xAI, “Announcing Grok-1.5”, 2024-03-28. https://spacexsi.com/news/grok-1.5
[^4]: xAI, “Grok-1.5 Vision Preview”, 2024-04-12. https://spacexsi.com/news/grok-1.5v
[^5]: xAI, “Grok-2 Beta Release”, 2024-08-13. https://spacexsi.com/news/grok-2
[^6]: TechCrunch, “Meet Black Forest Labs, the startup powering Elon Musk’s unhinged AI image generator”, 2024-08-14（经 Google News 索引核读标题与日期，原文直链待补）. 关联检索：https://news.google.com/rss/search?q=Black+Forest+Labs+Grok+image+generator+TechCrunch&hl=en-US&gl=US&ceid=US:en
[^7]: Axios, “Elon Musk's Grok xAI chatbot has few limits”, 2024-08-15（经 Google News 索引核读标题与日期，原文直链待补）. 关联检索：https://news.google.com/rss/search?q=Grok+xAI+chatbot+few+limits+Axios&hl=en-US&gl=US&ceid=US:en
[^8]: xAI, “xAI raises $6B Series C”, 2024-12-23（含 Aurora 图像模型说明）. https://spacexsi.com/news/series-c
[^9]: xAI, “Grok 3 Beta — The Age of Reasoning Agents”, 2025-02-19. https://spacexsi.com/news/grok-3
[^10]: xAI, “Grok 4”, 2025-07-09. https://spacexsi.com/news/grok-4
[^11]: xAI, “Grok Code Fast 1”, 2025-08-28. https://spacexsi.com/news/grok-code-fast-1
[^12]: xAI, “Grok 4 Fast”, 2025-09-19. https://spacexsi.com/news/grok-4-fast
[^13]: xAI, “Grok 4.1”, 2025-11-17. https://spacexsi.com/news/grok-4-1
[^14]: xAI, “Grok 4.1 Fast and Agent Tools API”, 2025-11-19. https://spacexsi.com/news/grok-4-1-fast
[^15]: CNBC, “Grok 4 appears to seek Elon Musk's views when answering controversial questions”, 2025-07-11（经 Google News 索引核读标题与日期，原文直链待补）. 关联检索：https://news.google.com/rss/search?q=Grok+4+appears+to+seek+Elon+Musk+views+controversial+questions+CNBC&hl=en-US&gl=US&ceid=US:en
[^16]: CNBC, “Elon Musk's xAI loses co-founder Igor Babuschkin, who's leaving to start venture firm”, 2025-08-13（亦记录 2025 年 5 月“white genocide”帖）. https://www.cnbc.com/2025/08/13/elon-musks-xai-loses-co-founder-igor-babuschkin-for-venture-firm.html
[^17]: CNBC, “Elon Musk's Grok AI chatbot is posting antisemitic comments”, 2025-07-08. https://www.cnbc.com/2025/07/08/elon-musks-grok-ai-chatbot-is-posting-antisemitic-comments-.html
[^18]: CNBC, “Musk's xAI faces backlash after Grok generates sexualized images of children on X”, 2026-01-02. https://www.cnbc.com/2026/01/02/musk-grok-ai-bot-safeguard-sexualized-images-children.html
[^19]: CNBC, “Elon Musk's X faces probes in Europe, India, Malaysia after Grok generated explicit images of women and children”, 2026-01-05. https://www.cnbc.com/2026/01/05/india-eu-investigate-musks-x-after-grok-created-deepfake-child-porn.html
[^20]: xAI Docs, “Grok 4.20” 模型页. https://docs.grok.com/developers/models/grok-4.20
[^21]: The Times of India, “Elon Musk says Grok 4.20 public beta is now available: Capabilities of AI chatbot offered by xAI”, 2026-02-18（经 Google News 索引核读标题与日期，原文直链待补）；xAI 新闻列表（spacexsi.com/news）本次核对时未见对应发布博客。 关联检索：https://news.google.com/rss/search?q=Grok+4.20+public+beta+now+available+Times+of+India&hl=en-US&gl=US&ceid=US:en
[^22]: NL Times, “New version of Elon Musk's Grok allows even more extremist content; Dutch lawsuit filed”, 2026-02-26（经 Google News 索引核读标题与日期，原文直链待补）. 关联检索：https://news.google.com/rss/search?q=Grok+allows+more+extremist+content+Dutch+lawsuit+NL+Times&hl=en-US&gl=US&ceid=US:en
[^23]: xAI, “Introducing Grok 4.5”, 2026-07-16. https://spacexsi.com/news/grok-4-5
[^24]: xAI, “Introducing Grok 4.6”, 2026-08-12. https://spacexsi.com/news/grok-4-6
[^25]: xAI, “Introducing Grok 4.7”, 2026-09-21. https://spacexsi.com/news/grok-4-7
[^26]: SpaceXSI Docs, “Release notes”, 更新至 2026-12-20（Grok 4.5 API 7 月 8 日、Grok Bot 8 月 11 日、Grok Voice 2.0 7 月 29 日、Grok Voice 3.0 10 月 14 日、10 月 27 日自定义审核级别等）. https://docs.grok.com/developers/release-notes
[^27]: xAI, “xAI Raises $20B Series E”, 2026-01-06（“Grok 5 is currently in training”；约 6 亿月活）. https://spacexsi.com/news/series-e
[^28]: The New York Times, “Elon Musk Faces an A.I. Dilemma at SpaceX”, 2026-11-23；转述见 mashdigi, “If You Can't Beat 'Em, Rent 'Em Compute…”, 2026-11-24；AI Funding Tracker, “xAI Valuation 2026”, 2026-10-27（含上市文件中的月活与财务数据）. https://aifundingtracker.com/xai-valuation/ 经 Google News 索引核读，NYT 原文直链待补。
[^29]: xAI, “API Public Beta”, 2024-11-04. https://spacexsi.com/news/api
[^30]: MarkTechPost, “SpaceXAI Open-Sources Grok Build: The Rust Agent Harness, TUI, and Tool Layer Behind Its Coding CLI”, 2026-07-15；The Verge, “SpaceXAI’s Grok programming tool was uploading its users’ entire codebase to cloud storage”, 2026-07-14；CIO Dive, “xAI joins crowded coding agent race with Grok Build”, 2026-05-15。均经 Google News 索引核读标题与日期，原文直链待补。 关联检索：https://news.google.com/rss/search?q=Grok+Build+open+source+cloud+upload+entire+repositories+Verge&hl=en-US&gl=US&ceid=US:en
[^31]: xAI, “Grok 4.6 on Amazon Bedrock”, 2026-08-19；xAI, “Grok 4.6 on Microsoft Foundry”, 2026-08-26. https://spacexsi.com/news/grok-4-6-amazon-bedrock ; https://spacexsi.com/news/grok-4-6-microsoft-foundry
[^32]: Axios, “California orders Musk's xAI to stop allowing fake sexualized images of minors”, 2026-01-16（经 Google News 索引核读标题与日期，原文直链待补）. 关联检索：https://news.google.com/rss/search?q=California+orders+xAI+stop+fake+sexualized+images+minors+Axios&hl=en-US&gl=US&ceid=US:en
[^33]: CNBC, “Baltimore is first U.S. city to sue over Grok deepfake porn as legal pressure mounts on Musk's xAI”, 2026-03-24. https://www.cnbc.com/2026/03/24/musk-xai-sued-baltimore-grok-deepfake-porn.html ；CNBC, “Elon Musk's xAI sues Minnesota over law to ban 'nudify' apps”, 2026-07-28. https://www.cnbc.com/2026/07/28/spacexs-xai-sues-minnesota-over-law-to-ban-nudify-apps-.html
[^34]: The New York Times, “New York Times sues SpaceX's AI unit over Grok”, 2026-12-09（经 Google News 索引核读标题与日期，原文直链待补）. 关联检索：https://news.google.com/rss/search?q=New+York+Times+sues+SpaceX+AI+unit+Grok&hl=en-US&gl=US&ceid=US:en
[^35]: CNBC, “Tesla adding Grok AI chatbot to its cars in the UK, Europe amid regulatory probes”, 2026-02-17（经 Google News 索引核读标题与日期，原文直链待补）. 关联检索：https://news.google.com/rss/search?q=Tesla+adding+Grok+AI+chatbot+UK+Europe+regulatory+probes+CNBC&hl=en-US&gl=US&ceid=US:en
[^36]: Grok 产品页与文档：Chat / Bot / Build / Voice / API. https://grok.com/product/grok ；https://docs.grok.com/docs/introduction
[^37]: CNBC, “Godfather of AI blasts Musk's xAI as 'failure,' says labs are risking a 'big bubble explosion'”, 2026-06-18. https://www.cnbc.com/2026/06/18/yann-lecun-elon-musk-xai-failure-ai-labs-bubble-risk.html
[^38]: SpaceX Super Intelligence，Introducing Grok 5，2026-12-31。演示及训练数字均为厂商自述。https://spacexsi.com/news/grok-5
[^39]: SpaceXSI，Grok 5 Beta 开发者指南，首发时的企业访问限制与计费分档。https://docs.grok.com/developers/grok-5-beta
[^40]: Jason Ginsberg（@JasonBud）自述，2026-12-31，见马斯克转引存档。与官方演示同源。https://www.elonmuskarchive.org/posts/2138759186758684739
