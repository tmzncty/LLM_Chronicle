# The Annals of Tencent

> Tencent is not the fastest runner in the large-model race. Its route continues the logic it used to build WeChat: do not rush to define the strongest model; first wire the model into the entry points the most people already use. By 2026 this route had taken a measurable shape — combined MAU of WeChat and Weixin reached 1.449 billion; the company says WorkBuddy is China's most-used AI application by token consumption; and on the enterprise side ADP writes Agent runtime hours onto the bill. It keeps answering the same question: **when model capability can be bought, open-sourced, and commoditized, who still holds distribution and runtime.**

---

## I. Overview

Tencent's AI assets can be seen in three layers:

| Layer | Tencent's form | Status at the end of 2026 |
|---|---|---|
| Model | Hunyuan (overseas abbreviated as Hy from 2026) | Hy3 and Hy4 series released under Apache 2.0 |
| Entry points | WeChat, QQ, Tencent Docs, Tencent Meeting | Combined WeChat MAU 1.449 billion; ClawBot integrated into WeChat |
| Execution and enterprise | WorkBuddy, ima, QClaw, Tencent Cloud ADP | WorkBuddy is the most used (company's own figure); ADP bills by runtime |

Tencent's historical position in this book is not "making China's strongest model" but **connecting Agents to WeChat's 1.4 billion people**, while selling AgentOps on the enterprise and developer side. Its strength is distribution and scenarios; its shortfall is the model starting point and verifiable reliability data.

---

## II. Background: a company that made entry points

Tencent was founded in Shenzhen in 1998; its founders were five people including Ma Huateng (马化腾), Zhang Zhidong (张志东), Chen Yidan (陈一丹), Xu Chenye (许晨晔), and Zeng Liqing (曾李青).[^1] It launched QQ in 1999 and WeChat on 2011-01-21; WeChat later grew from instant messaging into a super-app spanning payments, mini programs, and Channels, and also became the default distribution mouth for almost all of Tencent's AI products.[^2]

This background determined how Tencent entered the large-model field. It lacks neither users, scenarios, nor cash flow; what it lacked was a leading position in model capability itself. In the same period, Alibaba released Qwen weights batch by batch, Baidu wired ERNIE Bot into search, and ByteDance used a price war to round up developers; Tencent's choice was slower and clung more closely to its own assets: **put the model into its own products first, then talk about the outside.**

---

## III. Hunyuan and Yuanbao: putting the model into its own products first

In **September 2023**, Tencent released the Hunyuan large model, initially offered to enterprise customers through Tencent Cloud. Weeks later the company said more than 180 of its own applications had connected to Hunyuan, including Tencent Meeting, WeCom, and the advertising system.[^3]

On **2024-05-30**, the Hunyuan-based AI assistant "Tencent Yuanbao" went live.[^4] On **2024-11-05**, Tencent opened the Hunyuan-Large weights (see [Annals: November 2024](../../annals/2024/11_EN.md)), the first time the Hunyuan series handed large-model weights to the outside.[^5]

On **2025-02-13**, Yuanbao connected to DeepSeek-R1, letting users switch between Hunyuan and DeepSeek; on February 22, Yuanbao reached second place on the China App Store free download chart.[^6] This is often written as "Tencent rode DeepSeek's coattails," but what it exposed was the real situation at the time: a self-developed model could serve as the base, while consumer growth had to be pulled by borrowing the strongest public model of the moment. Afterwards Yuanbao long maintained a dual track of "Hunyuan + external models."

In **June 2025**, Tencent open-sourced Hunyuan-A13B: a MoE model with 80 billion total parameters and 13 billion activated.[^7]

---

## IV. 2026: rebuilding the infrastructure, then opening up

In **December 2025**, media reported that former OpenAI researcher Yao Shunyu (姚顺雨) joined Tencent as Chief AI Scientist.[^8] A little over a month later, at **the end of January 2026**, Tencent rebuilt its pre-training and reinforcement-learning infrastructure; the first model to come out of that infrastructure was the **Hy3 preview on April 23**.[^9]

On **2026-07-06**, Hy3 was formally released: 295 billion total parameters, 21 billion activated parameters, 256K context, released under Apache 2.0; Tencent's own products — WorkBuddy / CodeBuddy, Yuanbao, ima, Marvis and others — connected to it at the same time.[^10] In the press release Tencent gave two figures of its own: average daily token consumption had grown 20-fold since the preview release; and users in WorkBuddy who actively chose the Hy3 preview had grown 6-fold.[^10] These are vendor figures, not independent statistics.

On **2026-08-28**, the Hy4 preview was released: 770 billion total parameters, 49 billion activated parameters, context beyond 1 million tokens, likewise released under Apache 2.0.[^11] On the third-party model aggregation platform OpenRouter, for the week ending **September 6**, the Hy4 preview ranked first on the platform with 14.7 trillion tokens and Hy3 ranked seventh with 3.99 trillion; OpenRouter stated explicitly that this reflects only its own platform usage and does not equal model quality.[^12]

In **November 2026**, Hy4 was formally released. In its third-quarter results Tencent said Hy4 was first among Chinese models on Agent Arena at release, and said WorkBuddy had become China's most-used AI application by average daily token consumption: over 10 million daily active users and over 100 trillion tokens consumed per day.[^13] These are company disclosures, not independently verified.

On **2026-12-22**, the Hy4.1 Flash public beta opened; Tencent said it is slightly stronger than Hy4 on everyday office tasks at one-twelfth the cost of Hy4.[^14] The same day, Tencent released the world model Hy World 3, which can generate editable 3D scenes from text, a single image, multiple images, or a panorama.[^15]

---

## V. Three layers of Agents: personal runtime, office, enterprise AgentOps

Tencent's Agent products appeared in a cluster in March 2026, and from the start there was more than one layer (see [Annals: March 2026](../../annals/2026/03_EN.md)).

- **WorkBuddy (office execution layer)**: the changelog shows the first public version 4.5.0 on March 4, and Tencent Cloud and the media record March 9 as the external release / public beta node.[^16] It comes from the in-house CodeBuddy Agent architecture and is compatible with OpenClaw Skills / MCP; it is not an OpenClaw fork (see [Annals: March 2026](../../annals/2026/03_EN.md)). Officially listed capabilities include local files, Office, terminal, Skills, automated tasks, Tencent Docs, and multiple models / multiple experts — these prove only that the entry point exists, not that complex tasks can be completed unattended and stably.
- **QClaw (resident local layer)**: launched in mid-March, it turned OpenClaw's installation, model configuration, and WeChat / IM remote commanding into a product ordinary users could use.[^17] The international beta launched on April 21.[^18]
- **ima (knowledge / memory layer)**: the knowledge Agent copilot launched on April 29 and was fully opened on May 25.[^19]

On **2026-06-05**, at its AI industry applications conference, Tencent listed QClaw, WorkBuddy, Yuanbao, ima, and Tencent Docs as a personal AI productivity tool set, and separately introduced WorkBuddy Enterprise, ClawPro, and ADP.[^20] Tencent itself did not converge these into one super-app.

The enterprise side is another line. Tencent Cloud **ADP** (Agent Development Platform) does Agentic Loop, RAG, Workflow, Multi-Agent, API / SDK, observability, and lifecycle management. On **2026-07-01**, ADP's intelligent workbench and Claw-mode applications ended their free public beta and began deducting PU by task runtime (see [Annals: July 2026](../../annals/2026/07_EN.md)).[^21] This turned "how long the Agent occupies an execution environment" into an independent billing item.

Then came contraction. According to TechNode, in September Tencent stopped QClaw new-user registration and used migration incentives to steer users to WorkBuddy; a July internal reorganization had already assigned QClaw's operations and part of its development team to the Tencent Cloud department responsible for WorkBuddy; on **2026-12-24** QClaw was formally shut down, nine months after its public beta.[^22] That report is a single source, and this search found no official Tencent shutdown announcement. A company that ran a personal runtime, an office product, and an enterprise platform ended up merging the personal side into the office product.

---

## VI. WeChat: the larger the entry point, the harder its boundaries

WeChat is the asset in Tencent's AI route that is hardest to replicate and also hardest to call upon.

On **2026-03-22**, Reuters reported that Tencent had integrated OpenClaw into WeChat, launching ClawBot: the Agent appears in WeChat like a contact, and users issue remote commands through chat (see [Annals: March 2026](../../annals/2026/03_EN.md)).[^23] Its significance is not that Tencent "invented" the Agent, but that it pushed the cost of waking an Agent down to "one WeChat tap."

But WeChat is at the same time the strictest rule enforcer inside Tencent. In **February 2026**, Yuanbao ran a RMB 1 billion cash red-packet campaign, which was blocked by WeChat for inducing sharing; Yuanbao then switched to "password red packets."[^24] Inside the same company, the growth department and the entry-point department gave different answers to "what may happen inside WeChat."

According to the 2026 third-quarter results, combined WeChat and Weixin MAU was **1.449 billion**, up 2% year on year; the same report listed "Xiaowei (小微)" alongside Hy, Yuanbao, CodeBuddy, and WorkBuddy as "new AI products," and said it was expanding Xiaowei's scope and deepening its integration with mini programs and the mini store.[^13] The entry point is still expanding, yet Tencent has not turned WeChat into an Agent app.

---

## VII. Compute and investment: from 79.2 billion in a year to 65.1 billion in a quarter

Tencent's full-year 2025 capital expenditure was RMB 79.2 billion, up only 3% year on year; the fourth quarter alone was RMB 19.6 billion, down 46% year on year.[^25] A year later the curve steepened: **capital expenditure payments in the third quarter of 2026 alone were RMB 65.1 billion, up 225% year on year**; free cash flow for the quarter was -RMB 69.1 billion, which the company attributed to prepayments for compute procurement (positive RMB 16.9 billion after deducting prepayments); cloud service revenue grew 35% year on year in the same period, and the company said it allocated more compute to MaaS and GPU rental.[^13]

On external investment, Tencent is one of the investors in multiple Zhipu financing rounds.[^26] On **2026-12-22**, Reuters reported that Intel had obtained commitments or expressions of intent from ByteDance, Alibaba, Tencent and others for more than 2 million Crescent Island chips, with a potential value of USD 16–22 billion; the report also stated explicitly that there were no firm orders yet and that mass production was expected in the second quarter of 2027 (see [Annals: December 2026](../../annals/2026/12_EN.md)).[^27] This can only be recorded as an expression of intent, not as compute already purchased.

---

## Appraisal

Tencent's large-model history is most easily written as "slow but steady." The answer it gave in 2026 was more specific: it moved the competition from "whose model is strongest" to "who can make the model run where the most people open their screens every day."

This route has real compounding. 1.4 billion MAU is the cheapest distribution; WorkBuddy's token consumption and ADP's runtime bills are the two paths by which distribution becomes revenue. But the evidence is not hard: usage figures mostly come from company earnings reports, long-term reliability has no independent data, and the model side still keeps the "Hunyuan + external" dual track. The shutdown of QClaw is the most honest footnote of the year — an entry-point advantage is not a victory of product form, and Tencent also does subtraction. What it is betting on is not any single Agent but what it still holds in its hands after models and Agents alike have been commoditized: **the entry point, the runtime, and the bill.**

---

> 📖 See also [Treatise: China's Agent Ecosystem and Commercialization](../../treatises/中国Agent生态与商业化_EN.md), [Treatise: The Personal Agent Ecosystem and Commercialization](../../treatises/个人Agent生态与商业化_EN.md), [Treatise: OpenClaw and China's Agent "Lobster Wave"](../../treatises/OpenClaw与中国Agent龙虾潮_EN.md), [Annals: March 2026](../../annals/2026/03_EN.md), [Annals: July 2026](../../annals/2026/07_EN.md), [Annals: December 2026](../../annals/2026/12_EN.md), [Qwen Family](../families/Qwen_EN.md), [DeepSeek Family](../families/DeepSeek_EN.md).

---

*This biography was compiled by the Endfield Industrial Historian Team.*

---

[^1]: Tencent, "About Tencent" (founded 1998, headquartered in Shenzhen). https://www.tencent.com/en-us/about.html ; founder list from Wikipedia, "腾讯" (auxiliary source): https://zh.wikipedia.org/wiki/%E8%85%BE%E8%AE%AF
[^2]: Wikipedia, "微信" (launched 2011-01-21; auxiliary source). https://zh.wikipedia.org/wiki/%E5%BE%AE%E4%BF%A1
[^3]: TechNode, "Tencent claims Hunyuan AI model surpasses GPT-3.5 in Chinese in recent upgrade", 2023-10-27 (states Hunyuan debuted in September, with 180+ in-house applications connected). https://technode.com/2023/10/27/tencent-claims-hunyuan-ai-model-surpasses-gpt-3-5-in-chinese-in-recent-upgrade/ ; model history from Wikipedia, "腾讯混元" (auxiliary source): https://zh.wikipedia.org/wiki/%E8%85%BE%E8%AE%AF%E6%B7%B7%E5%85%83
[^4]: China Economic Net, "AI 助手 App'腾讯元宝'上线", 2024-05-31. http://www.ce.cn/xwzx/gnsz//gdxw/202405/31/t20240531_39021913.shtml
[^5]: Tencent, Hunyuan-Large model repository, 2024-11. https://huggingface.co/tencent/Hunyuan-Large
[^6]: China Daily, "腾讯元宝迎来更新，同步支持混元和 DeepSeek 模型", 2025-02-21. https://caijing.chinadaily.com.cn/a/202502/21/WS67b872b9a310510f19ee836f.html ; chart ranking from Headline Daily (星岛头条), 2025-02-22. https://www.stheadline.com/realtime-china/3434364/
[^7]: Tencent, Hunyuan-A13B repository, 2025-06. https://github.com/Tencent-Hunyuan/Hunyuan-A13B
[^8]: On.cc (东网), "OpenAI 前员工姚顺雨任腾讯首席 AI 科学家", 2025-12-17. https://hk.on.cc/hk/bkn/cnt/finance/20251217/bkn-20251217175941430-1217_00842_001.html
[^9]: Tencent, "Tencent Unveils Hy3 preview", 2026-04-24. https://www.tencent.com/index.php/en-us/articles/2202320.html
[^10]: Tencent, "Tencent Hunyuan Officially Releases Hy3, Advancing Agent Capabilities and Deeper Product Integration", 2026-07-06 (includes the "infrastructure rebuilt at the end of January," the April 23 preview, and the 20x / 6x vendor figures). https://www.tencent.com/tencent-hunyuan-officially-releases-hy3-advancing-agent-capabilities-and-deeper-product-integration/ ; weights at https://github.com/Tencent-Hunyuan/Hy3
[^11]: Reuters, "China's Tencent releases new open-source AI model for coding, research tasks", 2026-08-28. https://www.reuters.com/world/asia-pacific/chinas-tencent-releases-new-open-source-ai-model-coding-research-tasks-2026-08-28/ ; model card at https://huggingface.co/tencent/Hy4-preview
[^12]: OpenRouter, "AI Model Rankings" (seven-day token data as of 2026-09-06). https://openrouter.ai/rankings?models=open
[^13]: Tencent, "Tencent Announces 2026 Third Quarter Results", 2026-11-18 (combined WeChat MAU 1,449 million; WorkBuddy over 10 million DAU and over 100 trillion tokens per day; the Agent Arena figure for Hy4; Xiaowei listed as a new AI product; capital expenditure payments RMB 65.1 billion, +225%; free cash flow -RMB 69.1 billion; cloud service revenue +35%). https://static.www.tencent.com/website-2026-upload/Tencent-Announces-2026-Third-Quarter-Results-1800-6d9a2a.pdf
[^14]: TechNode, "Tencent opens Hy4.1 Flash beta, claiming better performance at one-twelfth the cost of Hy4", 2026-12-22. https://technode.com/2026/12/22/tencent-opens-hy4-1-flash-beta-claiming-better-performance-at-one-twelfth-the-cost-of-hy4/
[^15]: TechNode, "Tencent launches Hy World 3 to turn images into editable 3D worlds", 2026-12-23. https://technode.com/2026/12/23/tencent-launches-hy-world-3-to-turn-images-into-editable-3d-worlds/
[^16]: Tencent Cloud, WorkBuddy release notes (first public version record 4.5.0, 2026-03-04). https://cloud.tencent.com/document/product/1831/134324 ; launch record at Tencent Cloud Techpedia, 2026-03-09. https://cloud.tencent.com/developer/techpedia/2610
[^17]: Reuters, "Tencent books 13% rise in quarterly revenue on gaming, AI demand", 2026-03-18 (lists QClaw as its OpenClaw personal product line); Tencent Cloud developer community, "QClaw 与 WorkBuddy / OpenClaw 实测与定位". https://cloud.tencent.com/developer/article/2646434
[^18]: Tencent, "腾讯推出 QClaw 海外版，降低 AI 智能体部署门槛", 2026-04-21. https://www.tencent.com/zh-cn/%E8%85%BE%E8%AE%AF%E6%8E%A8%E5%87%BAqclaw%E6%B5%B7%E5%A4%96%E7%89%88%EF%BC%8C%E9%99%8D%E4%BD%8Eai%E6%99%BA%E8%83%BD%E4%BD%93%E9%83%A8%E7%BD%B2%E9%97%A8%E6%A7%9B/
[^19]: Tencent Cloud developer community, "ima copilot 知识 Agent". https://cloud.tencent.com/developer/techpedia/2613/20569
[^20]: Tencent, "腾讯云首发效率智能体工具集，构建面向多元人群的 AI 生产力入口", 2026-06-05. https://www.tencent.com/zh-cn/tencent-cloud-debuts-productivity-agent-suite-creating-a-new-gateway-to-ai-for-users-and-enterprises/
[^21]: Tencent Cloud announcement, "智能工作台及 Claw 模式应用正式商业化", effective 2026-07-01. https://cloud.tencent.com/announce/detail/2331 ; product page https://cloud.tencent.com/product/adp
[^22]: TechNode, "Tencent shuts down OpenClaw-based AI agent QClaw after nine months", 2026-12-24. https://technode.com/2026/12/24/tencent-shuts-down-openclaw-based-ai-agent-qclaw-after-nine-months/
[^23]: Reuters, "Tencent integrates WeChat with OpenClaw AI agent", 2026-03-22. https://www.reuters.com/technology/tencent-integrates-wechat-with-openclaw-ai-agent-amid-china-tech-battle-2026-03-22/
[^24]: 21st Century Business Herald, "元宝红包被微信屏蔽", 2026-02-09. https://www.21jingji.com/article/20260209/herald/f99926c7b1d523a847df2104b004472c.html
[^25]: Tencent, "Tencent Announces 2025 Annual and Fourth Quarter Results", 2026-03-18 (FY2025 revenue RMB 751.8 billion, +14%; capital expenditure RMB 79.2 billion, +3%; 4Q2025 capital expenditure RMB 19.6 billion, -46%). https://static.www.tencent.com/uploads/2026/03/18/e6a646796d0d869acc76271c9ee1a6a5.pdf
[^26]: Wikipedia, "智谱" (investor list includes Tencent; auxiliary source). https://zh.wikipedia.org/wiki/%E6%99%BA%E8%B0%B1
[^27]: Reuters, "Intel wins major China AI chip commitments as Nvidia falters", 2026-12-22; see also [Annals: December 2026](../../annals/2026/12_EN.md). https://www.reuters.com/world/china/intel-wins-major-china-ai-chip-commitments-nvidia-falters-2026-12-22/
