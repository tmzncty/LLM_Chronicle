# Treatise: China's Agent Ecosystem and Commercialization

> If one looked at agent commercialization only through OpenAI, Anthropic, Microsoft, and Salesforce, one would get a very natural American narrative: coding agents prove themselves first, enterprise SaaS turns action / credit into billing units, and cloud vendors then split runtime, memory, gateway, identity, and policy into infrastructure SKUs.
>
> The path in the China market is more mixed. By 2026, agents had grown at the same time into **personal computers, WeChat / Feishu / DingTalk, phone systems, cloud computers, enterprise software, low-code platforms, model platforms, payment systems, and domestic AI chip serving**. If one asks "when did ordinary Chinese users really begin to treat agents as software that does work," the most explanatory watershed is not the release of some domestic model but **the appearance of Clawd / OpenClaw at the end of 2025 and the "raising lobsters" explosion in March 2026**.
>
> But this craze is also the most likely to manufacture false history: launch-event demos, features "supported" on product pages, and real users' long-term use are not the same thing. Following the *Editorial Conventions v2.2*, this treatise distinguishes **vendor claims, publicly available status, user / independent testing, known limits, and production commercialization**, and does not write "can be demonstrated once" as "stable and reliable."

---

## I. First, a definition: "Chinese agent" is not a clean national label

This treatise records four layers.

### 1. Agent products / platforms directly operated by companies inside China

Representatives include:

- Tencent: QClaw, WorkBuddy, ClawBot, ima, Tencent Cloud ADP;
- Baidu: DuClaw, DuMate, RedClaw, Qianfan Agent;
- Alibaba: Wukong, QwenPaw / CoPaw, HiClaw, Bailian Managed Agents, Wuying Agentic Computer, Qoder;
- ByteDance: ArkClaw, Coze 3.0, Feishu OpenClaw / aily, Seed, Doubao phone assistant;
- Zhipu: AutoGLM, AutoClaw, GLM Agent API, Coding Plan;
- Moonshot AI: Kimi Agent / Swarm / Code / Claw;
- MiniMax: MiniMax Agent / MaxClaw / Code;
- JD: JoyAgent / JoyClaw;
- Huawei Cloud: AgentArts / openJiuwen;
- Kingsoft Office: WPS AI / multi-agent / intelligent knowledge agent;
- HONOR: YOYO agent / YOYO Claw / Agentic OS;
- Alipay: agent payments / AI pay-per-use infrastructure.

### 2. Platforms originating in Chinese teams and operating globally

**Dify** is typical: Community self-hosting, Cloud SaaS, and Enterprise private deployment coexist.[^34]

### 3. Companies originating in Chinese teams whose company and market later moved across borders

**Manus** is better recorded as "Chinese-team origin / globally commercialized agent" rather than simply as a representative of the Chinese domestic SaaS market.[^35]

### 4. A strong agent model base ≠ a complete first-party agent product

Models such as DeepSeek V3.2 / V4, Seed, GLM, Qwen, and Kimi all have increasingly strong tool / code / vision / long-horizon capabilities.

But having a model that supports tool use does not mean the vendor already has a terminal product like WorkBuddy, Wukong, or Cowork.

**Model capability, harness, runtime, product entry point, and commercial billing must be kept separate.**

---

## II. The real watershed of mass agent products in China: OpenClaw and "raising lobsters"

Global agent history of course does not start with OpenClaw: ReAct, AutoGPT, Devin, Computer Use, and MCP are all earlier.

But the history of mass products in China in 2026 is well cut this way:

> **2025-11-25 Clawd → 2026-01 OpenClaw → 2026-03 raising lobsters → localization / cloudification / super-app-ification by big vendors → AgentOps and commercial runtime.**

The key of OpenClaw is not that it trained a new model, but that it made a personal execution structure intuitive enough:

> **Your own machine + your own model / API key + workspace + Skills + shell / browser + message entry point + long-running gateway.**[^1][^2]

In March, Reuters recorded that students, retirees, and ordinary office users had all begun "raising lobsters," that local governments held events and gave compute and industry support, and that big vendors quickly pushed products around OpenClaw.[^3][^4]

At the same time, regulators, security departments, and real users exposed the other side almost in sync: high token costs, slow execution, unsatisfactory results, overly broad permissions, data leakage, and the risk of mistaken operations.[^3][^5]

So what OpenClaw really changed in China is the product imagination:

> **AI does not merely answer questions; it should have a machine, be always online, take tasks from WeChat, and actually change software state.**

> 📖 See also: *Treatise: OpenClaw and China's Agent "Lobster Wave"*, *Table: China's OpenClaw "Lobster" Ecosystem Comparison Table*.

---

## III. After OpenClaw there are not "a pile of skins" but four different relationships

Writing all "Claw" products as skins would be seriously distorted.

### Category one: direct productization / hosting of OpenClaw

- **QClaw**: Tencent turns installation, model configuration, and the WeChat / IM entry point into a personal product;
- **DuClaw**: Baidu AI Cloud's zero-deployment hosted OpenClaw;[^6]
- **ArkClaw**: Volcano Engine hosts OpenClaw and continuously syncs it, supporting migration of existing memory / Skills;[^7]
- **AutoClaw**: Zhipu officially states it is based on the OpenClaw open-source framework.[^8]

### Category two: extending OpenClaw to different devices / enterprise scenarios

Baidu further produced:

- DuMate (desktop);
- RedClaw (mobile);
- DuClaw (cloud);
- Xiaodu device agent.[^9]

### Category three: compatible with the OpenClaw ecosystem but with an in-house kernel

**WorkBuddy** is the most easily miswritten example.

The media may call it "Tencent's OpenClaw," but Tencent material / community testing clearly distinguish QClaw from WorkBuddy: QClaw is closer to the productization of OpenClaw, while WorkBuddy comes from the CodeBuddy series agent architecture and is compatible with OpenClaw Skills / MCP / Claw working methods.[^10]

### Category four: independent reimplementations / competing products in the same wave

- **QwenPaw (formerly CoPaw)**: the AgentScope / AgentScope Runtime / ReMe route;[^11]
- **HiClaw**: lightweight Manager + Worker multi-agent;[^12]
- **Wukong**: enterprise multi-agent inside DingTalk's organization / permissions;
- the Claw / Swarm / persistent agent forms of Kimi, Coze, and MiniMax.

So the more accurate conclusion is:

> **OpenClaw did not monopolize Chinese agents, but like a PC clone / Linux moment, it suddenly forced every company to answer "what does my long-running execution agent look like."**

---

## IV. Tencent: personal agent, WeChat entry point, and enterprise AgentOps running in parallel on three layers

Tencent is one of the clearest samples of agent product layering in China.

### 4.1 QClaw: the local persistent layer

QClaw lowers the OpenClaw deployment barrier for ordinary users and turns WeChat / other IM into a remote command entry point. Tencent later also integrated OpenClaw into WeChat as **ClawBot**, where the agent can be given orders like a contact.[^13]

### 4.2 WorkBuddy: the office execution layer

WorkBuddy has two date conventions:

- March 4: a public version record of 4.5.0 already exists;
- March 9: enters public release / public-beta publicity.[^14][^15]

The official material lists files, Office, terminal, Skills, automated tasks, MCP, Tencent Docs, multi-model / experts, and other capabilities.

According to the v2.2 conventions, these should be written as **vendor claims / product features**, not as "complex tasks are already stably unattended." Real use still depends on file format, permissions, network, external apps, and model randomness.

### 4.3 ima: the personal knowledge / memory layer

ima copilot leans more toward user profiles, knowledge bases, long-term memory, and preferences than toward high-privilege computer operation.

So Tencent's personal side can be described with a three-layer metaphor that is easy to understand though not an official architecture definition:

> **ima = brain / memory; WorkBuddy = hands / delivery; QClaw = persistent local runtime.**

### 4.4 ADP: enterprise AgentOps

Tencent Cloud's **Agent Development Platform (ADP)** takes the enterprise route: Agentic Loop, RAG, Workflow, Multi-Agent, API/SDK, observability, permissions, and lifecycle.[^16]

On **2026-07-01**, the workbench / Claw mode ended its free public beta and formally began consuming PU by task running time.[^17]

The historical significance here is:

> **Agent runtime became a separately charged object in the Chinese cloud market.**

---

## V. Baidu: from "renting an OpenClaw" to cloud, desktop, phone, and enterprise platform

### DuClaw: Managed OpenClaw

On **2026-03-11**, DuClaw was released as a zero-deployment OpenClaw, preloaded with Baidu Search / Baike / Scholar Skills and supporting multiple models.[^6]

### The "lobster family"

On **2026-03-17**, Reuters recorded that Baidu launched DuMate, RedClaw, DuClaw, and the Xiaodu device agent.[^9]

More worth preserving is that Baidu executives warned at the same time:

> **Agents are still under development and prone to mistakes.**[^9]

This boundary must be recorded together with the feature demos "can edit video / make PPTs / research / execute across devices."

### Qianfan: the enterprise agent platform

Baidu Qianfan has updated its positioning to **a large-model service and agent development platform**, organized around Agent engine, MCP/tools, RAG, Workflow, UI Builder, and enterprise services.[^18]

Its cost is not an agent seat but:

> **model token + search + retrieval + knowledge base + document processing + enterprise resources.**

---

## VI. ByteDance: ArkClaw, Coze, Feishu, Seed, and the phone assistant form a multi-entry system

### 6.1 ArkClaw: hosted OpenClaw

On **2026-03-16**, Volcano Engine officially released ArkClaw and continuously syncs it with the OpenClaw community version. At the end of the month it also allowed existing OpenClaw memory and Skills to be migrated into the cloud.[^7][^19]

The product later added a cloud browser, cloud computer, backup / restore, team modes, observability, and Agent Plan.

But the official documentation also states very clearly:[^20]

- some lightweight instances do not support cloud computers;
- smoothness depends on the resource specification;
- multiple agents operating one cloud computer at the same time may cause resource conflicts;
- complex CAPTCHAs, QR-code logins, and high-risk permission confirmations may need human takeover.

This is closer to real engineering than "supports cloud computers and multi-agent."

### 6.2 Coze 3.0: from Bot Builder to AI Team Workspace

On **2026-05-29**, Coze repositioned its product as an AI team collaboration platform of "one person + multiple agents / multiple people + multiple agents," adding projects, long-term memory, cloud / local agents, Skills, and third-party agents.[^21]

Coze also sells cloud computers, cloud phones, and OpenClaw cloud computers directly, consuming resources by specification / online duration.[^22]

### 6.3 Feishu OpenClaw / aily / Team Agent

Another line in the ByteDance system happens in Feishu.

On **2026-04-16**, Feishu officially launched one-click deployment of **Feishu OpenClaw**, with the marketing emphasis on requiring no technical background, organizing multiple agents in Feishu groups, templates, cloud memory, and domestic models.[^23]

On **2026-04-23**, Feishu aily's custom agents further strengthened enterprise knowledge, permissions, scheduled tasks, and Feishu Docs / Base operations.[^24]

In July, the Base agent was further defined as a **Team Agent** built on real business tables as its data foundation, able to query, enter, analyze, remind, and write back.[^25]

This route shows Chinese super collaboration software does not necessarily need "another agent app":

> **Agents can grow directly on existing business data, comments, permissions, and automation flows.**

### 6.4 Seed: the agent model base

Seed1.8 had already called itself a generalized agentic model in 2025-12, folding Search, Code, GUI, and complex workflows into the model training objective.[^26]

So ByteDance forms:

> **Seed model → Volcano runtime → Coze workbench → Feishu enterprise entry point → Doubao phone assistant.**

---

## VII. Alibaba: Wukong + QwenPaw + Managed Agents + Wuying + Qoder

### 7.1 Wukong: the enterprise organizational agent

On **2026-03-17**, Alibaba released Wukong. It happened amid the OpenClaw craze, but it is not a simple OpenClaw fork; it directly uses DingTalk's organization, documents, meetings, approvals, contacts, and enterprise permissions to carry multiple agents.[^27]

### 7.2 QwenPaw / HiClaw: local and lightweight multi-agent

QwenPaw (formerly CoPaw) is an open-source, self-hosted personal assistant from the AgentScope family; HiClaw further explores Manager + Worker, low-memory multi-agent.[^11][^12]

### 7.3 Managed Agents: runtime sold by the hour

Alibaba Cloud **Managed Agents** has been commercial since **2026-08-17**:[^28]

- session runtime: **¥0.5 / hour**;
- model tokens: billed separately;
- tool / MCP: billed separately.

This is a very clear piece of price evidence in the history of Chinese agent business:

> **Agent runtime is no longer attached free of charge to model calls but has become an independent cloud resource.**

### 7.4 Wuying Agentic Computer / Qoder

Wuying gives agents an independent enterprise cloud computer, with administrators configuring model, permissions, and environment; Qoder / Token Plan brings coding agents, credits, and multi-model calls into developer workflows.[^29]

Alibaba's full-stack loop is therefore:

> **Qwen → AgentScope / QwenPaw → Bailian → Managed runtime → Wukong / Qoder / Wuying → DingTalk distribution.**

---

## VIII. Zhipu: AutoGLM and AutoClaw are two different histories of agents

### AutoGLM: the Phone / GUI route that began in 2024

AutoGLM predates OpenClaw. Its core is visually understanding the phone screen, performing Tap / Type / Swipe / Back operations, and gradually supporting Chinese apps such as WeChat, Taobao, JD, Meituan, 12306, Didi, and Xiaohongshu.[^30]

### AutoClaw: the long-running runtime inside the 2026 lobster wave

AutoClaw's official description states clearly that it is based on OpenClaw, emphasizing IM, files, browsers, code, Skills, memory, and clusters.[^31]

So the two cannot be conflated into "the same Zhipu agent":

> **AutoGLM = Phone / GUI action; AutoClaw = OpenClaw-style persistent harness.**

Zhipu also has developer / vertical commercial entry points such as GLM Agent API, PPT Agent, and Coding Plan.

---

## IX. Kimi and MiniMax: selling agent counts, concurrency, and runtime directly to consumers

### Kimi

Kimi moved from a long-context brand toward Agent / Swarm / Code / Claw, and put:

- Agent runs;
- Swarm runs;
- parallel tasks;
- parallel sub-agents;
- persistent Claw runtime;
- unified credits

directly into membership entitlements.[^32]

This means consumers are no longer buying only model access but:

> **"How many AI workers I can hire at the same time, and how long they can work."**

But more multi-agent does not equal better value; total compute, coordination, and result-merging costs must be counted together.

### MiniMax

MiniMax provides model APIs, MiniMax Agent, MaxClaw, and Code at the same time, tiered by subscription / credits / concurrent agents.[^33]

MiniMax's company revenue growth can prove strengthening commercial demand, but the company's total revenue cannot all be attributed to agents; voice, video, API, and other businesses must be understood separately.

---

## X. JD: JoyAgent / JoyClaw plugs retail and enterprise AI foundations into the agent market

JD's **JoyAgent** platform already puts individual and enterprise entry points on the same site: model API keys, knowledge bases, agents, enterprise customization, and prepaid credits. The official page lists **JoyClaw Professional (2026-03-13)** as the individual AI assistant entry point.[^36]

JD's earlier Yanxi had long accumulated customer-service / marketing and enterprise human–machine interaction capabilities; JoyAgent reorganizes these into an agent / model hub context.[^37]

Here one should not infer from "JD has an agent" that it already dominates the general agent market, but it shows that retail / e-commerce giants are likewise stringing together:

> **model → knowledge → agent → enterprise customization → transaction scenarios**

into one product set.

---

## XI. Huawei Cloud: AgentArts / openJiuwen takes the production-grade harness and industry agent route

In **2026-06**, Huawei Cloud released / opened public beta for its **Zhiguo AgentArts** enterprise agent platform and contributed the highly related open-source version **openJiuwen**. Huawei's official material focuses on:[^38]

- long-horizon tasks;
- enterprise security;
- industry knowledge;
- full-pipeline observability;
- harness engineering;
- ModelArts Next model routing;
- the "Zhiguo Garden" agentic cloud entry point.

This is an enterprise agent route adjacent to Dify / ADP / Bailian but placing more emphasis on domestic cloud, industry deployment, and an open-source kernel.

Likewise, figures such as "routing precision" and "cost reduction" on Huawei's page are **vendor tests / platform metrics**; their definitions should be recorded and not directly generalized to all enterprise workloads.

---

## XII. WPS: office-software-native agents and the "marketing–plans–actual experience" problem

In 2026 Kingsoft Office embedded agents directly into Base, knowledge bases, and WPS AI.

The new-generation Base engine released on **2026-04-22** made **multi-agent collaboration** one of its core capabilities; WPS official material / the official blog says it lets different agents divide business tasks around table data.[^39][^40]

In August, the WPS intelligent knowledge foundation added an Agent mode, upgrading traditional Q&A into a task chain of multi-tool retrieval, analysis, and structured result generation.[^41]

Such office-native agents are very likely to enter daily work more easily than "opening another chat app," because the data and editor are already in WPS.

But WPS also happens to provide a very good historical case of **commercial marketing and user perception possibly diverging**.

In the official WPS community in 2026-08 a user complained that when buying the Super Member they had seen marketing such as "AI office agent / complex work in one sentence," and that higher-end agent capabilities were later placed in a separate paid tier such as "Lingxi Professional," making them feel the actual entitlements did not match their understanding at purchase.[^42]

This is only **one user's complaint in the official community** and cannot prove all users experienced the same problem; but it shows that agent business history must preserve not only "feature launch" but also:

> **How features were later split into plans, migrated across products, and re-charged, and whether users think the original marketing was delivered.**

WPS's own enterprise marketing page also gives case figures such as "efficiency improved 60%, 80%, 98%."[^43] These should be clearly attributed to vendor / case marketing and cannot be written as general productivity facts without methodology, sample, and third-party verification.

---

## XIII. HONOR and phone vendors: agents move from apps into the system layer and hardware layer

HONOR's YOYO is no longer merely a voice assistant. The official product page says YOYO covers a large number of automated execution scenarios and provides memory, shopping, food, cross-device, and other capabilities.[^44]

By **August 2026**, HONOR also launched **YOYO Claw (PC version)**, using the language of "raise a lobster with one click" directly to push local / IM remote control, Skills, and personal agents onto the PC.[^45]

The Robot Phone released on **2026-08-12** went further, putting **Agentic OS**, YOYO Pro, automated execution, and a physical gimbal into the phone's system / hardware.[^46]

These official materials prove product positioning and released hardware / software capabilities; for scale claims such as "3,000+ scenarios" and "cross-app automated execution," independent long-term testing is still needed before judging real success rates.

Chinese phone agents matter especially because a great many real services are encapsulated in apps rather than public APIs; but their permission risk is also the greatest — account, communications, location, orders, and payment are all on the same device.

---

## XIV. Alipay: the agent economy begins to have transaction and usage-billing infrastructure

The Chinese agent ecosystem cannot be recorded only as "who has an agent app"; it must also record how agents pay.

In 2026 Alipay formed **agent payment / AI pay-per-use** products, supporting agents, with user authorization, in purchasing APIs, Skills, MCP tools, and digital resources, and bringing `402 Payment Required` into the A2M (Agent-to-Merchant) flow.[^47][^48]

The platform publicly claims support for:

- agents initiating payments;
- per-call billing for API / Skill / MCP;
- token / point / usage bills;
- authorization, risk control, and dispute handling;
- subscription and renewal.

Alipay also published platform metrics such as "300 million+ agent payment transactions, 100 million+ users served."[^48]

These figures are **Alipay's own platform statistics**; they can prove the transaction scale it claims, but should not be interpreted as "100 million people are using highly autonomous agents." Many transactions may come from different AI product forms and authorization flows.

What is really worth recording here is:

> **Agents have not only become software executors but have also begun to become authorized transaction executors.**

This brings budgets, payment confirmation, refunds, liability tracing, and intent-drift detection into the agent runtime.

---

## XV. Dify and openJiuwen: open platforms offer migration and private deployment

### Dify

Dify has formed:

> **Community self-host → Cloud SaaS → Enterprise private deployment.**[^34]

In 2026-08 it also upgraded the agent from a temporary workflow node into a reusable / independently runnable teammate.

### openJiuwen

Huawei's openJiuwen shares its origin with AgentArts, giving Chinese enterprises another open-source / privately deployed agent harness route.[^38]

This shows that "open agents" does not only mean opening model weights; it also includes:

- runtime;
- workflow;
- tools;
- memory;
- observability;
- deployment;
- governance.

---

## XVI. Nine units of commercial metering have already appeared for agents in China

| Metering unit | Representatives |
|---|---|
| Seat / membership | WorkBuddy, Kimi, Coze, MiniMax, Coding Plan |
| Credits / points / suanli / PU | WorkBuddy, Kimi, Coze, Wukong, Tencent ADP, JoyAgent |
| Token | Bailian, Qianfan, Zhipu, MiniMax, Seed / Volcano |
| Agent / Swarm runs | Kimi |
| Concurrent agent count | Kimi, MiniMax |
| Runtime duration | Bailian Managed Agents, Tencent workbench / Claw, Coze / ArkClaw cloud devices |
| Tool / Search / MCP / Retrieval | Alibaba, Baidu, Tencent, Alipay, etc. |
| Enterprise license / private deployment | ADP, Dify, AgentArts, etc. |
| Payment / transaction | Alipay agent payment / pay-per-use |

So "how much does a Chinese agent cost" no longer has a single answer.

The real cost function increasingly looks like:

> **model + runtime + search / RAG + tools + cloud devices + concurrency + storage + payment + human takeover + error rework.**

This is the same direction as the global market's eventual turn to **Cost per successful completed task**.

---

## XVII. The most important reminder: commercial marketing and actual use must be pulled apart

Agent products exaggerate "what they can do" more easily than chat models.

The reason is simple:

> **A launch event only needs to show one success; users need to succeed repeatedly every day.**

### 17.1 This book uniformly looks at five layers

1. **Vendor claims**: what the product page says;
2. **Availability status**: demo / invite / beta / GA / commercial;
3. **Real testing**: how independent / community users fare when using it repeatedly;
4. **Known limits**: where humans are needed, where conflicts occur, where it fails;
5. **Production value**: long-term retention, cost, incidents, and ROI.

### 17.2 Real counterexamples that have already appeared in China

- Reuters interviews with OpenClaw users in China contained complaints about high token cost, unsatisfactory results, and insufficient return;[^3]
- Baidu warned directly at the launch of its own "lobster" that agents are still prone to mistakes;[^9]
- ArkClaw's official documentation states cloud-computer specifications, concurrency conflicts, and the need for human takeover for CAPTCHAs / high-risk operations;[^20]
- In the official WPS community a consumer complained about the difference between AI agent marketing and the later separately charged products;[^42]
- Phone agents still encounter login, CAPTCHAs, payment, UI updates, and risk control.

These do not mean agents are a fraud.

On the contrary, they show agents have entered the stage of real software products:

> **Users begin to evaluate not only "how clever the answer is" but "whether it really saves my time."**

### 17.3 A single benchmark is not enough either

Research on computer-use agents shows that the same task / model may still succeed once and fail the next time when run repeatedly; agent reliability improves more slowly than single-run accuracy.[^49]

Subsequent audits of benchmarks even found that some public FAILs were themselves evaluator false negatives or broken tasks.[^50]

So this book worships neither launch-event demos nor a leaderboard.

The most important real-world metric is:

> **Repeat success rate × human takeover rate × completion latency × total task cost × recoverability.**

---

## XVIII. The strengths and weaknesses of Chinese agents

### Strengths

**1. Strong distribution entry points.** WeChat, Feishu, DingTalk, WPS, Kimi, phone systems, and cloud platforms can all become agent entry points directly.

**2. Many low-priced models.** DeepSeek, Qwen, Kimi, GLM, MiniMax, and Seed lower the token cost of long-horizon agents.

**3. An aggressive phone / cloud-device route.** The Chinese app ecosystem forces agents to handle GUI, cloud phones, and cross-app permissions earlier.

**4. Short distance from model to cloud to product.** The same big vendor often controls the model, runtime, enterprise software, and distribution at once.

**5. Mature payment and commercial chains.** Alipay, super-apps, and the e-commerce ecosystem make it easier for agent-to-service / agent-to-merchant to enter real transactions directly.

### Weaknesses

**1. Product fragmentation.** The same company often has multiple brand families: model platform, Claw, workbench, Coding Plan, cloud computer, Agent Builder.

**2. Real ROI data is still scarce.** "Many customers" and "thousands of scenarios" do not equal a public demonstration of how much labor is saved.

**3. GUI / phone reliability is still hard.** UI, CAPTCHAs, risk control, and payment are not static benchmark environments.

**4. Permission and supply-chain risks are large.** Skills, MCP, shell, credentials, and cloud devices enlarge the attack surface.

**5. The OpenClaw craze easily produces homogeneous marketing.** "Raise a lobster with one click," "AI employee," and "one-person company" spread very well but may lead users to overestimate current stability.

---

## XIX. Commentary: Chinese agents in 2026 are not "a domestic ChatGPT Agent" but an explosion of the execution layer

In the early days of Chinese large-model competition, the easiest question was:

> Do we have our own GPT?

After 2026 the question changed:

> **Do we have our own execution layer?**

OpenClaw let ordinary people first see that "my own agent should be always online, able to use tools, and able to take commands from WeChat"; big vendors then split this form into their strongest assets:

- Tencent: WeChat + local agent + office + AgentOps;
- Baidu: Search + cloud + desktop / phone;
- ByteDance: Volcano runtime + Coze + Feishu + Seed;
- Alibaba: Qwen + Bailian + DingTalk + Wuying;
- Zhipu: Phone Use + OpenClaw runtime;
- Kimi / MiniMax: consumer agent / Swarm / credits;
- JD: e-commerce / enterprise AI + JoyAgent;
- Huawei: domestic cloud + harness + industry agents;
- WPS: Office-native workflows;
- HONOR: system-level / hardware agents;
- Alipay: transactions and billing.

So "domestic agents" do not end with swapping the underlying model to a domestic one.

The real execution chain is closer to:

> **domestic model + tools / MCP + agent runtime + workspace / device + enterprise / personal data + identity / permission + domestic cloud + domestic AI chip serving + observability / audit + payment / FinOps.**

But in the end it must still be tested by a de-marketing standard:

> **Not whether it is called an agent, nor how many Skills the official site lists, but whether it can, within acceptable cost and permission boundaries, repeatedly and stably finish real tasks.**

If one looks back at 2026 a few years later, what Chinese agent history really deserves to preserve may not be which launch event claimed the "first lobster," but:

> **A group of users seriously trying for the first time to hand their computers, phones, and workflows to AI; and then quickly discovering that the right to act is harder to engineer than the ability to answer.**

---

*Revised, 2026-08: GPT-5.6 Sol (OpenAI).*

> 📖 See also: *Treatise: OpenClaw and China's Agent "Lobster Wave"*, *Treatise: The Personal Agent Ecosystem and Commercialization*, *Table: China's OpenClaw "Lobster" Ecosystem Comparison Table*, *Table: China's Agent Products and Platforms Comparison Table*, *Commentary: The Agent Era*.

---

[^1]: OpenClaw official lore. https://docs.openclaw.ai/lore
[^2]: OpenClaw official repository. https://github.com/openclaw/openclaw
[^3]: Reuters, "As OpenClaw enthusiasm grips China, schoolkids and retirees alike raise 'lobsters'", 2026-03-19. https://www.reuters.com/technology/openclaw-enthusiasm-grips-china-schoolkids-retirees-alike-raise-lobsters-2026-03-19/
[^4]: Reuters, "Chinese tech hubs promote OpenClaw AI agent despite security warnings", 2026-03-09. https://www.reuters.com/world/asia-pacific/chinas-shenzhen-backs-openclaw-ai-with-subsidies-despite-beijings-security-2026-03-09/
[^5]: Reuters, "China warns state-owned firms and government agencies against OpenClaw AI", 2026-03-11. https://www.reuters.com/technology/china-moves-curb-use-openclaw-ai-banks-state-agencies-bloomberg-news-reports-2026-03-11/
[^6]: Baidu, "DuClaw: zero-deployment access to OpenClaw", 2026-03-11. https://www.prnewswire.com/news-releases/baidu-launches-duclaw-enables-zero-deployment-access-to-openclaw-302710924.html
[^7]: Volcengine, ArkClaw release notes. https://www.volcengine.com/docs/87732/2279754
[^8]: Zhipu, AutoClaw product updates. https://autoclaw.zhipuai.cn/blog/product/
[^9]: Reuters, "Baidu joins China's OpenClaw frenzy with new AI agents", 2026-03-17. https://www.reuters.com/business/media-telecom/baidu-joins-chinas-openclaw-frenzy-with-new-ai-agents-2026-03-17/
[^10]: Tencent Cloud Developer Community, QClaw / WorkBuddy positioning. https://developer.cloud.tencent.com/article/2646434
[^11]: Alibaba Cloud, QwenPaw. https://www.alibabacloud.com/help/en/model-studio/qwenpaw
[^12]: Alibaba Cloud Native Community, HiClaw & CoPaw. https://www.alibabacloud.com/blog/alibaba-open-sources-hiclaw-%2526-copaw-low-memory-ai-agents-for-local-automation_602950
[^13]: Reuters, "Tencent integrates WeChat with OpenClaw AI agent", 2026-03-22. https://www.reuters.com/technology/tencent-integrates-wechat-with-openclaw-ai-agent-amid-china-tech-battle-2026-03-22/
[^14]: Tencent Cloud WorkBuddy release notes. https://cloud.tencent.com/document/product/1831/134324
[^15]: Tencent Cloud Techpedia, WorkBuddy launch record. https://cloud.tencent.com/developer/techpedia/2610
[^16]: Tencent Cloud ADP. https://cloud.tencent.com/product/adp
[^17]: Tencent Cloud, ADP workbench / Claw commercialization, 2026-07-01. https://cloud.tencent.com/announce/detail/2331
[^18]: Baidu Qianfan Agent Platform. https://cloud.baidu.com/doc/AppBuilder/s/Tlpv3oxpy
[^19]: Volcengine, migrate OpenClaw to ArkClaw. https://www.volcengine.com/docs/87732/2431032
[^20]: Volcengine, ArkClaw cloud-computer limitations. https://www.volcengine.com/docs/87732/2431008
[^21]: Coze Docs, Coze 3.0 capabilities. https://docs.coze.cn/cozespace_coze_app_faq
[^22]: Coze Docs, cloud device billing. https://docs.coze.cn/coze_pro_cloud_device_fee
[^23]: Feishu, "飞书OpenClaw新功能上线，一键搭建你的多AI Agent协同办公团队", 2026-04-16. https://www.feishu.cn/content/article/7629286303804329160
[^24]: Feishu, "aily智能体定制能力升级", 2026-04-23. https://www.feishu.cn/content/article/7631864469689240764
[^25]: Feishu, "多维表格智能体是什么？", 2026-07-02. https://www.feishu.cn/content/article/7657782356450741223
[^26]: ByteDance Seed, Seed1.8 generalized agentic model. https://seed.bytedance.com/zh/blog/official-release-of-seed1-8-a-generalized-agentic-model
[^27]: Alibaba Group, Wukong. https://www.alibabagroup.com/en-US/document-1971078136456019968
[^28]: Alibaba Cloud Model Studio, Managed Agents billing. https://help.aliyun.com/zh/model-studio/managed-agents-billing
[^29]: Alibaba Cloud WUYING / Model Studio Agentic Computer and Qoder product docs. https://www.alibabacloud.com/help/en/wuying-workspace/create-and-configure-jvscomputer-through-the-ai-management-center
[^30]: Zhipu, AutoGLM-Phone. https://docs.bigmodel.cn/cn/guide/models/vlm/autoglm-phone
[^31]: Zhipu, AutoClaw. https://autoclaw.zhipuai.cn/blog/product/
[^32]: Kimi Help Center, Agent / membership / Swarm. https://www.kimi.com/en/help/agent/agent-swarm
[^33]: MiniMax Agent. https://agent.minimax.io/
[^34]: Dify Pricing / product. https://dify.ai/zh/pricing
[^35]: Reuters, Manus origin / ARR / market context, 2026-01-13. https://www.reuters.com/technology/artificial-intelligence/talent-not-territory-will-define-ai-future-taosha-wang-2026-01-13/
[^36]: JoyAgent official platform; JoyClaw Professional listed as 2026-03-13 product. https://joyagent.jd.com/
[^37]: JD Yanxi intelligent human-machine interaction platform. https://yanxi.jd.com/
[^38]: Huawei, "华为云发布Agentic AI系列新品", 2026-06. https://www.huawei.com/cn/news/2026/6/inspire-agenticera-agenticinfra
[^39]: WPS 365, multi-agent table engine announcement / summary. https://plus.wps.cn/blog/p106760.html
[^40]: WPS 365, multi-agent FAQ. https://plus.wps.cn/blog/p106765.html
[^41]: WPS 365, intelligent knowledge base Agent mode. https://plus.wps.cn/blog/p129818.html
[^42]: WPS official community, single user complaint about AI-agent marketing / later separate charging, 2026-08. https://forum.wps.cn/topics/node/8?child=89
[^43]: WPS AI enterprise promotional pages; efficiency claims are vendor / case marketing. https://365.wps.cn/content/6a4d662b0d65417b95eb3f10906c8de3.html
[^44]: HONOR AI / YOYO. https://www.honor.com/cn/tech/honor-ai/
[^45]: HONOR, YOYO Claw PC. https://www.honor.com/cn/tech/yoyo-claw/
[^46]: HONOR, Robot Phone / Agentic OS, 2026-08-12. https://www.honor.com/cn/news/honor-robot-phone-launch/
[^47]: Alipay Agent Payment, overview / product. https://aipay.alipay.com/
[^48]: Alipay Agent Payment docs, AI pay / 402-based usage billing. https://aipay.alipay.com/docs/ai-receive/MACHINE_PAY.html
[^49]: Gonzalez-Pumariega et al., "On the Reliability of Computer Use Agents", arXiv:2604.17849. https://arxiv.org/abs/2604.17849
[^50]: Dong et al., "How Benchmarks Mis-Score Computer-Use Agents", arXiv:2607.28367. https://arxiv.org/abs/2607.28367

