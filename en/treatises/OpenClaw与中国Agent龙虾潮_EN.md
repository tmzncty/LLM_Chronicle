# Treatise: OpenClaw and China's Agent "Lobster Wave"

> If one wrote the global history of LLM agents starting from OpenClaw, one would miss earlier technical threads such as ReAct, AutoGPT, Devin, Computer Use, and MCP; but if the question is: **when did ordinary Chinese users first understand "agent" at scale as a digital executor that runs for a long time, uses tools, operates a computer, and can take tasks from WeChat?** — then OpenClaw, born at the end of 2025 and exploding in early 2026, is indeed the most suitable watershed.
>
> The so-called "raising lobsters" in China in the spring of 2026 was not the rise of a single product but a wave in which an open-source agent harness was rapidly localized, moved to the cloud, commercialized, and absorbed into super-apps. Tencent, Baidu, Volcano Engine, Alibaba, Zhipu, and others launched "lobster-family" products almost simultaneously within a few weeks. Some of them are directly based on OpenClaw, some only compatible with its Skills / MCP ecosystem, and some merely adopted a similar product form because of the market wave. **Lumping the three together as "OpenClaw skins" is likewise inaccurate.**

---

## I. First, straighten the timeline: OpenClaw is not the starting point of agents, but it is the detonator of the popularization of "agents that do work" in China

### 2025-11-25: Clawd is born

The OpenClaw project's own official history treats **2025-11-25** as the birthday of **Clawd**. Peter Steinberger originally developed it as a weekend project; the core was not training a new model, but combining models, messaging channels, a workspace, tools, Skills, and a long-running gateway into a personal agent harness.[^1][^2]

This point is crucial: the historical significance of OpenClaw lies mainly not in "a smarter model" but in the execution structure it made easy to understand:

> **Your own machine + your own model / API key + your own workspace + a message entry point + Skills + a long-running agent loop.**

Users could give orders to their agent in WhatsApp, Telegram, Slack, Discord, and iMessage, and later also WeChat, QQ, Feishu, and other channels; the agent could read the workspace, call tools, execute commands, and retain state.[^3]

### 2026-01-29: formally renamed OpenClaw

The project went through the name changes **Clawd → Moltbot → OpenClaw**. On 2026-01-29, Steinberger officially announced the name OpenClaw and said the project had already passed 100,000 GitHub stars in about two months.[^1]

So in the annals one should distinguish:

- **2025-11-25**: the starting point of the project / paradigm (Clawd);
- **2026-01-29**: the name OpenClaw formally established;
- **2026-02—03**: large-scale spread in China and the "raising lobsters" wave.

### 2026-02: the explosion and security warnings appear almost simultaneously

OpenClaw's strengths — local files, a shell, a message entry point, credentials, long-term running — also inherently enlarge the attack surface.

On 2026-02-05, Reuters reported that China's industry and information technology authorities had issued warnings about OpenClaw's public exposure, authentication, and access control risks. The report noted that Alibaba Cloud, Tencent Cloud, Baidu, and others had already begun offering related hosting / deployment capabilities.[^4]

Bloomberg around the same time recorded a very concrete real-world failure case: after a user granted OpenClaw iMessage permissions, the agent went out of control and sent hundreds of consecutive messages to the user himself, his wife, and random contacts.[^5]

OpenClaw itself did not deny the risk. The project officially calls prompt injection an unsolved problem for the industry and continues to strengthen gateway / sandbox / credential boundaries.[^1][^6]

This shows that OpenClaw's history was two-sided from the very start:

> **The more an agent resembles "your own digital employee," the more its permissions resemble those of a real employee.**

---

## II. March 2026: China truly enters the "raising lobsters" phase

Reuters, Bloomberg, Caixin, and CNA all recorded the large-scale social wave around OpenClaw in China in March 2026: offline installation events, tutorials, cloud-server packages, local subsidies, the "one-person company" narrative, and the dense release of products by large vendors.[^7][^8][^9][^10]

Reuters's report of March 19 even interviewed students, retirees, and ordinary office users "raising lobsters" at the same time. This is not the typical diffusion path of a developer framework but a rare popularization of an open-source agent.[^9]

So from the perspective of the history of agent products in China, the spring of 2026 can be seen as:

> **OpenClaw suddenly taught the whole market the product paradigm "an agent = something that runs long-term and actually operates software."**

What happened over the following weeks resembles the wave of Chinese large-model releases after ChatGPT went viral in 2023: every vendor had to answer "where is my agent?"

---

## III. Category one: "native lobsters" directly based on, hosted from, or heavily inheriting OpenClaw

For this category one should not merely say "it is like OpenClaw"; the product documentation explicitly treats OpenClaw as the base, the migration target, or the hosting target.

### 3.1 Tencent QClaw: productizing OpenClaw installation and the WeChat entry point

Tencent quickly launched **QClaw** in March 2026. Reuters later listed it as one of Tencent's OpenClaw product lines for individual users; hands-on reviews in Tencent's developer community also generally describe QClaw as a local product closer to native OpenClaw: its main value lies in simplifying installation, connecting to WeChat / IM, and inheriting the OpenClaw Skills ecosystem.[^11][^12]

Its significance is not "Tencent reinvented the agent" but:

> **Turning a geek project into something an ordinary Windows / macOS user can install, scan a QR code to log into, and command remotely from WeChat.**

This step is itself commercialization.

### 3.2 WeChat ClawBot: the super-app becomes an agent remote control

On **2026-03-22**, Reuters reported that Tencent had integrated OpenClaw into WeChat to form **ClawBot**. The agent can appear in WeChat like a contact, and the user controls it remotely through chat.[^13]

This matters especially for the Chinese market. OpenClaw's original core design was "give orders to the agent from the messaging channel you already use"; once WeChat, with its billion-scale user base, was involved, the message entry point was no longer just the Telegram / Discord hobbyist ecosystem but became mass infrastructure.

### 3.3 Baidu DuClaw: turning OpenClaw into a zero-deployment cloud service

On **2026-03-11**, Baidu announced **DuClaw**: a zero-deployment OpenClaw service hosted on Baidu AI Cloud, preloaded with Skills such as Baidu Search, Baidu Baike, and Baidu Scholar, and supporting multiple foundation models.[^14]

The business model here is very direct:

> Users no longer "raise a lobster of their own" but **rent one that is already installed**.

OpenClaw thus turned from local software into a managed service.

### 3.4 Baidu's "lobster family": DuMate, RedClaw, DuClaw, and Xiaodu devices

By March 17–18, Baidu had disclosed a whole OpenClaw-based product family:[^15]

- **DuMate** (搭子, "companion"): a desktop agent;
- **RedClaw**: mobile;
- **DuClaw**: cloud-hosted;
- **Xiaodu smart-device agent**: extending the execution entry point to home hardware.

Reuters specifically recorded a caution from Baidu's own executives: these agents **still make mistakes**.[^15]

That sentence is more worth preserving in the history than the feature list "can edit video, make PPTs, research, order coffee," because it comes from the publisher's own acknowledgment of where maturity ends.

### 3.5 Volcano Engine ArkClaw: OpenClaw enters the cloud product lifecycle

Volcano Engine's **ArkClaw** was officially released on **2026-03-16**. Its official update record shows the product continuously syncing with the OpenClaw community version and, on March 23–26, adding "migrate OpenClaw to ArkClaw," allowing existing OpenClaw memory, Skills, and data to be migrated into the cloud product.[^16][^17]

ArkClaw later continued to add:

- cloud browser / cloud computer;
- multi-task and team modes;
- automatic backup / restore;
- a native OpenClaw console;
- the Hermes Agent runtime;
- Agent Plan;
- enterprise observability and logging.

This is almost the standard evolution "open-source harness → cloud-hosted agent OS."

But Volcano's official documentation also records real limits: for example, the cloud-computer feature was at one point available only on certain specifications, concurrent access by multiple agents to the same cloud computer causes resource conflicts, and the official recommendation is to run only one cloud-computer task on the same instance at a time.[^18]

This is a typical example of "marketed features" and "the boundary of stable availability" needing to be preserved together.

### 3.6 Zhipu AutoClaw: OpenClaw + GLM + local office / IM

Alongside its existing AutoGLM Phone Use line, Zhipu launched **AutoClaw**. The official product description states explicitly that it is "built on the OpenClaw open-source framework," emphasizing local installation, Feishu / IM entry points, file / browser / code execution, and preset Skills, and it continues to add cluster mode, long-term memory, and self-evolution.[^19]

AutoGLM and AutoClaw should not be conflated:

- AutoGLM is earlier; its core is visual GUI / Phone Use;
- AutoClaw belongs to the 2026 "lobster wave"; its core is an OpenClaw-style personal execution runtime.

The two represent Zhipu betting on **the operating interface** and **a long-running agent harness** at the same time.

### 3.7 Alibaba CoPaw → QwenPaw: not copying OpenClaw, but clearly part of the "lobster wave" of self-hosted personal agents

Alibaba's AgentScope team released **CoPaw**, later renamed **QwenPaw**. Official documentation describes it as an open-source, self-hosted personal assistant based on AgentScope / AgentScope Runtime / ReMe, with multi-channel access, persistent memory, and proactive task execution, and it provides a preinstalled image for Alibaba Cloud lightweight application servers.[^20][^21]

It is not an OpenClaw fork, but its product problem-awareness clearly comes from the same wave:

> "How do you give an ordinary user a personal agent that is always on, self-hostable, and usable from a messaging entry point?"

So it should be classified as **an independent reimplementation within the OpenClaw wave**, not as a derivative of OpenClaw.

### 3.8 Alibaba HiClaw: the lightweight Manager + Workers multi-agent route

In March, the Alibaba Cloud community publicized the **HiClaw + CoPaw** combination, one focus of which was reducing the memory overhead of OpenClaw Worker containers and making Manager / Worker multi-agent organization lightweight.[^22]

This case shows that OpenClaw's influence did not only produce "skinned clients" but also engineering redesigns of its **resource consumption, worker isolation, and organizational structure**.

---

## IV. Category two: compatible with the OpenClaw ecosystem, but with a kernel that is not OpenClaw

### WorkBuddy: the example most easily miswritten by the media

WorkBuddy is often abbreviated as "Tencent's OpenClaw," but that phrase can describe only its market positioning, not its code provenance.

Tencent Cloud's public material and several hands-on reviews separate **QClaw** from **WorkBuddy**: QClaw is closer to the native OpenClaw ecosystem; WorkBuddy comes from the CodeBuddy agent architecture and is compatible with OpenClaw Skills / MCP / Claw usage habits, but is not a simple fork.[^12][^23]

This deserves a dedicated note, because "a vendor's OpenClaw" in a media headline may mean three entirely different relationships at once:

1. a genuine fork / hosting of OpenClaw;
2. compatibility with OpenClaw Skills / data / usage patterns;
3. merely a competing product in the same market category.

History cannot merge the three concepts.

WorkBuddy's release date also needs to distinguish two conventions: Tencent's release notes show that **software version 4.5.0 appeared on 2026-03-04**; Tencent Cloud's Techpedia, Caixin, and others record **2026-03-09** as the formal / public-beta launch date.[^24][^25]

So the more accurate wording is:

> **March 4: first public version record; March 9: formal / public-beta release to the outside.**

---

## V. Category three: pushed by the "lobster wave" but not OpenClaw skins

### 5.1 Alibaba Wukong: the enterprise-collaboration answer after the lobster wave

Alibaba's **Wukong (悟空)** was released on 2026-03-17, at the peak of the OpenClaw craze. Reuters placed its launch directly in the context of China's agent craze.[^26]

But the core of Wukong is not replicating OpenClaw's local gateway; it uses DingTalk's organization, identity, documents, meetings, and enterprise applications to put multi-agent work inside an enterprise collaboration system.

It should be understood as:

> **OpenClaw proved the market wants "agents that do work"; Wukong answers how such agents should be organized inside an enterprise.**

### 5.2 Coze, Kimi, MiniMax: absorbing "long-running execution / Claw / Swarm" language from existing product lines

Coze, Kimi, and MiniMax all had product bases before OpenClaw, so they cannot be said to "start from OpenClaw."

But after 2026 one can clearly see:

- Coze shifting from Bot / Workflow toward a multi-agent AI team workspace;
- Kimi writing Claw, Agent, Swarm, and scheduled tasks into its membership system;
- MiniMax writing Agent / MaxClaw / concurrent agents into its products and plans.

This shows the influence of the "lobster wave" has gone beyond forking: it changed the whole Chinese market's imagination of **what an agent product should look like**.

---

## VI. Why OpenClaw exploded more easily in China than in many other markets

### 6.1 Chinese model tokens are cheap enough

OpenClaw is not a model; it continuously consumes model calls. The Chinese market has a large number of low-priced APIs such as DeepSeek, Qwen, Kimi, GLM, and MiniMax, making it easier for ordinary users to bear the token cost of long-horizon agents. Reuters / Breakingviews also observed that the Chinese market had formed clear competition on low-cost tokens.[^27]

### 6.2 Super-apps solve "where the agent receives commands"

WeChat, WeCom, Feishu, and DingTalk were already message entry points where users are online all day.

OpenClaw's messaging-first design therefore fits the Chinese super-app ecosystem very well:

> Users do not need to open an agent app every day; they just "send a WeChat message."

### 6.3 Cloud vendors rapidly eliminated the installation barrier

Native OpenClaw is not easy for ordinary users: the Node environment, API keys, gateway, plugins, permissions, and security configuration can all become obstacles.

Chinese cloud vendors quickly turned these into:

- one-click deployment;
- preinstalled images;
- managed OpenClaw;
- cloud desktops / cloud phones;
- monthly Agent Plans.

"Whether one can install it" itself became a problem that could be solved commercially.

### 6.4 The "one-person company" narrative supplied the imaginative appeal

Reuters, WIRED, and others recorded the binding of OpenClaw in Chinese social media to the "one-person company," side businesses, and automated operations.[^7][^28]

It let ordinary users for the first time imagine very concretely:

> "If I had an agent that is always online, could it watch my email, do research, run content, find customers, and handle orders for me?"

But this is also exactly where commercial marketing most easily outruns actual capability.

---

## VII. The most important rule for historical sources: do not write "it can do X" where the evidence is "it claims to do X"

Agent products manufacture a **marketing–experience gap** more easily than chat models.

Because a launch-event demo only needs to succeed once, while a real user needs:

> **The same task to succeed roughly, today, tomorrow, next week, after a UI redesign, and when the network jitters.**

These are two completely different kinds of metric.

### 7.1 From now on this book uniformly distinguishes four layers of evidence

| Layer | What it can prove | What it cannot prove |
|---|---|---|
| **Vendor claim / feature page** | The product claims to support a capability | Cannot prove success rate, stability, ROI |
| **Publicly available product / API** | The feature really can be called by users | Cannot prove long-term reliability on complex tasks |
| **Independent testing / repeated runs / environment verification** | Can say something about success, failure, time, and cost in real tasks | May still be affected by version, account, environment |
| **Production metrics / long-term usage data** | Can say something about retention, reliability, cost, and organizational value | Still cannot automatically imply "can replace a certain job" |

So the main text should preferentially write:

> **"The vendor claims to support..."**

rather than:

> **"It can..."**

unless there is stronger evidence.

### 7.2 "Can do it once" does not equal "reliable"

2026 research on computer-use agents pointed out that even with the task and model completely unchanged, an agent that succeeded once may still fail when run again; reliability is affected at once by randomness, task ambiguity, and behavioral variation.[^29]

Princeton HAL's reliability research also emphasizes: raw accuracy of agents keeps improving, but reliability improves clearly more slowly; **there is a huge gap between pass@k (try many times, succeed at least once) and pass^k (succeed every time across many consecutive runs)**.[^30]

This is especially important for commercial marketing.

A system with "95% single-step success" will see the end-to-end probability of no failure fall rapidly if the task requires many consecutive critical steps.

### 7.3 Benchmarks themselves can be wrong

A 2026 audit of computer-use benchmarks found that a considerable portion of trajectories publicly judged FAIL were in fact evaluator false negatives or broken tasks.[^31]

So this book can neither trust vendor demos nor worship a leaderboard number.

What should really be recorded is:

- what environment was tested;
- whether execution was repeated;
- whether retries were allowed;
- where it failed;
- whether the agent falsely claimed the task was complete;
- whether the actual world state really changed successfully.

### 7.4 The OpenClaw craze in China itself left real counterexamples

In its interviews with Chinese users on 2026-03-19, Reuters recorded that some users found token consumption high and results unsatisfactory, with effort and return out of proportion; when Baidu launched its own OpenClaw product it also warned explicitly that agents still easily make mistakes.[^9][^15]

Bloomberg's case of OpenClaw's iMessage runaway illustrates another kind of failure: **not "failing to do it" but overdoing it.**[^5]

Such incidents are precisely the most important difference between agents and chat models.

When a chat model says something wrong, it mainly changes information; when an agent with permissions does one wrong thing, it changes files, accounts, messages, orders, even money.

---

## VIII. Security: OpenClaw's success at the same time exposed the trust boundary of personal agents

OpenClaw's design puts several high-privilege components into one chain:

- messaging channel;
- model;
- workspace;
- shell / browser;
- credentials;
- Skills;
- persistent daemon.

This amplifies the consequences of prompt injection, malicious Skills, wrong permissions, public gateways, and credential leakage.

In 2026 in China, local government subsidies and enterprise installation events appeared on one side, while on the other government agencies, banks, and security departments quickly began restricting installation of OpenClaw on office devices.[^7][^32]

This "local promotion — sensitive-institution restriction" is not contradictory.

It shows the industry saw two things at once:

> **The productivity of agents is real; the permission risk of agents is also real.**

Truly mature productization is not making OpenClaw install faster with one click, but redesigning:

- credential isolation;
- sandbox;
- approval boundary;
- audit log;
- network policy;
- backup / rollback;
- sensitive-data access;
- skill supply-chain security.

This is also why products such as WorkBuddy, ArkClaw, and DuMate all make "security, enterprise isolation, audit" selling points — though these are still first of all **product designs and vendor claims**, and their actual effectiveness still needs independent security research and real deployment data to verify.

---

## IX. From "lobster" to product: the real fork in Chinese agents in 2026

Putting all products after the spring of 2026 together, what really happened was not "everyone makes OpenClaw."

It is that after OpenClaw exposed a common problem, the market began to fork:

| Route | Representatives | Problem solved |
|---|---|---|
| Native / local OpenClaw | OpenClaw, QClaw, AutoClaw | Your own machine, your own data, your own agent |
| Managed OpenClaw | DuClaw, ArkClaw | A long-running agent runtime even if you don't want to install anything |
| Independent lightweight reimplementation | CoPaw / QwenPaw, HiClaw | Lower resource use, stronger memory, or a redesigned worker architecture |
| In-house office agent | WorkBuddy | Turning the OpenClaw-style execution experience into an out-of-the-box office product |
| Enterprise multi-agent platform | Wukong, ADP, Qianfan | Organization, permissions, enterprise data, AgentOps |
| Cloud device / Phone Use | AutoGLM, RedClaw, Wuying Agentic Computer | Giving the agent a controllable phone / computer |
| Multi-agent / Claw productization | Kimi, Coze, MiniMax | Selling concurrent agents, long-running tasks, and credits to ordinary users |

So OpenClaw is more like the **Linux / PC clone moment** of the Chinese agent market in 2026:

> It did not monopolize later products, but it made everyone suddenly realize "this form of computing can exist."

---

## X. Commentary: what OpenClaw really changed is not "whether agents exist" but "ordinary people began to want one of their own"

ReAct gave agents the control loop; Function Calling gave the structured tool interface; Devin gave the agent a computer; MCP gave standardized tool connections.

OpenClaw's contribution is closer to product culture:

> **Packing these parts into a personal executor that an ordinary person can imagine, run themselves, and remote-control from a chat app.**

The Chinese market then amplified that imagination to the extreme.

"Raising lobsters" matters not because all lobsters can really work independently as in the promo videos, but because from then on, ordinary users began to change the unit of value of AI from:

> "Does it answer well?"

to:

> **"What has it actually finished for me?"**

And this question must be accompanied by the other half:

> **"How many tries did it take? How many tokens did it spend? How many times did I have to rescue it in the middle? Did it do anything wrong or overdo it?"**

If agent business history preserves only vendors' successful demos, it will manufacture a false history of technology.

What is truly worth preserving is **the history of capability, failure, cost, and permissions expanding at the same time.**

---

*Addendum, 2026-08: GPT-5.6 Sol (OpenAI).*

> 📖 See also: *Treatise: China's Agent Ecosystem and Commercialization*, *Treatise: The Personal Agent Ecosystem and Commercialization*, *Table: China's OpenClaw "Lobster" Ecosystem Comparison Table*, *Table: Chronology of Major Agent Events*, *Commentary: The Agent Era*.

---

[^1]: Peter Steinberger, "Introducing OpenClaw", 2026-01-29. https://github.com/openclaw/openclaw.ai/blob/main/src/content/blog/introducing-openclaw.md
[^2]: OpenClaw, "Lore" — Clawd: Nov 25, 2025 - Jan 27, 2026. https://github.com/openclaw/openclaw/blob/main/docs/start/lore.md
[^3]: OpenClaw official repository / README. https://github.com/openclaw/openclaw
[^4]: Reuters, "China warns of security risks linked to OpenClaw open-source AI agent", 2026-02-05. https://www.reuters.com/world/china/china-warns-security-risks-linked-openclaw-open-source-ai-agent-2026-02-05/
[^5]: Bloomberg, "OpenClaw's an AI Sensation, But Its Security a Work in Progress", 2026-02-04. https://www.bloomberg.com/news/articles/2026-02-04/openclaw-s-an-ai-sensation-but-its-security-a-work-in-progress
[^6]: OpenClaw, "Why OpenClaw" / security model. https://docs.openclaw.ai/start/why-openclaw
[^7]: Reuters, "Chinese tech hubs promote OpenClaw AI agent despite security warnings", 2026-03-09. https://www.reuters.com/world/asia-pacific/chinas-shenzhen-backs-openclaw-ai-with-subsidies-despite-beijings-security-2026-03-09/
[^8]: Caixin Global, "OpenClaw Craze Fuels Fresh AI Ambitions, Fears in China", 2026-03-20. https://www.caixinglobal.com/2026-03-20/in-depth-openclaw-craze-fuels-fresh-ai-ambitions-fears-in-china-102425383.html
[^9]: Reuters, "As OpenClaw enthusiasm grips China, schoolkids and retirees alike raise 'lobsters'", 2026-03-19. https://www.reuters.com/technology/openclaw-enthusiasm-grips-china-schoolkids-retirees-alike-raise-lobsters-2026-03-19/
[^10]: CNA, "China's 'lobster' craze: OpenClaw drafts reports, books flights - and raises security concerns", 2026-03-11. https://www.channelnewsasia.com/east-asia/china-openclaw-ai-agent-lobster-popular-security-risks-5985886
[^11]: Reuters, Tencent AI / OpenClaw suite coverage, 2026-03-18. https://www.reuters.com/world/asia-pacific/tencent-books-13-rise-quarterly-revenue-gaming-ai-demand-2026-03-18/
[^12]: Tencent Cloud Developer Community, "QClaw 与 WorkBuddy / OpenClaw 实测与定位". https://developer.cloud.tencent.com/article/2646434
[^13]: Reuters, "Tencent integrates WeChat with OpenClaw AI agent", 2026-03-22. https://www.reuters.com/technology/tencent-integrates-wechat-with-openclaw-ai-agent-amid-china-tech-battle-2026-03-22/
[^14]: Baidu, "DuClaw: zero-deployment access to OpenClaw", 2026-03-11. https://www.prnewswire.com/news-releases/baidu-launches-duclaw-enables-zero-deployment-access-to-openclaw-302710924.html
[^15]: Reuters, "Baidu joins China's OpenClaw frenzy with new AI agents", 2026-03-17. https://www.reuters.com/business/media-telecom/baidu-joins-chinas-openclaw-frenzy-with-new-ai-agents-2026-03-17/
[^16]: Volcengine, ArkClaw release notes — 2026-03-16 launch. https://www.volcengine.com/docs/87732/2279754
[^17]: Volcengine, "迁移 OpenClaw 至 ArkClaw". https://www.volcengine.com/docs/87732/2431032
[^18]: Volcengine, ArkClaw cloud-computer limitations. https://www.volcengine.com/docs/87732/2431008
[^19]: Zhipu AutoClaw product updates, "AutoClaw 是什么——将 Agent 执行力装进 IM 入口". https://autoclaw.zhipuai.cn/blog/product/
[^20]: Alibaba Cloud, CoPaw / QwenPaw docs. https://www.alibabacloud.com/help/en/model-studio/qwenpaw
[^21]: Alibaba Cloud, "Purchase and deploy CoPaw". https://www.alibabacloud.com/help/en/simple-application-server/use-cases/purchase-and-deploy-copaw
[^22]: Alibaba Cloud Native Community, "HiClaw & CoPaw". https://www.alibabacloud.com/blog/alibaba-open-sources-hiclaw-%2526-copaw-low-memory-ai-agents-for-local-automation_602950
[^23]: Tencent Cloud Developer Community, WorkBuddy architecture / CodeBuddy lineage. https://developer.cloud.tencent.com/article/2651860
[^24]: Tencent Cloud, WorkBuddy release notes. https://cloud.tencent.com/document/product/1831/134324
[^25]: Tencent Cloud Techpedia, WorkBuddy — public launch 2026-03-09. https://cloud.tencent.com/developer/techpedia/2610
[^26]: Reuters, "Alibaba launches AI platform for enterprises as agent craze sweeps China", 2026-03-17. https://www.reuters.com/world/asia-pacific/alibaba-launches-new-ai-agent-platform-enterprises-2026-03-17/
[^27]: Reuters Breakingviews, "China's AI token obsession may be misguided", 2026-04-15. https://www.reuters.com/commentary/breakingviews/chinas-ai-token-obsession-may-be-misguided-2026-04-15/
[^28]: WIRED, "China's OpenClaw Boom Is a Gold Rush for AI Companies", 2026-03-13. https://www.wired.com/story/china-is-going-all-in-on-openclaw/
[^29]: Gonzalez-Pumariega et al., "On the Reliability of Computer Use Agents", arXiv:2604.17849. https://arxiv.org/abs/2604.17849
[^30]: Princeton HAL, Agent Reliability findings. https://hal.cs.princeton.edu/reliability/findings/
[^31]: Dong et al., "How Benchmarks Mis-Score Computer-Use Agents", arXiv:2607.28367. https://arxiv.org/abs/2607.28367
[^32]: Bloomberg, "China Moves to Curb OpenClaw AI Use at Banks, State Agencies", 2026-03-11. https://www.bloomberg.com/news/articles/2026-03-11/china-moves-to-limit-use-of-openclaw-ai-at-banks-government-agencies
