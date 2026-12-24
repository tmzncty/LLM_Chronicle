# Personal Agent product comparison table

> Updated: 2026-08-28. What is compared here is **personal productivity agents** for individuals / freelancers / small teams, not pure chatbots or emotional-companion products.
>
> Important: **"The vendor says it supports a capability" does not equal "that capability has been proven to be repeatably completed."** This table adds a "Product status / known boundaries" column to avoid writing launch events, feature lists, and single demos directly as facts about production reliability.

| Product | Main market | Where it runs | Official / product-layer capability | Public price / metering | Product status / known boundaries | Personal Agent route |
|---|---|---|---|---|---|---|
| Tencent WorkBuddy | China / international | Windows / macOS + cloud services | Files, Office, PPT, data, code, terminal, MCP, Skills, automated tasks, multiple experts | Free; ¥99/199/999 monthly, continuous subscription about ¥70/140/700; credits + automated task quotas | A public 4.5.0 "formal release" record exists on 2026-03-04; the March—June changelog continuously fixes task hangs, history loss, queues, sandbox recovery, BOT/permission issues, showing the product is real but reliability engineering is still changing rapidly | Desktop execution workbench |
| Tencent QClaw | China / international | **Local computer** + IM remote command | OpenClaw productization, local files, remote execution, BYOK, multiple models | Client + own model / Token Plan; core cost comes from the model and local runtime | beta / fast evolution; lowering the deployment barrier does not equal lowering runtime complexity, depends on the local machine being online, the model/API, and the local environment; public repeat success rate is limited | local-first resident personal Agent |
| Tencent ima copilot | China | Web / Desktop / Mobile + personal knowledge base | Long-term memory, user profile, knowledge base, Skills, custom models | Basic features free; the focus is personal knowledge / memory | The focus is memory / knowledge rather than high-privilege computer execution; long-term memory quality, portability, and cross-product consistency remain open questions | Personal knowledge and memory Agent |
| Kimi Agent / Swarm / Claw | China | Web / App / Desktop + cloud sandbox | Deep Research, Office, Code, Goal Mode, Swarm, scheduled tasks, persistent Claw | ¥49/99/199/699 + unified credits; Agent / Swarm / runtime layered | Agent / Swarm are formally commercialized; cross-task ROI, coordination error rates, and average human takeover rate of highly concurrent Agents are not generally disclosed, and "more sub-agents" cannot be directly equated with higher productivity | Cloud workbench + multi-Agent |
| Coze 3.0 | China | Web / Desktop / App + cloud device | Cloud Agent, local Agent, Skills, projects, cloud phone/cloud computer, code and creation | ¥0 / 39.9 / 99 / 199 / 999; points + cloud devices | Commercial product; complex-task performance depends on the combination of Agent, model, Skill, and cloud device; points / cloud device cost and configuration complexity are part of the actual experience | Agent Builder / AI team workspace |
| MiniMax Agent | China / international | App / Web / cloud | general Agent, Agent Team, Claw, Code, multimodality | China App Store Plus ¥49, Max ¥119, Ultra ¥469; credits | Formal subscription product; the number of concurrent Agents has been commoditized, but concurrency itself does not prove the absence of coordination overhead between tasks | General cloud Agent + concurrent workers |
| AutoGLM / Doubao phone assistant | China | smartphone / cloud phone | cross-app GUI actions, phone task execution | Partly free / API / partner hardware; no unified standard personal subscription yet | AutoGLM already has a real product/API; the Doubao phone assistant still clearly retains an early exploration character. GUI is affected by app updates, login, CAPTCHA, payment, pop-ups, and risk control, so human confirmation boundaries must be kept | Phone Agent |
| WPS Lingxi / WPS AI | China | WPS desktop / cloud computer | Documents, PPT, long-term office context, AI-native office assistant | Membership / Lingdian and other tiers | The official community has individual reports of PPT hangs, cloud computer task errors, connection failures, and disputes over Lingdian cost and entitlement splitting; these cannot represent all users, but prove that "advertised capability" and "actual usability / subscription experience" should be recorded in separate columns | Office-native Agent |
| Manus | Global (originated in China) | cloud sandbox / persistent Cloud Computer | browser, research, slides, website, scheduled/concurrent tasks | Free; Pro from $20/month; credits; Cloud Computer billed separately | Commercialization is clear; the cloud environment lowers local configuration difficulty, but persistent runtime, concurrent tasks, and expensive work are constrained by credits / cloud capacity | General cloud Agent / cloud computer |
| Genspark | Global (Chinese-founded team background) | cloud workspace | Super Agent, Slides, Sheets, Docs, Code, Deep Research, multi-model orchestration | Plus $24.99/month; Pro $249.99/month; 10k / 125k credits | Formal commercial product; aggregating multiple models / Agents reduces the user's selection cost, but also increases questions about underlying suppliers, routing, and credits transparency | "AI Costco" aggregated workbench |
| ChatGPT Agent / Work | Global | OpenAI cloud | browser, research, files, connectors, artifacts, long-running tasks | ChatGPT subscription + higher tier / credits | High product maturity, but website state, permissions, human confirmation, and task type still determine actual success rate; product existence does not equal all web work being doable unattended | General cloud Agent |
| Claude Cowork / Claude Code | Global | Desktop / terminal + Anthropic cloud | files, code, desktop task execution, long-horizon work | Claude subscription / API usage | Coding scenarios have Git/test/CI verifiers, while knowledge work and computer-use depend more on the environment; computer-use research has shown success/failure variance in repeated execution of the same task | desktop / terminal Agent |
| OpenClaw native | Global / high popularity in China | local / cloud / IM | shell, files, browser, Skills, long-lived workspace, IM remote command, multiple models | Open-source software + own model/API/machine costs | The core parent of China's 2026 "raise lobsters" eruption; extremely extensible, while accompanied by security configuration, token cost, inefficient results, and high-privilege misoperation risks | Open personal Agent runtime |

---

## I. Looking by "where the Agent lives"

### Local-first

- OpenClaw
- QClaw
- Partly Kimi Claw local
- Partly AutoGLM / Phone Agent

Core advantage: files and execution environment stay on the personal device, suited to long-term memory, local material, and low latency; the cost is that the local machine must stay online, and permission risk is more direct.

### Desktop app + cloud model

- WorkBuddy
- Claude Cowork
- WPS Lingxi
- Cursor / coding agents (adjacent category)

Products of this kind look most like an "AI desktop operations layer": the user keeps using their own files and applications, but planning and part of the reasoning occur in the cloud.

### Fully cloud Agents

- Kimi Agent / Swarm
- Manus
- Genspark
- ChatGPT Agent
- MiniMax Agent

The advantage is that sandbox, browser, concurrency, and long-term tasks are easy to manage uniformly; the problems are privacy, credentials, ongoing fees, and vendor lock-in.

### Phone / GUI Agents

- AutoGLM
- Doubao phone assistant

These products have the largest real-world radius of action, and therefore the highest authorization and misoperation risk.

---

## II. Looking by "what the individual user buys"

| Unit of sale | Product examples | What the user actually buys |
|---|---|---|
| Monthly membership | WorkBuddy, Kimi, Coze, MiniMax, WPS, Manus, Genspark | The basic ticket into the product ecosystem |
| Credits / points | WorkBuddy, Kimi, Coze, MiniMax, WPS Lingdian, Manus, Genspark | A unified budget for high-cost models, tools, and Agent tasks |
| Number of automated tasks | WorkBuddy, Kimi, Manus | How much work can run detached from live conversation |
| Concurrent tasks / Agents | Kimi, MiniMax, Manus | How many "digital workers" one has at the same time |
| Persistent runtime | OpenClaw, QClaw, Kimi Claw, Manus Cloud Computer | Whether the Agent can stay online long-term and preserve environment and state |
| Cloud device | Coze, Manus, part of Phone Agents | Giving the Agent a computer / phone that persists |
| BYOK / own-choice model | OpenClaw, QClaw, ima, part of open platforms | Decoupling the Agent runtime from the model vendor |

---

## III. Tencent's personal Agent trio

| Product | What it is more like | Core state | Typical tasks | Real-world boundaries to watch |
|---|---|---|---|---|
| ima copilot | **Brain / memory layer** | Personal knowledge base, user profile, long-term memory | Looking things up, understanding historical material, writing assistance | "Remembered" needs to be distinguished between retrieved, stored long-term, and actually recalled correctly |
| WorkBuddy | **Hands and feet / delivery layer** | Projects, files, tasks, artifacts | Making PPTs, editing spreadsheets, handling files, executing code | The changelog shows queues, history, sandbox, permissions, and connectors can all become failure points |
| QClaw | **Resident local runtime** | Local computer, file system, IM remote entry point | Remotely having the local machine keep working after leaving the computer | Local machine online status, permissions, security configuration, and underlying model cost are borne more by the user |

These three capabilities can appear in one super-product, or keep a division of labor over the long term.

What is worth continuing to watch in personal Agent history is precisely: **whether the memory layer, execution layer, and runtime layer will eventually merge.**

---

## IV. Don't only write "maturity" — also write "reliability evidence"

### Already formal commercial products

- WorkBuddy
- Kimi
- Coze
- MiniMax Agent
- WPS Lingxi / WPS AI
- Manus
- Genspark
- ChatGPT Agent / Claude Cowork

This shows they are already purchasable, sustainably maintained products, **not that all official capabilities already have independent repeat reliability data**.

### Already have real user products, but the commercial / reliability model is still forming

- QClaw
- ima copilot
- AutoGLM / Doubao phone assistant
- The various local/cloud derivatives of OpenClaw

Their importance lies mainly in product form and entry point, not in proven high ARPU or high automation success rate.

### Reliability should still be asked item by item

1. Running the same task 10 times in a row, how many times does it succeed?
2. How many retries are allowed?
3. After failure, does it stop safely, roll back, or leave a half-finished state?
4. How many times does the user have to take over?
5. What is the total task cost?
6. Does the success rate hold after a product upgrade / page change?

---

## V. Most worth continuing to track

1. Whether individual users are willing to open local file / email / calendar permissions long-term;
2. Whether local-first Agents regain popularity because of privacy and cost;
3. Whether personal memory can migrate across products;
4. Whether automated tasks and persistent runtime become standard in ordinary subscriptions;
5. How Phone Agents authorizes irreversible actions such as payment, messaging, and ordering;
6. Which architecture ultimately dominates: "one super Agent" or "multiple specialized Agents + a unified memory layer";
7. Whether products begin to publish repeated-run reliability, human intervention rate, and cost per successful task.

---

## VI. Commentary

The personal Agent is the layer in Agent commercial history most easily obscured by enterprise narrative and most easily beautified by promotional videos.

Enterprises will buy Salesforce, Copilot Studio, ADP, and Bailian; ordinary users will not.

What individuals actually encounter is:

> **On my computer there are dozens of folders, a dozen pieces of software, five chat tools, several cloud drives, a pile of web pages, and long-accumulated private knowledge. Who can connect all of this?**

And real products must further answer:

> **It did it today; can it still do it tomorrow? When it fails, will it mess up my files, send the wrong messages, or burn a large amount of credits?**

So what personal Agents ultimately compete on is not "enterprise workflow automation," but **who becomes the long-term control layer between the user and all software, while being stable enough, recoverable, and affordable.**

The existence of WorkBuddy, QClaw, ima, OpenClaw, Kimi, Coze, MiniMax, WPS, Manus, and Genspark shows that this market has already moved from "AI assistant" to the stage of the "personal Agent stack."

---

*Table compiled 2026-08: GPT-5.6 Sol (OpenAI).*

> 📖 See also "Treatise: Personal Agent Ecosystem and Commercialization," "Treatise: OpenClaw and China's Agent 'Lobster Wave'," "Treatise: Agent Promotion, Empirical Testing, and Reliability," "Table: Agent Product Reliability Observation Table," "Treatise: China's Agent Ecosystem and Commercialization."
