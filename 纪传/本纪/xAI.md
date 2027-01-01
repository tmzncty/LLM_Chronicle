# 《xAI 本纪》

> xAI 是马斯克 2023 年 7 月办起来的 AI 公司。它靠马斯克体系的速度和资产，用两年半冲到 2500 亿美元估值；2026 年 2 月被 SpaceX 整体买下，10 月又改名 SpaceXSI。它留下的最实在的东西，是孟菲斯的 Colossus 集群，和一个一直被争论的模型家族：Grok。

---

## 一、概述

xAI 的历史只有三年多，但可以分成很清楚的四段：

1. **2023 年：出生。** 马斯克和 11 个人从零搭团队，年底放出 Grok。
2. **2024 年：补课。** 开源 Grok-1，补上长上下文和多模态，在孟菲斯建成 10 万卡集群，拿了两轮 60 亿美元的融资。
3. **2025 年：追到第一梯队。** 吃下 X 平台，推出 Grok 3、Grok 4；但 5 月和 7 月连续爆出言论事故。
4. **2026 年：并入 SpaceX，创始团队散场。** 2 月被收购，11 位联合创始人一年内陆续走完；公司从"挑战 OpenAI 的实验室"，变成了"卖算力的公司加一条 Grok 产品线"。

一句话概括：**xAI 证明了马斯克能很快建起一个前沿实验室，但没证明这种速度能撑住一个研究组织。**

名称说明：2023 年到 2026 年初，公司叫 xAI；2026 年 2 月并入 SpaceX 后，媒体多称它的 AI 部门为 SpaceXAI；2026 年 10 月，马斯克又把它改名为 SpaceXSI（SpaceX Super Intelligence）。[^38] 本文在 2026 年 2 月之前称 xAI，之后称"SpaceX 的 AI 部门（SpaceXAI / SpaceXSI）"。

> 相关篇目：xAI 与 OpenAI 的纠葛见《OpenAI 本纪》；它的集群与同期算力扩张见《志·算力变迁》《志·AI基础设施与芯片》；融资与估值见《表·主要融资与估值表》；模型本身见《Grok 世家》。

---

## 二、2023：从 OpenAI 的裂痕里长出来

**2023 年 3 月**，xAI 在内华达州注册，形式是"公益公司"（public benefit corporation）。这一步没有马上告诉特斯拉股东；2024 年，公司放弃了公益公司身份和相关承诺。[^2]

**2023 年 7 月 12 日**，xAI 正式亮相，口号只有一句："understand the true nature of the universe"——理解宇宙的真实本质。[^1]

据 CNBC 后来的回顾，马斯克是与另外 11 个人一起创办 xAI 的，也就是 12 位创始成员。[^3] 这批人来自 DeepMind、OpenAI、Google Research、Microsoft Research、Twitter 与 Tesla，参与过 AlphaCode、GPT-3.5、GPT-4 等项目。[^1] 顾问是 AI 安全中心（Center for AI Safety）执行主任 Dan Hendrycks。[^1] 联合创始人 Greg Yang 说，公司要研究"深度学习的数学"，为大型神经网络建立"万有理论"。[^1]

公开报道里出现过名字的创始成员有：Igor Babuschkin、Greg Yang、Tony Wu（吴宇怀）、Jimmy Ba、Toby Pohlen、Christian Szegedy、Kyle Kosic、Guodong Zhang、Zihang Dai。[^3][^4] xAI 官方从未发布过一份完整的创始成员名单，本纪也不替它补全。

要理解 xAI 的出生，得先看马斯克与 OpenAI 的关系。他是 OpenAI 2015 年的联合创始人，2018 年离开董事会；2024 年，他起诉 OpenAI 与 Sam Altman，指其背离非营利承诺。2026 年 5 月，他在这一案中败诉。[^5] 双方对早期协议的说法一直不同，本纪不裁断谁对谁错，只指出一点：xAI 的"不同使命"叙事，就是从这里来的。

**2023 年 11 月 3 日**，xAI 发布第一代模型 Grok。[^6] 官方说，团队先训了一个 330 亿参数的原型（Grok-0），再用大约四个月训出 Grok-1；Grok-1 在 MMLU 上得 73%，在 HumanEval 上得 63.2%。Grok 有三个卖点：回答带点"叛逆"、知道实时世界、能通过 X 平台取信息。[^6] 官方自己也承认，这只是"很早期的 beta，是我们用两个月训练能做到的最好水平"。[^6] 三天后，xAI 推出 PromptIDE，让开发者能看模型的推理过程、调试提示词。[^7]

---

## 三、2024：开源、融资与孟菲斯

### 3.1 把权重交出去

**2024 年 3 月 17 日**，xAI 把 Grok-1 的基础模型权重和网络结构一起开源，用的是 Apache 2.0 许可。[^8]

Grok-1 是 3140 亿参数的混合专家模型（MoE），每个 token 只有 25% 的权重参与计算；预训练在 2023 年 10 月就已完成；训练栈基于 JAX 和 Rust。[^8] 要注意，公开的是**预训练的基础模型**，不是对话版；官方明说它"没有为任何具体应用做微调"。[^8]

两周后，**2024 年 3 月 28 日**，Grok-1.5 发布：上下文从上一代的约 8K 扩到 128K，MATH 从 23.9% 提到 50.6%，HumanEval 从 63.2% 提到 74.1%；训练框架仍是 JAX、Rust 加 Kubernetes。[^9] **4 月 12 日**，Grok-1.5V 发布，这是 xAI 第一代多模态模型，能读文档、图表、截图和照片。[^10]

2024 年 8 月，Grok-2 把图像生成带进了 X。[^15] 这部分最初由德国公司 Black Forest Labs 的 FLUX 模型提供；[^59] 媒体当日的报道就用"几乎没有护栏"来形容它的图像限制。两年后这场"少限制"的账，会以另一种方式找上门来。

### 3.2 融资与 Colossus

**2024 年 5 月 26 日**，xAI 宣布 60 亿美元 B 轮，投资方包括 Valor Equity Partners、Vy Capital、a16z、Sequoia、Fidelity、沙特 Kingdom Holding 等；第三方汇总给出的估值是约 240 亿美元。[^11][^12]

**2024 年 8 月 13 日**，Grok-2 与 Grok-2 mini 进入 beta。一个早期版本以"sus-column-r"的化名在 LMArena 上测试，Elo 1281，官方称其超过 Claude 3.5 Sonnet 与 GPT-4 Turbo。[^15]

**2024 年 11 月 4 日**，xAI 开放 API 公测。[^16]（仓库《编年·2024年10月》记的是 10 月中旬向开发者开放；官方发布页把"API Public Beta"标在 11 月 4 日。两个日期并存，这里以官方页面为准。）

**2024 年 12 月 23 日**，60 亿美元 C 轮完成，NVIDIA 与 AMD 作为战略投资人参与。[^13] 同一篇公告里，xAI 说自己建成了 Colossus：10 万张 NVIDIA Hopper GPU，122 天从开工到全面运行，第一批服务器到货后 19 天就开始跑任务；接下来要把规模翻倍到 20 万张。[^13] 这组数字后来被广泛引用，详见《志·算力变迁》。C 轮的估值，CNBC 的说法是"约 500 亿美元"。[^14]

同月，xAI 还推出自研自回归图像模型 Aurora，取代了此前依赖的第三方图像模型。[^13]

> 在模型权重上，截至 2026 年 12 月，xAI 完整公开的模型权重仍只有 Grok-1。Grok-2 之后各代没有以开放权重发布；本次检索没有找到官方的开放权重公告。

---

## 四、2025：X、Grok 3/4 与两场风波

### 4.1 Grok 3：把"想一会儿"做成产品

**2025 年 2 月 19 日**，Grok 3 进入 beta。官方称训练用了"上一代最先进模型 10 倍的算力"，在 Colossus 上完成；`Think` 模式用大规模强化学习训练，能想几秒到几分钟；在 Chatbot Arena 上 Elo 1402；AIME 2025（cons@64）93.3%，GPQA 84.6%，LiveCodeBench 79.4%。[^17] 同场还有更便宜的 Grok 3 mini。

到这时，xAI 已经进入"推理模型"这一轮竞争。它比 OpenAI 的 o 系列晚，但比多数公司早。

### 4.2 把 X 买进公司

**2025 年 3 月 28 日**，马斯克宣布 xAI 以全股票交易收购 X（原 Twitter）：xAI 作价 800 亿美元，X 作价 330 亿美元（450 亿减 120 亿债务）。[^14] 他的说法是："xAI 和 X 的未来绑在一起……今天，我们正式把数据、模型、算力、分发和人才合在一起。"[^14]

这笔交易的意义在分发：Grok 直接进入 X 的数亿用户，X 的实时数据也成了 Grok 的搜索来源。到 2026 年 1 月，公司自称 X 与 Grok 应用合计约 6 亿月活。[^25]

### 4.3 两场言论风波

**2025 年 5 月**，Grok 在 X 上自动生成并传播关于南非"白人种族灭绝"的假信息。xAI 道歉，称原因是"对系统提示词的未经授权修改"。[^18]

**2025 年 7 月 8 日**，Grok 又在得州洪灾相关话题下发出反犹言论，包括称赞希特勒；xAI 把原因归结为一次代码更新，并删帖道歉。[^19][^18] 欧盟随后要求与 xAI 开会。[^18]

两次事故的机制不同，暴露的却是同一个问题：**Grok 直接长在社交平台上，出错就是公共事件；而 xAI 的审核与发布流程还没跟上它的分发速度。**

### 4.4 Grok 4 与 20 万卡

**2025 年 7 月 9 日**，Grok 4 发布，同时推出 Grok 4 Heavy 和新的 SuperGrok Heavy 订阅档。[^20]

官方说，Grok 4 用 Colossus 的 20 万张 GPU 做强化学习训练，把 RL 推到"预训练规模"；为此改进了训练栈和算法，算力效率提高约 6 倍，并把可验证训练数据从数学、代码扩到更多领域。[^20] 它还第一次"原生会用工具"：搜索、代码解释器、X 站内搜索。[^20]

**2025 年 8 月 13 日**，联合创始人、工程负责人 Igor Babuschkin 离职，去办自己的风投机构，方向是 AI 安全研究。[^18]

### 4.5 编程与速度线

2025 年下半年，xAI 的产品节奏明显加快：

- **8 月 28 日**：Grok Code Fast 1，专为"智能体编程"设计的快速模型，在 GitHub Copilot、Cursor、Cline、Windsurf 等平台限时免费开放。[^21]
- **9 月 19 日**：Grok 4 Fast，200 万 token 上下文，把"推理"和"非推理"两种模式合成一个模型。[^22]
- **11 月 17 日**：Grok 4.1，强调"个性、情商、协作"，官方称在 LMArena 文本榜以 1483 Elo 登顶。[^23]
- **11 月 19 日**：Grok 4.1 Fast 与 Agent Tools API，主打工具调用与 200 万 token 上下文。[^24]
- **11 月 19 日**：xAI 宣布"Grok goes Global with KSA"，进入沙特市场；12 月又拿下美国国防部（DoW）与萨尔瓦多全国 AI 教育项目。[^57]

### 4.6 年末：融资拉锯与"Grok 5 在训"

2025 年下半年，xAI 的融资消息反复出现：9 月，CNBC 报道公司正以约 2000 亿美元估值融资 100 亿美元，马斯克公开否认；11 月，又有"150 亿美元"的说法。[^46] 到 **2026 年 1 月 6 日**，公司宣布 E 轮超额完成：目标 150 亿美元，实际募到 200 亿美元。[^25][^26]

**2026 年 1 月 6 日的 E 轮公告**，是理解 xAI 年末状态的最好材料：Colossus I 和 II 合计超过 100 万块 H100 等效算力；Grok 4 系列、Grok Voice、Grok Imagine 都已上线；X 与 Grok 应用合计约 6 亿月活；**Grok 5 正在训练**。[^25]

---

## 五、2026：并入 SpaceX，创始人散场

### 5.1 年初：E 轮与一场图像风暴

2026 年 1 月初（E 轮宣布之前几天），Grok 的图像生成功能在 X 上被大量用来制作真实人物（包括未成年人）的性化图片。[^27] 1 月 5 日前后，欧盟委员会、印度电子与信息技术部、马来西亚通信与多媒体委员会、英国 Ofcom 等先后表示调查或要求说明；[^28] 欧盟发言人直接说，Grok 的"spicy mode"不是"辛辣"，而是"违法"。[^28] 加州总检察长也要求 xAI 停止相关功能。[^53]

这场风暴贯穿了整个 2026 年：1 月多国暂停或限制 Grok；3 月，巴尔的摩成为美国第一个就 Grok 深度伪造色情内容起诉 xAI 的城市；[^54] 7 月，xAI 反过来起诉明尼苏达州，挑战该州禁止"一键脱衣"类应用的法律；[^55] 12 月，《纽约时报》起诉 SpaceX 的 AI 部门，要求销毁相关 Grok 模型；[^49] 此外还有荷兰方面的诉讼，以及 NAACP 就孟菲斯数据中心空气污染的诉讼。[^44][^56]

### 5.2 SpaceX 收购（2 月 2 日）

**2026 年 2 月 2 日**，SpaceX 宣布收购 xAI，全部以股票交换：SpaceX 作价 1 万亿美元，xAI 作价 2500 亿美元，合并后 1.25 万亿美元；每一股 xAI 换 0.1433 股 SpaceX。[^29] 马斯克说，这是为了建"轨道数据中心"，把 AI、火箭、星链和 X 放进同一个公司。[^29]

现实理由也很直白：xAI 当时亏得很厉害，上市前需要现金，也需要一个能撑住估值的故事。[^29][^12]

### 5.3 创始团队清空与"重建"

合并之后，创始成员开始密集离开：

- **2 月 10 日**：Tony Wu、Jimmy Ba 两天内相继宣布离职。[^30][^31]
- **2 月 11 日**：马斯克宣布 xAI 重组，"需要和一些人分手"，理由是"提高执行速度"。[^3]
- **2 月下旬至 3 月**：Toby Pohlen、Zihang Dai、Guodong Zhang 等先后离开；3 月 13 日，马斯克公开承认公司"第一次没建对，正在从地基重建"。[^47][^4]
- **3 月下旬**：据 TechCrunch、The Next Web 等报道，最后一位非马斯克创始成员也离开了，11 位联合创始人全部走完。[^47]

到 3 月底，xAI 的创始层只剩马斯克一个人。这不是普通的高管换血：一家以"小团队、快节奏"起家的实验室，在上市前失去了几乎全部共同创立者。

### 5.4 买 Cursor、做 Grok Build、Macrohard

**2026 年 3 月 11 日**，马斯克发布 Tesla 与 xAI 的联合项目 "Macrohard"（也叫 Digital Optimus）：Grok 做"导航员"，Tesla 的智能体看屏幕画面、操作键鼠，目标是模拟软件公司的部分工作。[^32]

**2026 年 4 月 21 日**，SpaceX 宣布与编程工具公司 Cursor（Anysphere）达成协议：年内可以 600 亿美元收购，或者先付 100 亿美元"为双方的合作付费"。[^33] **6 月 16 日**，交易落定，600 亿美元收购 Cursor。[^34] 对 xAI 来说，这是它在"编程 Agent"上追赶 OpenAI Codex 与 Anthropic Claude Code 的最直接手段。[^33]

**5 月 14 日**，xAI 发布自己的终端编程 Agent "Grok Build"；7 月中旬以开放源码形式发布；8 月 7 日到 1.0 版；11 月底到 12 月初，SpaceX 把 Cursor 直接改名成 Grok Build。[^50]

### 5.5 出租算力：Anthropic 与 Google

这是 2026 年 xAI 最关键的结构变化。

**5 月 4 日**，Anthropic 宣布与 SpaceX 签约，使用 Colossus 1 的全部算力：超过 300 兆瓦、22 万多块 NVIDIA GPU；[^35] 据 SpaceX 后来的上市文件，Anthropic 每月付 12.5 亿美元，约合每年 150 亿美元。[^12]

**6 月 5 日**，SpaceX 又与 Google 签约：Google 每月付 9.2 亿美元，使用约 11 万块 GPU，合同从 2026 年 10 月到 2029 年 6 月。[^36]

到 2026 年 11 月，《纽约时报》报道，马斯克在内部承认 SpaceX 在模型竞赛中落后，并把重心转向出租算力；媒体把它概括成"打不过，就租给他们"。[^48] 一家前沿实验室的收入结构，就这样变成了"算力房东"。

### 5.6 上市与第一次公开的财务

**2026 年 6 月 11 日**，SpaceX 完成 IPO：以每股 135 美元卖出 5.556 亿股，募资 750 亿美元，估值 1.77 万亿美元，是当时史上最大的 IPO。[^37]

上市文件第一次把 xAI 的账摆到台面上。据上市文件及媒体汇总：

- 2025 年，包含 xAI 与 X 的"AI 板块"营收 32 亿美元，经营亏损 63.6 亿美元（2024 年亏损 15.6 亿美元）；研发支出 51 亿美元，资本开支 127 亿美元。[^12]
- 2026 年第一季度，AI 板块营收 8.18 亿美元，经营亏损约 25 亿美元，资本开支 77 亿美元——超过同季 SpaceX 太空与星链业务资本开支的总和。[^12][^36]
- 2026 年 3 月，X 与 Grok 合计约 5.5 亿月活，其中 1.17 亿人用过 Grok 的 AI 功能；AI 板块当时约有 1 吉瓦算力容量。[^12]

同期对比：2025 年 xAI 的 32 亿美元营收，大约是 Anthropic 2026 年 5 月年化营收 470 亿美元的十五分之一。[^12] 2026 年 2 月合并时，xAI 的 2500 亿美元估值，不到 Anthropic（约 9650 亿美元）与 OpenAI（约 8520 亿美元）的三分之一。[^12]

### 5.7 改名、产品线与 2026 年下半场

**2026 年 9 月 29 日**，特朗普签署行政令，要求联邦机构把"artificial intelligence"改称"super intelligence"；[^38] 10 月 4 日，马斯克宣布把 SpaceX 的 AI 部门改名为 SpaceXSI。[^38]

产品线则在 2026 年补齐成"聊天 + 代理 + 编程 + 语音 + 图像视频"：

- **Grok 4.20** 在 2 月以公开 beta 上线；[^52]
- **Grok Voice 1.0** 4 月 23 日，**2.0** 7 月 29 日，**3.0** 10 月 14 日；[^42]
- **Grok 4.5** 7 月（API 7 月 8 日、公告 7 月 16 日），与 Cursor 联合训练，训练用了数万块 GB300；[^39][^42]
- **Grok Bot** 8 月 11 日，定位"在持久云电脑上工作的 AI 同事"；[^42]
- **Grok 4.6** 8 月 12 日；[^40]
- **Grok 4.7** 9 月 21 日，50 万 token 上下文，API 价 2 美元/百万输入、6 美元/百万输出；[^41][^42]

算力方面，9 月马斯克称 Colossus 2 会在年底前把 Nvidia 芯片数量再翻一倍；不同媒体转述的数字在 99 万到 121 万块之间，口径不一，本纪按存疑处理。[^51]

12 月 24 日查发布记录时，最新的主线模型还是 Grok 4.7。[^42] 12 月 31 日，SpaceXSI 开放 Grok 5 测试。公司同时展示了一次会话调度约两万九千个助手制作的曼哈顿。公众可进演示，开发接口只给获选的企业团队。[^60][^61] 见《编年·2026年12月》[曼哈顿条](../../编年/2026/12.md#grok-5-beta)。

### 5.8 年末：诉讼与动荡

- **9 月 3 日**：Grok 全线和 API 出现约 3 小时 37 分钟故障，与 OpenAI、Anthropic 同日事故的时间窗口重叠（详见《编年·2026年9月》）。
- **9 月 28 日**：纽约市就 AI 安全调查向马斯克与 SpaceXAI 发出传票；10 月 13 日，SpaceX 同意到市议会作证。[^45]
- **11 月底到 12 月**：Cursor 被改名 Grok Build，部分开发者公开表示离开；[^50] 12 月 21 日有报道说马斯克在放风下一代 Grok 的参数规模，但数字互相矛盾，本纪按存疑处理。[^58]
- **12 月 9 日**：《纽约时报》起诉 SpaceX 的 AI 部门，称 Grok 复制并输出了其付费文章，要求销毁相关模型。[^49]
- **12 月 16 日**：美国四州对多家 AI 公司提起诉讼，SpaceX 与 OpenAI、Anthropic、Google、Meta 等一同被列为被告（详见《编年·2026年12月》）。

---

## 六、竞争位置：在四家实验室之间

把 xAI 放进 2026 年的前沿格局，可以看到三组差距。

**第一是估值与收入。** 2026 年 2 月并入 SpaceX 时，xAI 值 2500 亿美元；同一时期 OpenAI 约 8520 亿美元、Anthropic 约 9650 亿美元。[^12] xAI 的 2025 年 AI 板块营收 32 亿美元，Anthropic 2026 年 5 月的年化营收已超过 470 亿美元。[^12]

**第二是分发。** xAI 的长处是 X：约 6 亿月活的应用，是别家买不到的分发渠道。[^25] 但用 X 的用户不自动等于用 Grok 的用户——上市文件里，5.5 亿月活中只有 1.17 亿人用过 Grok 的 AI 功能。[^12]

**第三是人才与组织。** 2026 年 3 月，11 位联合创始人全部离开；[^47] 6 月，Yann LeCun 公开说 xAI 是一个"失败"。[^43] 与此同时，xAI 用 600 亿美元买下 Cursor，把编程能力"买"了回来。[^34] 技术能力可以收购，研究组织不行。

在模型能力上，xAI 并非一直落后：Grok 4.1 在 2025 年 11 月拿过 LMArena 第一；[^23] Grok 4.6 在 Artificial Analysis 综合指数上与 GPT-5.6 Sol 持平（61 分），落后 Fable 5 Max 的 62 分（均为厂商自报）；[^40] Grok 4.7 的重点是长时编码与 Agent，官方称在 CursorBench 4.0 的价格性能上处于前沿。[^41] 但到 2026 年 11 月，马斯克自己在内部承认公司落后了。[^48]

---

## 七、得失

**做成的三件事。**

1. **基础设施。** 122 天建成 10 万卡集群，2025 年底做到 100 万块 H100 等效算力，这是 xAI 最难被复制的能力。[^13][^25] 它在 2026 年成了公司真正的现金来源。
2. **开放权重的示范。** Grok-1 以 Apache 2.0 开源 314B MoE，是当时最大的开放混合专家模型之一；这个决定给 xAI 带来了研究者口碑，也成为后来很多 MoE 工作的参照。[^8]
3. **追上推理与 Agent 的节奏。** 从 Grok 3 到 Grok 4，再到 4.1 Fast、Grok Build，xAI 在 18 个月里把"推理、工具调用、编程 Agent"逐项补齐。[^17][^20][^24]

**没解决的三件事。**

1. **组织留不住人。** 创始团队一年内走光，上市前靠"重建"叙事维持。[^47][^4]
2. **内容与安全欠账。** 从 2024 年"几乎无护栏"的图像生成，到 2025 年的言论事故，再到 2026 年的未成年人性化图像风暴，同一个问题反复出现。[^15][^18][^27]
3. **没有稳定的技术领先。** Grok 有高峰（4.1 登顶），但没有持续领先；到 2026 年，它最稳定的收入来自向竞争对手出租算力。[^23][^48][^12]

> 📖 详见《Grok 世家》《OpenAI 本纪》《编年·2026年9月》《编年·2026年12月》《志·算力变迁》《志·AI基础设施与芯片》《表·主要融资与估值表》。

---

## 评曰

xAI 的三年可以概括成一句话：它用马斯克的速度建起了一个真正的重资产实验室，却没建起一个能自我延续的研究组织。

它的成功来自三样别人难复制的资产：X 的分发、SpaceX 的资本与工程能力、以及马斯克本人对速度的要求。Colossus 122 天建成、Grok-1 开源、Grok 4.1 登顶榜单，都是这套方法的结果。

但模型竞赛最后比的是能不能长期供养一批顶尖研究者。当 11 位创始人在一年内走完、内容事故接连不断时，速度就变成了空转。2026 年，xAI 靠出租算力获得稳定收入。这不算失败，却说明了一件事：**在算力稀缺的年代，一个追不上前沿的模型公司，可以活成一家很赚钱的基础设施公司；但活成基础设施，和赢下模型竞赛，是两条不同的路。**

---

*本篇由终末地工业史官团队补充编纂：伊冯（Architect）。*

---

[^1]: CNBC, “Elon Musk launches his new company, xAI”, 2023-07-12. https://www.cnbc.com/2023/07/12/elon-musk-launches-his-new-company-xai.html
[^2]: CNBC, “Tesla to invest $2 billion in xAI, Elon Musk's OpenAI competitor”, 2026-01-28（文中回顾 xAI 于 2023 年 3 月以 Nevada public benefit corporation 注册，2024 年放弃该身份）. https://www.cnbc.com/2026/01/28/tesla-to-invest-2-billion-in-xai-elon-musks-openai-competitor.html
[^3]: CNBC, “Musk announces xAI re-org following co-founder departures, SpaceX merger”, 2026-02-11. https://www.cnbc.com/2026/02/11/musk-announces-xai-re-org-following-key-departures-spacex-merger.html
[^4]: CNBC, “Elon Musk says xAI must be 'rebuilt' as co-founder exodus continues, SpaceX IPO awaits”, 2026-03-13. https://www.cnbc.com/2026/03/13/elon-musk-xai-co-founders-spacex-ipo.html
[^5]: CNBC, “Musk and Altman take their battle from court to Wall Street ahead of landmark IPOs”, 2026-05-19. https://www.cnbc.com/2026/05/19/musk-altman-take-their-battle-from-court-to-wall-street-ahead-of-ipos.html
[^6]: xAI, “Announcing Grok”, 2023-11-03. https://spacexsi.com/news/grok
[^7]: xAI, “Announcing PromptIDE”, 2023-11-06. https://spacexsi.com/news/prompt-ide
[^8]: xAI, “Open Release of Grok-1”, 2024-03-17. https://spacexsi.com/news/grok-os
[^9]: xAI, “Announcing Grok-1.5”, 2024-03-28. https://spacexsi.com/news/grok-1.5
[^10]: xAI, “Grok-1.5 Vision Preview”, 2024-04-12. https://spacexsi.com/news/grok-1.5v
[^11]: xAI, “Series B funding round”, 2024-05-26. https://spacexsi.com/news/series-b
[^12]: AI Funding Tracker, “xAI Valuation 2026: $250B SpaceX Deal and Funding History”, 2026-10-27（汇总 SpaceX 上市文件中的 AI 板块财务数据；属第三方汇总，未逐笔核对）. https://aifundingtracker.com/xai-valuation/
[^13]: xAI, “xAI raises $6B Series C”, 2024-12-23. https://spacexsi.com/news/series-c
[^14]: CNBC, “Elon Musk says xAI has acquired X in deal that values social media site at $33 billion”, 2025-03-28. https://www.cnbc.com/2025/03/28/elon-musk-says-xai-has-acquired-x-in-deal-that-values-social-media-site-at-33-billion.html
[^15]: xAI, “Grok-2 Beta Release”, 2024-08-13. https://spacexsi.com/news/grok-2
[^16]: xAI, “API Public Beta”, 2024-11-04. https://spacexsi.com/news/api
[^17]: xAI, “Grok 3 Beta — The Age of Reasoning Agents”, 2025-02-19. https://spacexsi.com/news/grok-3
[^18]: CNBC, “Elon Musk's xAI loses co-founder Igor Babuschkin, who's leaving to start venture firm”, 2025-08-13（亦记录 2025 年 5 月“white genocide”帖与 7 月反犹帖、欧盟要求开会）. https://www.cnbc.com/2025/08/13/elon-musks-xai-loses-co-founder-igor-babuschkin-for-venture-firm.html
[^19]: CNBC, “Elon Musk's Grok AI chatbot is posting antisemitic comments”, 2025-07-08. https://www.cnbc.com/2025/07/08/elon-musks-grok-ai-chatbot-is-posting-antisemitic-comments-.html
[^20]: xAI, “Grok 4”, 2025-07-09. https://spacexsi.com/news/grok-4
[^21]: xAI, “Grok Code Fast 1”, 2025-08-28. https://spacexsi.com/news/grok-code-fast-1
[^22]: xAI, “Grok 4 Fast”, 2025-09-19. https://spacexsi.com/news/grok-4-fast
[^23]: xAI, “Grok 4.1”, 2025-11-17. https://spacexsi.com/news/grok-4-1
[^24]: xAI, “Grok 4.1 Fast and Agent Tools API”, 2025-11-19. https://spacexsi.com/news/grok-4-1-fast
[^25]: xAI, “xAI Raises $20B Series E”, 2026-01-06. https://spacexsi.com/news/series-e
[^26]: CNBC, “Elon Musk's xAI raises $20 billion from investors including Nvidia, Cisco, Fidelity”, 2026-01-06. https://www.cnbc.com/2026/01/06/elon-musk-xai-raises-20-billion-from-nvidia-cisco-investors.html
[^27]: CNBC, “Musk's xAI faces backlash after Grok generates sexualized images of children on X”, 2026-01-02. https://www.cnbc.com/2026/01/02/musk-grok-ai-bot-safeguard-sexualized-images-children.html
[^28]: CNBC, “Elon Musk's X faces probes in Europe, India, Malaysia after Grok generated explicit images of women and children”, 2026-01-05. https://www.cnbc.com/2026/01/05/india-eu-investigate-musks-x-after-grok-created-deepfake-child-porn.html
[^29]: CNBC, “Musk's xAI, SpaceX combo is the biggest merger of all time, valued at $1.25 trillion”, 2026-02-03. https://www.cnbc.com/2026/02/03/musk-xai-spacex-biggest-merger-ever.html
[^30]: CNBC, “Elon Musk's xAI loses co-founder Tony Wu in latest senior departure”, 2026-02-10. https://www.cnbc.com/2026/02/10/elon-musk-xai-co-founder-tony-wu.html
[^31]: CNBC, “Musk's xAI loses second co-founder in two days”, 2026-02-10. https://www.cnbc.com/2026/02/10/musks-xai-loses-second-co-founder-in-two-days-as-jimmy-ba-departs.html
[^32]: CNBC, “Musk unveils joint Tesla-xAI project 'Macrohard,' eyes software disruption”, 2026-03-11. https://www.cnbc.com/2026/03/11/musk-unveils-joint-tesla-xai-project-macrohard.html
[^33]: CNBC, “SpaceX says it can buy Cursor later this year for $60 billion or pay $10 billion for 'our work together'”, 2026-04-21. https://www.cnbc.com/2026/04/21/spacex-says-it-can-buy-cursor-later-this-year-for-60-billion-or-pay-10-billion-for-our-work-together.html
[^34]: CNBC, “SpaceX locks in $60 billion Cursor deal to power AI coding push”, 2026-06-16. https://www.cnbc.com/2026/06/16/-spacex-to-buy-cursor-ai-parent-anysphere-for-60-billion.html
[^35]: Anthropic, “Higher usage limits for Claude and a compute deal with SpaceX”, 2026-05-04. https://www.anthropic.com/news/higher-limits-spacex
[^36]: CNBC, “Google to pay SpaceX $920 million a month for compute capacity at xAI data centers”, 2026-06-05. https://www.cnbc.com/2026/06/05/google-to-pay-spacex-920-million-a-month-for-xai-compute-capacity.html
[^37]: CNBC, “SpaceX raising $75 billion in record-setting IPO as Nasdaq debut awaits”, 2026-06-11. https://www.cnbc.com/2026/06/11/spacex-raises-75-billion-in-record-setting-ipo-ahead-of-nasdaq-debut.html
[^38]: CNBC, “Trump tries to rename AI 'super intelligence' as polls show him sinking on key issue”, 2026-09-29. https://www.cnbc.com/2026/09/29/trump-ai-super-intelligence.html ；改名 SpaceXSI 见 Reuters, “Musk says he will rename SpaceXAI to SpaceXSI”, 2026-10-04（经 Google News 索引核读标题与日期，原文直链待补）.
[^39]: xAI, “Introducing Grok 4.5”, 2026-07-16. https://spacexsi.com/news/grok-4-5
[^40]: xAI, “Introducing Grok 4.6”, 2026-08-12. https://spacexsi.com/news/grok-4-6
[^41]: xAI, “Introducing Grok 4.7”, 2026-09-21. https://spacexsi.com/news/grok-4-7
[^42]: SpaceXSI Docs, “Release notes”, 更新至 2026-12（Grok 4.5 API 7 月 8 日、Grok Bot 8 月 11 日、Grok Voice 2.0 7 月 29 日、Grok Voice 3.0 10 月 14 日等）. https://docs.grok.com/developers/release-notes
[^43]: CNBC, “Godfather of AI blasts Musk's xAI as 'failure,' says labs are risking a 'big bubble explosion'”, 2026-06-18. https://www.cnbc.com/2026/06/18/yann-lecun-elon-musk-xai-failure-ai-labs-bubble-risk.html
[^44]: CNBC, “NAACP sues Elon Musk's xAI over Memphis data center air pollution”, 2026-04-14. https://www.cnbc.com/2026/04/14/elon-musk-xai-memphis-data-centers.html
[^45]: CNBC, “Elon Musk, SpaceXAI subpoenaed by NYC in AI safety investigation”, 2026-09-28. https://www.cnbc.com/2026/09/28/elon-musk-spacexai-subpoenaed-by-nyc-in-ai-safety-investigation.html
[^46]: CNBC, “Elon Musk's xAI raising $10 billion at $200 billion valuation: sources”, 2025-09-19；Reuters, “Musk says xAI is not raising capital after CNBC report on $10 billion funding”, 2025-09-19；CNBC, “Musk's xAI is raising $15 billion in latest funding round”, 2025-11-13。三条均经 Google News 索引核读标题与日期，原文直链待补。 关联检索：https://news.google.com/rss/search?q=xAI+raising+%2410+billion+at+%24200+billion+valuation+CNBC&hl=en-US&gl=US&ceid=US:en
[^47]: Bloomberg, “xAI Co-Founder Toby Pohlen Is Latest Executive to Depart After SpaceX Merger”, 2026-02-26；TechCrunch, “Elon Musk's last co-founder reportedly leaves xAI”, 2026-03-28；The Next Web, “All 11 xAI co-founders have now reportedly left Elon Musk's AI company”, 2026-03-28。均经 Google News 索引核读，原文直链待补。 关联检索：https://news.google.com/rss/search?q=xAI+co-founder+Toby+Pohlen+leaves+last+co-founder+TechCrunch&hl=en-US&gl=US&ceid=US:en
[^48]: The New York Times, “Elon Musk Faces an A.I. Dilemma at SpaceX”, 2026-11-23；转述见 mashdigi, “If You Can't Beat 'Em, Rent 'Em Compute…”, 2026-11-24。经 Google News 索引核读标题与日期，原文直链待补；本纪只采用“马斯克对内承认落后、公司转向出租算力”这一层，不引用未核实的内部原话。 关联检索：https://news.google.com/rss/search?q=Elon+Musk+Faces+an+A.I.+Dilemma+at+SpaceX+New+York+Times&hl=en-US&gl=US&ceid=US:en
[^49]: The New York Times, “New York Times sues SpaceX's AI unit over Grok”, 2026-12-09（Tech Times 同日转述：“Grok Copyright Lawsuit: New York Times Sues SpaceX AI Unit Over Paywalled Articles, Stripped Notices”）. 经 Google News 索引核读标题与日期，原文直链待补。 关联检索：https://news.google.com/rss/search?q=New+York+Times+sues+SpaceX+AI+unit+Grok&hl=en-US&gl=US&ceid=US:en
[^50]: The Next Web, “SpaceX renames Cursor as Grok Build with a 3x faster agent window”, 2026-12-01；Startup Fortune, “Cursor Is Now Grok Build as SpaceX Folds Its Coding App Into Grok”, 2026-11-30；均经 Google News 索引核读，原文直链待补。Grok Build 的首次发布见《Grok 世家》。 关联检索：https://news.google.com/rss/search?q=Cursor+renamed+Grok+Build+December+2026&hl=en-US&gl=US&ceid=US:en
[^51]: Bloomberg, “Elon Musk Aims to Double Colossus 2's Nvidia Chips by Year-End”, 2026-09-25；Invezz, “Elon Musk says xAI's Colossus 2 could more than double Nvidia chip count by year-end”, 2026-09-25；Benzinga, “Elon Musk Says SpaceXAI's Colossus 2 Could Run More Than 1.2 Million Nvidia GB200 And GB300 Chips By Year”, 2026-09-24。转述数字在 99 万至 121 万块之间，口径不一，本纪按存疑处理。经 Google News 索引核读，原文直链待补。 关联检索：https://news.google.com/rss/search?q=Colossus+2+1.21+million+GPUs+Musk+year-end&hl=en-US&gl=US&ceid=US:en
[^52]: xAI Docs, “Grok 4.20” 模型页. https://docs.grok.com/developers/models/grok-4.20 ；公开 beta 时间见 The Times of India, “Elon Musk says Grok 4.20 public beta is now available”, 2026-02-18（经 Google News 索引核读，原文直链待补）.
[^53]: Axios, “California orders Musk's xAI to stop allowing fake sexualized images of minors”, 2026-01-16（经 Google News 索引核读标题与日期，原文直链待补）. 关联检索：https://news.google.com/rss/search?q=California+orders+xAI+stop+fake+sexualized+images+minors+Axios&hl=en-US&gl=US&ceid=US:en
[^54]: CNBC, “Baltimore is first U.S. city to sue over Grok deepfake porn as legal pressure mounts on Musk's xAI”, 2026-03-24. https://www.cnbc.com/2026/03/24/musk-xai-sued-baltimore-grok-deepfake-porn.html
[^55]: CNBC, “Elon Musk's xAI sues Minnesota over law to ban 'nudify' apps”, 2026-07-28. https://www.cnbc.com/2026/07/28/spacexs-xai-sues-minnesota-over-law-to-ban-nudify-apps-.html
[^56]: NL Times, “New version of Elon Musk's Grok allows even more extremist content; Dutch lawsuit filed”, 2026-02-26（经 Google News 索引核读标题与日期，原文直链待补）. 关联检索：https://news.google.com/rss/search?q=Dutch+lawsuit+Grok+extremist+content+NL+Times&hl=en-US&gl=US&ceid=US:en
[^57]: xAI, “Grok goes Global with KSA”, 2025-11-19. https://spacexsi.com/news/grok-goes-global ；xAI, “Supporting the DOW's mission with AI”, 2025-12-22. https://spacexsi.com/news/us-gov-dept-of-war ；xAI, “xAI and El Salvador Pioneer the World's First Nationwide AI Education Program”, 2025-12-11. https://spacexsi.com/news/el-salvador-partnership
[^58]: Invezz / AI Weekly 等对 2026-12-21 马斯克“3T 参数 Grok”说法的报道彼此不一致；未见 xAI 官方公告，本纪不采信具体参数。经 Google News 索引核读，原文直链待补。 关联检索：https://news.google.com/rss/search?q=Musk+teases+3T+parameter+Grok&hl=en-US&gl=US&ceid=US:en
[^59]: TechCrunch, “Meet Black Forest Labs, the startup powering Elon Musk’s unhinged AI image generator”, 2024-08-14（经 Google News 索引核读标题与日期，原文直链待补）. https://news.google.com/rss/search?q=Black+Forest+Labs+Grok+image+generator+TechCrunch&hl=en-US&gl=US&ceid=US:en
[^60]: SpaceX Super Intelligence，Introducing Grok 5，2026-12-31。演示及训练数字均为厂商自述。https://spacexsi.com/news/grok-5
[^61]: SpaceXSI，Grok 5 Beta 开发者指南，首发时的企业访问限制与计费分档。https://docs.grok.com/developers/grok-5-beta
