# Treatise: The Personal Agent Ecosystem and Commercialization

> Enterprise agents solve how an organization hands tasks to machines; personal agents solve a question closer to daily life: **to what extent is an ordinary person willing to hand over their files, browser, knowledge base, computer, phone, calendar, email, and long-running tasks to AI?**
>
> By 2026, a personal agent is no longer equivalent to "chatbot Pro edition." Products such as OpenClaw / QClaw, WorkBuddy, ima copilot, Kimi, Coze, MiniMax Agent, AutoGLM, Manus, Genspark, ChatGPT Agent, and Claude Cowork are taking different forms: some handle memory, some operate the local computer, some have a cloud sandbox, some orchestrate several sub-agents at once, and some pack dozens of models and agents into one subscription.
>
> But this treatise reminds, following the *Editorial Conventions v2.2*: **the features a vendor lists do not equal those features being stably usable in all real tasks.** "Supports PPT generation," "can automatically operate files," and "fully autonomous execution" are first of all product capability claims; real maturity also depends on repeat success rate, human takeover, time, cost, and recovery after errors.

---

## I. First, a definition: this treatise is about "personal productivity agents," not AI companion characters

Personal AI products can be divided into at least two categories:

1. **Companion / persona AI**: the focus is relationship, emotion, and continuity of character;
2. **Personal productivity agent**: the focus is files, tools, tasks, memory, automation, and deliverable results.

This treatise mainly records the second category.

A product that only chats, searches, or summarizes is not enough to enter here. It should have at least several of the following characteristics:

- can accept a complete task, not merely answer a question;
- can read and write files, web pages, knowledge bases, code, or apps;
- can observe results across multiple steps and keep acting;
- has persistent memory, projects, a workspace, scheduled tasks, or long-term state;
- can operate a local computer, cloud computer, browser, or phone;
- can commercialize "how many tasks, how many agents, how much automation" can run.

The real boundary of a personal agent is not "whether it talks like a person" but:

> **How much real software state it can change on your behalf.**

And the real maturity of a personal agent is not "how much is written on the feature page" but:

> **Whether those state changes can be completed repeatedly, stably, controllably, and at low cost.**

---

## II. By 2026, personal agents have split into six forms

| Form | Representative products | What users really buy |
|---|---|---|
| Desktop execution agent | WorkBuddy, Claude Cowork | Execution capability for local files, Office, web pages, code, and deliverables |
| Local persistent agent | OpenClaw / QClaw, Kimi Claw (local form) | An agent runtime that is always one's own, remote-controllable via IM |
| Personal knowledge / memory agent | ima copilot | Long-term memory, personal knowledge base, preferences, and continuing context |
| Cloud workbench / multi-agent | Kimi, MiniMax Agent, Manus, ChatGPT Agent | Cloud sandbox, research, browser, projects, parallel tasks, and automation |
| Agent Builder / creation workbench | Coze, Genspark | Assembling one's own agents, cloud devices, and many kinds of artifacts: content / code / web pages |
| Phone / GUI agent | AutoGLM, Doubao phone assistant | Directly operating phone apps and human interfaces that have no standard API |

These six categories often overlap, but they solve different problems.

So "which personal agent is strongest" is not a good question in itself. More meaningful is to ask:

> **Where does your work state live? How far does the agent's hand reach? Is it resident? Can it recover after failure? Will the same task succeed if done again?**

---

## III. OpenClaw / QClaw: the mass imagination of personal agents starts with "my machine"

OpenClaw's technical prehistory is no later than ReAct, AutoGPT, Devin, or Computer Use; but its special significance in China in 2026 was condensing the form of a personal agent into a very intuitive sentence:

> **Your assistant. Your machine. Your rules.**[^21]

Users decide for themselves the model, API key, workspace, message entry point, and long-running machine. By March 2026, China's "raising lobsters" wave popularized this geeky structure; products such as QClaw, DuClaw, and ArkClaw further turned installation, hosting, and messaging connections into consumer products.

QClaw's commercial value therefore may not be inventing a new agent algorithm, but:

> **Letting an ordinary user own a local agent that can be commanded remotely from WeChat / IM without having to understand Node, gateway, or Skill configuration.**

The advantage of this route is that users find it easier to control file location and machine; the risk comes from OpenClaw's own high-privilege structure: once the shell, files, credentials, Skills, and a long-running daemon are misconfigured, errors directly change the state of the user's computer.

So "running locally" cannot be equated with "naturally safe."

> 📖 For the complete diffusion history of OpenClaw in China, see *Treatise: OpenClaw and China's Agent "Lobster Wave"*.

---

## IV. WorkBuddy: the personal agent moves from "answering" to a desktop workbench

### 4.1 The date must be separated into two conventions: March 4 version record, March 9 public release

WorkBuddy was earlier easily written as "officially released 2026-03-04," but a more rigorous historical convention should separate:

- **2026-03-04**: Tencent's official release notes show the first public version record of WorkBuddy 4.5.0;[^1]
- **2026-03-09**: Tencent Cloud Techpedia and contemporaneous reports treat this day as the external formal / public-beta release point.[^22]

So this book writes uniformly from now on:

> **March 4: a public version record already exists; March 9: enters external formal / public-beta release.**

This also shows that "the first version exists," "the media release date," and "the GA commercialization date" are not always the same date.

### 4.2 WorkBuddy is not a simple OpenClaw fork

WorkBuddy is often abbreviated by the media as "Tencent's OpenClaw." If it only describes market position, the metaphor is understandable; if it describes code / product provenance, it is not accurate enough.

Tencent developer material separates QClaw from WorkBuddy: QClaw is closer to the productization of OpenClaw; WorkBuddy comes from the in-house agent architecture of the CodeBuddy series while being compatible with part of OpenClaw Skills / MCP / Claw usage habits.[^23]

So more accurate is:

> **WorkBuddy is an in-house office agent within the OpenClaw wave, not an OpenClaw skin.**

### 4.3 Official capabilities: files, Office, code, terminal, automated tasks, and deliverables

WorkBuddy's official versions and product material list:[^1][^2][^3][^4]

- multi-model switching;
- workspace / project;
- Skills;
- file read / write;
- terminal command execution;
- Office / documents / spreadsheets / PPT;
- artifact management;
- long-term memory;
- automated tasks;
- MCP / Plugins / Connectors;
- Tencent Docs integration;
- sub-agent sandbox;
- desktop, mobile, mini-program, and IM entry points.

Tencent describes it as: the user gives a natural-language goal, the system autonomously decomposes, plans, and executes, finally delivering Word, Excel, PPT, charts, and other work results.[^4]

According to the v2.2 conventions, this should be written as:

> **"The official documentation claims to support the above workflows and artifact delivery."**

Rather than writing without verification:

> "WorkBuddy can reliably complete these tasks unattended."

Real experience is affected by file structure, permissions, network, Office formats, external services, model randomness, and the ambiguity of the task itself. Hands-on user tests in Tencent's community also show clear differences by scenario: some think QClaw is more suitable for simple personal office work, some value OpenClaw's freedom of customization more, and WorkBuddy leans toward standardized office / team work; this experience can serve only as **community testing with a limited sample** and cannot become an overall verdict of who wins.[^23][^24]

### 4.4 Pricing: personal agents form a "free → high-frequency → heavy" gradient

WorkBuddy's current public pricing for the domestic individual edition is:[^5]

| Edition | Regular monthly | Continuous monthly | Base credits / month | Typical positioning |
|---|---:|---:|---:|---|
| Trial | Free | — | 500 | Trying agent-based office work |
| Standard | ¥99 | ¥70 | 2,000 | Daily high-frequency office work |
| Advanced | ¥199 | ¥140 | 4,000 | Individual advanced users |
| Flagship | ¥999 | ¥700 | 20,000 | Heavy personal agent users |

The official documentation states that WorkBuddy and CodeBuddy share the same account credit pool.[^5]

The plans are also tiered by the number of automated tasks.[^6]

This shows that consumers are no longer buying only a "chat membership" but:

> **Intelligent credits + automated task quota + file / code / artifact execution budget.**

---

## V. Tencent's personal agent matrix: ima is memory, WorkBuddy is execution, QClaw is the persistent runtime

On **2026-06-05**, at its AI industry application conference, Tencent listed **QClaw, WorkBuddy, Yuanbao, ima, and Tencent Docs** as its AI productivity toolset for individual users, while separately launching WorkBuddy Enterprise, ClawPro, ADP, and other enterprise products.[^7]

This shows Tencent itself has not converged "personal agent" into one super app.

### 5.1 WorkBuddy: the hands / delivery layer

The center is files, Office, web pages, code, projects, artifacts, and automated tasks.

### 5.2 QClaw: the persistent local runtime

Tencent launched the QClaw international beta on **2026-04-21**.[^8]

QClaw emphasizes Windows / macOS local deployment, model switching / BYOK, remote commands from a phone IM, and completing file / software tasks on the user's own machine.[^8][^9]

Its product significance is:

> **Turning your own computer into an agent node that is always online and can be summoned remotely.**

### 5.3 ima copilot: the brain / long-term memory layer

Tencent ima launched the knowledge agent `copilot` on **2026-04-29** and fully opened it on **2026-05-25**.[^10]

Its focus is user profiles, long-term memory, personal knowledge base, preferences, and Skills, rather than high-privilege computer operation.

A Tencent Cloud community user summarized the two very vividly: ima is responsible for "thinking," WorkBuddy for "doing."[^11]

This is community experience, not an official architecture definition, but it does reveal a possible layering of personal agents:

> **Memory / knowledge and execution / permissions need not necessarily be merged indefinitely into one product.**

---

## VI. Kimi: writing the "workload" of a personal agent directly into membership entitlements

Kimi's current membership openly commercializes Agent / Swarm / concurrency capabilities:[^12][^13]

| Plan | Monthly fee | Agent-related entitlements (official wording) |
|---|---:|---|
| Andante | ¥49 | About 30 Agent runs; scheduled tasks; Kimi Code |
| Moderato | ¥99 | About 60 Agent runs; parallel tasks; Agent Swarm quota |
| Allegretto | ¥199 | Higher Agent / Swarm quota; Goal Mode; Kimi Claw |
| Allegro | ¥699 | Higher parallel agents / subtasks, long-term projects, and storage quota |

Agent, Deep Research, PPT, Docs, Sheets, Code, Work, Claw, and others share a credit pool; Kimi Claw's always-on cloud host also consumes credits.[^12][^13]

So what users buy is:

> **Number of tasks + concurrent work + model computation + persistent runtime.**

But "more Swarm" does not automatically equal higher ROI. Multi-agent increases total token / runtime; only when tasks can be parallelized and coordination cost is low enough can a wall-clock advantage turn into real value.

---

## VII. Coze: Agent Builder + cloud devices + a personal creation environment

Coze 3.0's individual plans sell points, cloud devices, cloud / local agents, projects, and creation tools at the same time.[^14]

It is closer to:

> **AI creation software + Agent Builder + cloud device + credits.**

Cloud phones / cloud computers in particular show that the cost of a personal agent begins to include "keeping an execution environment online," not only model tokens.

Such features likewise need to be looked at against real limits: network, third-party app logins, CAPTCHAs, cloud-device latency, and runtime resources can all open a gap between "supports cloud devices" and "reliably completes tasks."

---

## VIII. MiniMax Agent: subscription + credits + concurrent execution

MiniMax positions its product directly as a **"general AI Agent"** on the Chinese App Store and offers Plus / Max / Ultra memberships and extra credits.[^15][^16]

This shows personal agents are copying the commercial structure of mature internet products:

> **Monthly card + resource packs + higher concurrency / peak priority + premium features.**

However, membership revenue or MiniMax's total company revenue cannot all be attributed to agents; voice, video, model APIs, and other businesses must be understood separately.

---

## IX. Phone agents: closest to life, and most in need of a human boundary

Phone agents such as AutoGLM and Doubao phone assistant face WeChat, Taobao, Meituan, 12306, Didi, Xiaohongshu, banking, and life-services apps.

If mature, they could theoretically string together:

> search → choose → fill forms → place order → confirm before payment → track status

into one continuous chain.

But the reliability of a phone agent cannot be proved by a single demo. Real-world boundaries include:

- login / second-factor authentication;
- CAPTCHAs / QR-code scanning;
- app UI updates;
- pop-ups and ads;
- payment confirmation;
- risk control;
- recalling a wrong order or message.

So this book still writes phone agents as a route that is **high-potential, high-privilege, and still in need of long-term proof of reliability**, not as "the phone can already be handed over entirely to AI."

---

## X. Manus and Genspark: Cloud Computer and "AI Costco"

### Manus

Manus's individual business model runs from Free to Pro, tiered by credits, concurrent tasks, scheduled tasks, and a persistent **Cloud Computer**.[^17][^18]

What users buy is not an answer but a slice of cloud task capacity that can exist over the long term.

### Genspark

Genspark markets itself as **"AI Costco"**: one subscription aggregating frontier models, Super Agent, Deep Research, Slides, Sheets, Docs, Code, and multimedia tools.[^19][^20]

This model shows the personal agent market may also produce an "AI general contractor": users do not care which company's model sits underneath but buy a working layer responsible for routing and combining multiple models / agents.

Likewise, aggregating "dozens of agents / models" is only breadth of supply; whether time is saved still depends on task routing, result quality, and credit consumption.

---

## XI. Between the marketing page and real use, personal agents are especially prone to a gap

Personal agent demos are often very impressive: a PPT from one sentence, an entire folder organized, automatic email sending, a process completed across apps.

But what the real world needs is:

> **Doing the same thing repeatedly and still succeeding roughly.**

2026 research on computer-use agents shows that the same task / model may succeed once and fail the next time when executed repeatedly; reliability is affected by randomness, task ambiguity, and behavioral variation.[^25]

Interviews with real OpenClaw users in China also contained complaints about **high token cost, unsatisfactory results, and poor return on investment**.[^26]

So personal agents should at least record at the same time:

| Dimension | What to ask |
|---|---|
| Claimed capability | What does the vendor say it supports? |
| Availability | GA / beta / invite-only test / demo? |
| Repeat reliability | What happens when the same task is repeated ten times? |
| Intervention | How many rescues are needed for login, CAPTCHA, confirmation, failure? |
| Latency | How long does the agent actually take to finish? |
| Cost | Total cost of token + runtime + tool + cloud device? |
| Recovery | After interruption / wrong action, can it resume / roll back? |
| Trust | Will users dare to hand over email, files, accounts, and pre-payment flows? |

This is closer to ordinary people's actual experience than a static benchmark.

---

## XII. The commercial unit of personal agents: moving from membership to persistent runtime

By 2026 four layers of commodities can already be seen:

1. **Seat / monthly membership**: WorkBuddy, Kimi, Coze, MiniMax, Manus, Genspark;
2. **Credits / points**: controlling high-cost models, agents, and artifact generation;
3. **Task / automation / concurrency**: automated tasks, Swarm, concurrent workers, scheduled jobs;
4. **Runtime**: the QClaw local daemon, Kimi Claw, Manus Cloud Computer, Coze cloud devices.

So the commercial evolution of personal agents can be written as:

> **Chat membership → intelligent quota → automated tasks → concurrent workers → persistent runtime.**

This also means that in future users may be buying not "an AI app" but a slice of ongoing compute / execution capacity that belongs to them.

---

## XIII. Why personal agents may be harder than enterprise agents

Enterprises at least often have IT administrators, organizational accounts, a permission system, SOPs, approvals, and logs.

A personal computer, however, mixes:

- private photos;
- work files;
- cookies;
- SSH keys;
- email;
- WeChat;
- cloud drives;
- banking web pages;
- family material.

So the hardest question for personal agents is not "does it have a shell" but:

> **Without an administrator drawing permission boundaries for the user, how do you let the agent really do things without giving it a master key?**

This is precisely why local-first, authorized folders, credential isolation, sandbox, confirmation boundaries, and audit become the core of competition on the consumer side.

---

## XIV. Commentary: what personal agents are fighting over is the control layer between the user and all software

A traditional OS manages:

> processes, files, windows, hardware.

Personal agents begin to try to manage:

> **goals, context, memory, tool selection, task lifecycle, and automatic execution.**

WorkBuddy, QClaw, ima, Kimi, Coze, MiniMax, Manus, and Genspark look very different, but they are all fighting for the same position:

> **Who becomes the middle layer in the user's digital life that persists, knows what you want to do, and can push work forward across applications for you.**

OpenClaw's "raising lobsters" wave made this imagination spread at scale among ordinary users for the first time, but it also laid out the other half of the problem at the same time:

> **How much an agent claims it can do does not matter; what matters is whether it can, at an acceptable cost and risk, repeatedly finish over the long term the things the user actually needs.**

If personal agents really become a "second operating-system layer" in future, what decides victory will not be only model benchmarks.

More likely:

> **Reliability × permission design × memory × task cost × user trust.**

---

*Addendum, 2026-08: GPT-5.6 Sol (OpenAI).*

> 📖 See also: *Treatise: OpenClaw and China's Agent "Lobster Wave"*, *Treatise: The AI Agent Ecosystem*, *Treatise: Agent Products and Commercialization*, *Treatise: China's Agent Ecosystem and Commercialization*, *Table: Personal Agent Product Comparison Table*.

---

[^1]: Tencent WorkBuddy release notes / changelog, first public 4.5.0 record, 2026-03-04. https://cloud.tencent.com/document/product/1831/134324
[^2]: Tencent WorkBuddy Changelog / later updates. https://www.workbuddy.cn/docs/workbuddy/Changelog
[^3]: WorkBuddy, "AI Agent 办公新范式". https://www.workbuddy.cn/work/
[^4]: Tencent Cloud, WorkBuddy product page. https://cloud.tencent.com/product/workbuddy
[^5]: Tencent WorkBuddy Docs, Pricing. https://www.workbuddy.cn/docs/workbuddy/Pricing
[^6]: WorkBuddy home / pricing. https://www.workbuddy.cn/home
[^7]: Tencent, "腾讯云首发效率智能体工具集，构建面向多元人群的AI生产力入口", 2026-06-05. https://www.tencent.com/zh-cn/tencent-cloud-debuts-productivity-agent-suite-creating-a-new-gateway-to-ai-for-users-and-enterprises/
[^8]: Tencent, QClaw international beta, 2026-04-21. https://www.tencent.com/zh-cn/%E8%85%BE%E8%AE%AF%E6%8E%A8%E5%87%BAqclaw%E6%B5%B7%E5%A4%96%E7%89%88%EF%BC%8C%E9%99%8D%E4%BD%8Eai%E6%99%BA%E8%83%BD%E4%BD%93%E9%83%A8%E7%BD%B2%E9%97%A8%E6%A7%9B/
[^9]: Tencent Cloud Docs, QClaw. https://intl.cloud.tencent.com/zh/document/product/1300/81043
[^10]: Tencent Cloud Developer, ima copilot knowledge Agent. https://cloud.tencent.com/developer/techpedia/2613/20569
[^11]: Tencent Cloud Developer Community, "左手脑子，右手手脚——我的 IMA Copilot 与 WorkBuddy 联用实战", 2026-07-15. https://cloud.tencent.com/developer/article/2709666
[^12]: Kimi Help Center, membership pricing. https://www.kimi.com/help/membership/membership-pricing
[^13]: Kimi Help Center, Agent Credits and Billing Rules. https://www.kimi.com/en/help/agent/agent-quota-and-billing
[^14]: Coze Docs, subscription plans. https://docs.coze.cn/guides_edition
[^15]: Apple App Store China, "MiniMax - 通用AI Agent". https://apps.apple.com/cn/app/minimax-%E9%80%9A%E7%94%A8ai-agent/id6446482834
[^16]: MiniMax Agent, subscription / credit rules. https://agent.minimax.io/doc/en/credit-rules.html
[^17]: Manus Help Center, membership pricing, 2026-03-16. https://help.manus.im/en/articles/11711111-what-is-the-current-membership-pricing-for-manus
[^18]: Manus Help Center, Cloud Computer plans, 2026-06-05. https://help.manus.im/en/articles/15392078-understanding-cloud-computer-plans-and-billing
[^19]: Genspark, Membership Benefits. https://www.genspark.ai/zh-cn/membership-benefits-lp
[^20]: Genspark Help Center, Membership Plans. https://www.genspark.ai/helpcenter/membership-plans
[^21]: OpenClaw official lore. https://docs.openclaw.ai/lore
[^22]: Tencent Cloud Techpedia, WorkBuddy public launch record, 2026-03-09. https://cloud.tencent.com/developer/techpedia/2610
[^23]: Tencent Cloud Developer Community, QClaw / WorkBuddy architecture and positioning. https://developer.cloud.tencent.com/article/2646434
[^24]: Tencent Cloud Developer Community, multi-day QClaw / WorkBuddy user test. https://developer.cloud.tencent.com/article/2687513
[^25]: Gonzalez-Pumariega et al., "On the Reliability of Computer Use Agents", arXiv:2604.17849. https://arxiv.org/abs/2604.17849
[^26]: Reuters, "As OpenClaw enthusiasm grips China, schoolkids and retirees alike raise 'lobsters'", 2026-03-19. https://www.reuters.com/technology/openclaw-enthusiasm-grips-china-schoolkids-retirees-alike-raise-lobsters-2026-03-19/
