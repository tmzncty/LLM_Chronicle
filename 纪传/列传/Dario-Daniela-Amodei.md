# 《阿莫代兄妹合传》——Dario 与 Daniela Amodei

> **记事断限：2026 年 11 月 12 日。** 本篇并记 Anthropic 联合创始人 Dario Amodei、Daniela Amodei。二人是兄妹，但**亲属关系并不自动解释经营决定**；合传的依据是二人分别负责研究方向和组织管理，在同一个可查的公司治理过程中持续共事。两人仍在世，本文不是功过定论。英文名字按公司正式文件拼写（中文译法亦见“阿莫代伊”）；人物经历以同时代公告、论文和 2026 年美国证券申报材料为主要依据。

## 一、到同一家公司之前：两个不同的职业起点

**Dario Amodei** 起初不是以软件创业者的身份进入研究界。Anthropic 2026 年向美国证券交易委员会（SEC）提交的招股说明书，列出他在 Stanford University 获物理学学士学位，在 Princeton University 获生物物理学博士学位，随后于 Stanford University School of Medicine 从事博士后研究。2007 年的 Hertz Fellowship 及获奖论文情况，也可从 Hertz Foundation 的人物资料中查到。那些关于实验物理与生物系统的经历，至少说明他进入大模型领域前的学术训练，不必再编造一段“从小便要创造 AI”的童年故事。[^1][^2]

他于 2015 年进入 Google Brain，2016 年 7 月加入 OpenAI，后来任研究副总裁。履历的年月有 SEC 申报作依据；至于某项技术决策最初由谁提出，不能由职位推断。[^1]

**Daniela Amodei** 的职业起点不同。招股说明书记载她在 University of California, Santa Cruz 获英语文学学士学位，2013 年至 2018 年在支付公司 Stripe 从事包括风险管理在内的工作；2018 年 10 月至 2020 年 12 月在 OpenAI 先后担任过 **工程经理、人员管理副总裁、安全与政策副总裁**等职位。把她简写为“运营副总裁”、只把她看作兄长身边负责融资的人，会抹去当时组织管理、政策及安全职责的变化。[^1]

一个人从研究神经系统的实验室转到机器学习研究组织；另一个人从支付公司的风险岗位转到 AI 实验室的工程与治理岗位。两条经历最终在 OpenAI 相交。这样的并置不是为了制造“技术与人文的天作之合”，而是为了交代后来 Anthropic 的两个决策位置从何而来。

## 二、OpenAI 的最后一年：研究与组织不是一件事

2020 年 1 月，《Scaling Laws for Neural Language Models》发表。作者依次列为 Jared Kaplan、Sam McCandlish、Tom Henighan、Tom B. Brown、Benjamin Chess、Rewon Child、Scott Gray、Alec Radford、Jeffrey Wu 与 Dario Amodei。论文研究模型、数据与计算量之间的经验关系。Dario 是作者之一，但第一作者是 Kaplan；将规模定律归为 Dario 单独“发现”，不符合论文原始署名。[^3]

同年 12 月 29 日，OpenAI 发布组织更新，宣布 Dario 将离开，并特别指出他与 **Ilya Sutskever 共同负责研究方向**、参与 GPT-2 和 GPT-3 的工作。这个公告告诉我们其机构职务与公开认可的贡献，却没有完整叙述他离开的个人原因；不能把后来的 Anthropic 理念逆向填入其离职时的私人动机。[^4]

Daniela 同期也离开 OpenAI。根据后来的 SEC 申报，她在 OpenAI 的任职跨越人员、工程、安全和政策事务。公司治理史上这些往往被技术史书略去，因为它们不像新模型那样有一张 benchmark 表可以传播；但研究机构能不能长期运作，取决于人员分工、决策权限、风险识别、对外政策与计算资源一样真实的制度安排。这里不推论她曾独自制定哪些尚无原始文书可证的政策。[^1]

两人离开 OpenAI 后共同筹建 Anthropic。把两人的去留都解释成“安全派出走”，固然方便叙事，却压缩了真实组织的复杂性；本传先记录**何时离开、做过什么职务、后来创建了什么结构**，不把媒体常用的派系标签当作原因。

## 三、2021 年创立 Anthropic：兄妹并非全部创办者

SEC 2026 年申报将 **2021 年 1 月创立 Anthropic 的七名原始共同创办者**列为 Dario Amodei、Daniela Amodei、Tom Brown、Jack Clark、Jared Kaplan、Sam McCandlish、Christopher Olah。Dario 自创办以来任 CEO 和董事；Daniela 自创办以来任总裁和董事，并在 2026 年申报时担任董事会主席。最常见的叙事往往只提“阿莫代兄妹创办 Anthropic”；这份申报至少证明，公司在拟议上市的特别表决权结构中如何界定七名成员。[^1]

**还须补记 Benjamin Mann。**招股说明书的第 19 条脚注特意承认：Mann 自 2021 年 1 月公司创立起就是重要参与者，因参与创立而常被称为联合创始人；但他不属于上市拟设的 Founder LLC，也不在拟议发行完成后以 Continuing Founder 身份决定 Class F 股份如何表决。此处既不能因七人名单就抹掉 Mann，也不能因他被称作“联合创始人”就声称其享有与七人相同的特别表决权。**历史参与、公司正式定义与具体权利是三个问题。**[^1]

其他共同创办者也不是陪衬。Kaplan 与 McCandlish参与规模定律研究，Tom Brown参与大规模模型训练研究，Chris Olah长期研究神经网络可解释性，Jack Clark专注技术治理与公共沟通。他们各自具体掌管了什么工作，应从论文署名及机构材料再核证；不能因为一项研究恰好发生在 Anthropic，就全部记在 CEO 名下。[^1][^3]

创办公司的方式，本身已体现一种组织选择：不在大学内单立非营利研究所，而是在美国法律框架下设立 **Public Benefit Corporation（公益公司，PBC）**，一边训练前沿模型，一边承担融资、产品与治理的连续决策。PBC 是可核对的公司法律形式，**并不是“公司已经实现安全目标”的认证**。[^1]

## 四、把“安全”做成可以实施的研究与制度

2022 年 12 月，Anthropic 研究团队发表《Constitutional AI: Harmlessness from AI Feedback》。第一作者是 **Yuntao Bai**，Dario 是几十位共同作者之一，Daniela 不在论文作者名单中。文章提出在模型自我批评、修订和 AI 反馈中使用明确的原则，以减少某些人工偏好标注需求。这项研究不是一个人“提出全部 Constitutional AI”可以替代的工作；它也不是对 RLHF 的简单完全废弃，而是包含监督微调与基于 AI 反馈的强化学习等具体步骤。[^5]

2023 年 3 月，Anthropic 推出 Claude。公司在发布公告中称此前与 Notion、Quora、DuckDuckGo 等伙伴开展封闭测试，现将产品更广泛地开放为聊天与 API 服务。这能证明当时的发布计划和企业宣称，不能证明长期使用可靠性已获独立确认。[^6]

同年 3 月，Anthropic 发表《Core views on AI safety》，解释公司为什么认为强大模型带来重要收益与风险。文稿属于**机构的自我说明**，不能把每一个判断自动改写为 Dario 或 Daniela 单独的口述。2023 年 9 月，公司又发布第一版 Responsible Scaling Policy（RSP），根据模型能力风险设计评估与防护层级；政策可以记录为组织承诺，执行效果则需要持续核查。[^7][^8]

也是在 2023 年 9 月，Anthropic 公开介绍 **Long-Term Benefit Trust（LTBT，长期公益信托）**。其设计意图是让一组不以公司财务利益为中心的受托人，逐步取得选任和免除部分、最终多数董事的权力。董事会如何平衡股东利益、受影响者利益及公益使命，在这里不再只是公司伦理宣言，而变成要靠股权类别、董事任免和章程落实的规则。法律安排是否最终有效，历史上仍须观察。[^9]

这一节需要分开几件事：**Dario 有共同研究作者、研究管理和 CEO 的角色；Daniela 参与公司管理、政策治理并担任总裁与董事；论文作者群体、董事会、信托受托人各自还有独立权责**。既不能因为 Dario 常在发布会上发言就取消其他人，也不能把 Daniela 仅概括为“负责商业化”。

## 五、2024—2026：安全判断与资本约束同时增长

2024 年 10 月，Dario 以个人署名发表《Machines of Loving Grace》，讨论强大 AI 可能带来的医学、经济与社会收益。他在文中强调，自己重视风险不等于认为 AI 主要会带来灾难；文章同时承认这些未来图景包含推测。这份署名文章可以作为**他的公开思想材料**，但不是对将来社会变化的既定预测。[^10]

此后，Anthropic 在 Claude、编程工具和 Agent 系统上迅速扩展，计算成本与资本需求随之进入公司史。到 2026 年 10 月 26 日，公司公开提交 IPO 注册文件；11 月 10 日递交修订稿，并宣布开展拟议首次公开募股的路演。**截至 Anthropic 11 月 10 日的公告，注册文件尚未生效**，拟议发行不能写成已完成上市。发行细节与估值随监管、市场与公司修订而变化，不宜在人物传中提前算“上市后身价”。[^1][^11]

特别值得记录的是，2026 年 11 月的 S-1/A 把两项可能相互牵制的制度安排写在一起：**发行完成前**，公司计划向七位原始共同创办者组成的 Founder LLC 发行一股 Class F 特别表决权股份，使其在通常股东事项上拥有合计 **50.1% 表决权**，包括选任非 Class T 董事；另一方面，长期公益信托 LTBT 所持 Class T 股份一般有权选任和免除构成董事会多数的 Class T 董事。文件又说明 LTBT **不直接管理日常业务或制定公司策略**，并对部分董事的提名、罢免设有额外程序。**截至 11 月 10 日此发行尚属拟议，不能将待发行结构写成已经全部生效。**股东表决、董事任免与实际经营权因此应分别书写，不能混说成“创始人已完全交权”或“信托只是一纸空文”。[^1][^11]

在这项制度里，Dario 作为 CEO 负责公司经营，Daniela 作为总裁及董事长承担不同的组织责任；七位共同创办者的股权安排与信托受托人的选任权，也同时影响他们可做的决定。一个标榜长期安全的前沿 AI 公司要从私人融资进入公开证券市场，究竟能否兼顾投资者要求、研发投入与公共使命，仍是待事实验证的问题，而非已经写好的结论。

## 六、人物互见、简年表与史料考异

| 时间 | Dario Amodei | Daniela Amodei | 互见 |
|---|---|---|---|
| 2013—2016 | 生物物理学博士后后进入 Google Brain | 在 Stripe 从事包括风险管理在内的工作 | 《志·前史》 |
| 2016—2018 | 进入 OpenAI，从事模型研究 | 2018 年进入 OpenAI，历任工程、人员与政策岗位 | 《OpenAI 本纪》 |
| 2020-01 | 共同署名规模定律论文 | 在 OpenAI 从事组织工作 | 《论·Scaling Law 的终结与重生》 |
| 2020-12 | OpenAI 宣布 Dario 离职 | SEC 履历载 Daniela 同月结束 OpenAI 任职 | 《OpenAI 本纪》 |
| 2021-01 | Anthropic 七位创办者之一，任 CEO | 七位创办者之一，任总裁 | 《Anthropic 本纪》 |
| 2022—2023 | 共同署名 Constitutional AI 等论文；发表公司风险理念 | 参与共同创办机构的治理与运营；具体分工依正式文件 | 《Claude 世家》《志·模型对齐技术演进》 |
| 2023-09 | 公司实施 RSP 与 LTBT | 公司实施 RSP 与 LTBT | 《志·AI伦理与治理》 |
| 2026-10—11 | 以 CEO 身份列在 S-1/A 文件 | 以总裁、董事长身份列在 S-1/A 文件 | 《Anthropic 本纪》《编年·2026年11月》 |

**史料考异与待续：**

1. **人物的功劳与创办身份不能用职位代替。**公司传记可说 Dario 领导过研究组织，不能把 Kaplan 作为第一作者的规模定律或 Bai 作为第一作者的 Constitutional AI 改写为“Dario 独创”；Daniela 的工程、人事、安全政策工作也不能笼统当成财务行政。SEC 正文界定七名原始共同创办者，但第 19 条脚注明确记录 Benjamin Mann 的早期创办参与及其不享有 Founder LLC/Continuing Founder 权利，后续研究须同时保留这两层记录。
2. **两人离开 OpenAI 的原因**不由 2020 年 OpenAI 公告和 2026 年 SEC 履历直接证明；若要讨论内部冲突或个人决定，须另核当事人的同时代公开记录与独立报道。
3. **2023 年 LTBT** 公告解释的是意图及当时构造；2026 年 S-1/A 是后来的法律披露。其间章程、股权及人员会变化，不能拿最终设计当作 2021 年已全部实施的事实。
4. **IPO 与特别股权生效时点**：文件提交、监管生效、路演、定价、实际交易属于不同日期与法律动作；拟议发行完成前将设立的 Class F / Founder LLC 控制安排，不可写作已实际生效。本文只据 2026-11-10 可核的公开资料记录“拟议发行与路演”，不宣称完成上市。
5. **资料来源的身份**：公司公告和招股说明书是直接材料，但招股说明书仍包含公司自述及前瞻性信息；独立结果与当事人未公开动机均不由此自动得到验证。
6. **网页快照待归档（snapshot pending）**。本次只建立可追溯脚注与关键原文定位，未在仓库 `sources/` 生成 HTML 快照，不得写成已完成保存。

## 评曰

Dario 与 Daniela 走向同一家公司的路径并不相同：前者经由生物物理与机器学习研究进入技术领导岗位，后者从风险管理进入人员、工程、安全与政策工作。两人共同创办 Anthropic，不是把“研究”与“管理”简单拼接，而是不得不同时回答两个具体问题：模型能力怎样继续提高，以及谁有权决定这种能力如何部署。2022 年的研究论文、2023 年的风险分级与公益信托、2026 年的招股文件，分别留下了技术、制度和资本的不同证据。它们表明公司尝试把公共使命嵌入经营结构，却还不能证明所有冲突已经解决。二人及其同僚仍在其中行动，史家只宜记所见，不宜提前论定成败。

---

*据原始论文、机构公告和 Anthropic 2026 年 S-1/A 公开申报初校于 2026-11-12。尚待同时代采访与独立研究复核。*

[^1]: Anthropic, PBC, Amendment No. 2 to Form S-1, filed 2026-11-10, 特别见 “Management—Executive Officers”“Our Co-Founders”“Our Governance Structure and Its Goals”. https://www.sec.gov/Archives/edgar/data/2130357/000162828026072484/anthropicpbc-sx1ax2.htm
[^2]: Hertz Foundation, “Dario Amodei, PhD”, biography. https://www.hertzfoundation.org/people/dario-amodei/
[^3]: Jared Kaplan et al., “Scaling Laws for Neural Language Models”, 2020-01. https://arxiv.org/abs/2001.08361
[^4]: OpenAI, “Organizational update from OpenAI”, 2020-12-29. https://openai.com/index/organizational-update/
[^5]: Yuntao Bai et al., “Constitutional AI: Harmlessness from AI Feedback”, 2022-12. https://arxiv.org/abs/2212.08073
[^6]: Anthropic, “Introducing Claude”, 2023-03-14. https://www.anthropic.com/news/introducing-claude
[^7]: Anthropic, “Core views on AI safety: When, why, what, and how”, 2023-03-08. https://www.anthropic.com/news/core-views-on-ai-safety
[^8]: Anthropic, “Introducing Anthropic’s Responsible Scaling Policy”, 2023-09-19; 及版本沿革. https://www.anthropic.com/news/anthropics-responsible-scaling-policy ; https://www.anthropic.com/responsible-scaling-policy
[^9]: Anthropic, “The Long-Term Benefit Trust”, 2023-09-19；注意页面含后续更新附注. https://www.anthropic.com/news/the-long-term-benefit-trust
[^10]: Dario Amodei, “Machines of Loving Grace: How AI Could Transform the World for the Better”, 2024-10. https://darioamodei.com/essay/machines-of-loving-grace
[^11]: Anthropic, “Anthropic launches roadshow for proposed initial public offering”, 2026-11-10（公告明确注册尚未生效）. https://www.anthropic.com/news/roadshow-launch
