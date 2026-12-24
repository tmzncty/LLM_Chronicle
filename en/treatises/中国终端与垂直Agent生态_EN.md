# Treatise: China's Device and Vertical Agent Ecosystem

> If the history of agents in China records only model companies, the OpenClaw "lobster" wave, and enterprise AgentOps, it still misses a large piece: **operating systems, PC vendors, phone vendors, and search, office, imaging, and document tools are themselves becoming the host of agents.**
>
> This layer matters especially because ordinary users may not take the initiative to install a standalone agent app. What is more likely to happen is: the computer they bought already has Tianxi (天禧), the phone system already has MiClaw / Xiaoyi (小艺) / YOYO, the search tool already has Nami AI, the imaging software already has RoboNeo / Picchi, and document tools plug into OpenClaw directly as Skill / MCP. Agents therefore sink from "an application" into **a control layer of devices and vertical software**.

---

## I. First, correct a piece of history easily obscured by the "lobster wave"

OpenClaw is an important detonator of mass high-privilege personal agents in China in 2026, but **agent products in China did not appear only with OpenClaw.**

At least several earlier threads can be seen:

- **2024-10**: Zhipu AutoGLM had already pushed visual models into Phone / GUI action;
- **2025-06-11**: 360 released the "Nami AI super search agent," repackaging search from "giving an answer" into "planning, calling tools, delivering results";[^1]
- vivo's BlueHeart agent platform already supported workflows, knowledge bases, plugins, and on-phone debugging in 2025;[^2]
- phone system-level AI assistants also continued to absorb memory, third-party app control, and multimodal capability.

So this book now adopts a more precise periodization:

> **OpenClaw is not "the birth of Chinese agents" but the turning point at which ordinary Chinese users formed nationwide-level awareness of the "persistent personal execution agent."**

This also explains why, after OpenClaw went viral, device vendors quickly used the `Claw` name or emphasized "can get things done": they did not start from zero but reorganized existing AIOS / assistant / local-model capabilities into the agent narrative.

---

## II. Xiaomi: MiClaw puts the agent directly inside HyperOS and the "human–car–home" ecosystem

### 2.1 2026-03-06: MiClaw small-scale closed beta

Xiaomi's official developer platform states explicitly that **Xiaomi MiClaw opened a small-scale closed beta on 2026-03-06**, positioned as a **system-level AI agent** built on the Xiaomi MiMo large model.[^3]

In its annual material, Xiaomi further describes the goal: after user understanding and authorization, MiClaw can call application and ecosystem capabilities, autonomously select system-level tools to execute commands, and accumulate experience through a memory system.[^4]

What this route shares with OpenClaw is "moving from dialogue to execution," but the two are not the same kind of system:

- OpenClaw centers on the harness / gateway / Skills controlled by the user;
- MiClaw's strategic position is an **OS-level agent**, naturally touching Xiaomi phones, PCs, cars, IoT, and the account system.

So even though the name contains `Claw`, it cannot be written as an OpenClaw fork without code evidence.

### 2.2 April: the Agent ecosystem platform opens MCP / Skill / Agent publishing

On **2026-04-21**, Xiaomi announced that the Agent ecosystem platform was recruiting for a small-scale public beta. Developers can upload:[^3]

- MCP;
- Skill;
- Agent;

and generate, debug, and publish agents through an online development and testing back end; created agents are distributed only within MiClaw.[^5]

This means what phone OS vendors are beginning to do is not merely "a system assistant" but:

> **An Agent App Store / Agent runtime ecosystem.**

Xiaomi then published the Agent platform service agreement and Agent publishing standards, covering developer qualifications, runtime environment, permission security grading, supply chain, and external component security.[^6]

Such documents are more worth entering the history than launch events: once a real agent platform matures, the most important questions become **who can publish a Skill, what permissions it can obtain, and how the platform reviews and revokes it.**

### 2.3 HyperOS 4: system-level execution capability enters the broader "Xiaoai" entry point

The official description of Xiaomi HyperOS 4 already writes Super Xiaoai 2.0's "expert mode" into the system and lists deep research, PPT / web page / video generation, cross-device file access, home, and travel capabilities.[^7]

The same page also leaves very valuable limitation notes:

- some capabilities are available only on specific models / versions;
- devices and third-party services must meet conditions;
- generated results may be biased or incomplete;
- confirmation before modifying, deleting, or sending data applies only in specific expert modes;
- fetching files across devices requires the device not to sleep, to be online, and to have background services running.

This is precisely the complete form that agent history should preserve:

> **Capability list + version conditions + permission confirmation + operating prerequisites.**

---

## III. Lenovo: the AI PC vendor turns "its own agent" into a device–cloud hybrid system

Lenovo's historical position differs greatly from that of model companies.

Its most important assets are not model APIs but:

- PCs;
- tablets;
- phones;
- local NPU / GPU;
- file and system capabilities;
- cross-device accounts.

### 3.1 Tianxi: a "personal super agent" route already existed before OpenClaw

In early March 2026, Lenovo was already calling **Tianxi AI 3.5** a device-side personal super agent, emphasizing device–edge–cloud, multi-agent collaboration, and AI PC / tablet / phone cross-device use.[^8]

This shows that when the OpenClaw wave arrived, Lenovo was not hastily building an agent from scratch.

### 3.2 March 18: Tianxi AI Claw

On **2026-03-18**, Lenovo officially released **Tianxi AI Claw** and prepared for internal testing. Official marketing says it can break down steps, run processes, allocate resources, and make judgments, positioned as "zero barrier, always-on cross-device, safe and trustworthy."[^9]

These words must be understood according to the v2.2 conventions:

> "7×24," "trustworthy," and "autonomously executes complex tasks" are first of all vendor product goals and cannot automatically equal independently measured long-term success rates.

But it does prove a product turning point: **PC vendors are beginning to treat the agent runtime as a device system capability, not just a chat app.**

### 3.3 OpenClaw runs in parallel with Lenovo's own architecture

In March Lenovo also publicized an experiment deploying OpenClaw to the device-side concept machine Project Kubit, and gave vendor test data such as single-run OSWorld success rates.[^10]

At the same time, Tianxi Claw later evolved into its own execution system, combining a personal knowledge base, Skills, device–cloud hybrid scheduling, and security mechanisms. Tianxi AI 4.0 in May continued to strengthen this route.[^11]

So "Lenovo Claw" cannot simply be equated with "Lenovo's OpenClaw."

More accurately:

> **OpenClaw is one reference ecosystem and experimental framework; Tianxi is the OS / device-native agent product Lenovo is trying to control.**

---

## IV. Huawei devices: Xiaoyi moves from "smart assistant" into a system-level agent / multi-agent framework

Huawei Cloud's AgentArts is an enterprise platform; Xiaoyi on the device side is a completely different history.

### 4.1 HarmonyOS Agent Framework: the agent becomes an OS service layer

Huawei's current official Xiaoyi page explicitly lists the **HarmonyOS Agent Framework (HMAF)**, emphasizing multimodal input, app / device capabilities, and multi-agent collaboration, and presents **A2A** as a cross-platform / framework / vendor agent collaboration protocol.[^12]

The most important thing here is not "Xiaoyi is also called an agent."

It is:

> **OS vendors are beginning to write agent discovery / orchestration / app capability into the system framework.**

### 4.2 "Xiaoyi helps out": moving from chat into app control

In Huawei's official support documentation, **"Xiaoyi helps out" (小艺帮帮忙)** already clearly belongs to app-control services: users can ask Xiaoyi in natural language to complete tasks such as shopping, booking flights, and downloading videos; they can also teach daily operations as a dedicated skill through one image, one sentence, or one demonstration.[^13]

The official documentation also explicitly marks this capability as still in **public testing**, with limited supported models.

This sentence "in public testing" is very important.

History should not merely copy:

> "Xiaoyi can book flights."

More accurately:

> **"Huawei is publicly testing an app-control agent on some HarmonyOS devices, with the official documentation listing target tasks such as booking flights."**

### 4.3 Huawei's own FAQ directly admits that generative agents make mistakes

The official FAQ for "Xiaoyi phone assistant" contains a very rare question of great value as historical evidence:

> Why are answers inaccurate, wrong, or repetitive?

Huawei's answer explicitly acknowledges that generative AI is objectively uncertain, that generated content is for reference only, and that users need to discriminate.[^14]

This says more about the reality of agent products in 2026 than any "leading AIOS" marketing:

> **Even an OS vendor's own official help documentation must tell users that it may be wrong.**

---

## V. vivo: the agent platform already exists, but should not be conflated with high-privilege persistent agents

vivo has a formal **BlueHeart agent platform**, supporting:[^2]

- role / text / entertainment / productivity agents;
- complex processes;
- workflow;
- knowledge base;
- plugin;
- MCP plugin;
- API access;
- real-device debugging on phones.[^15]

BlueHeart Xiao V / BlueOS also already support operating some third-party apps and devices.[^16]

But judging from currently public material, its core narrative is still closer to:

> **A system-level smart assistant + Agent Builder / plugin ecosystem.**

This cannot be directly equated with the OpenClaw-style personal runtime that obtains shell / files / browser high privileges and runs persistently.

So the significance of including vivo in this book is: **China's device agent ecosystem has long been growing; vendors simply differ completely in the permission radius they give "agents."**

---

## VI. 360: the search agent predates the lobster wave, and after OpenClaw a "security agent" grew too

### 6.1 2025-06: Nami AI super search agent

On **2025-06-11**, 360 released the "Nami AI super search agent," whose marketed core shifted from "search gives answers" to "understand the purpose, call tools, execute automatically, deliver results."[^1]

This can directly refute an oversimplification:

> **Chinese "agent products" did not first appear in March 2026.**

However, Nami AI is closer to a search / research / creation agent and is not on the same route as OpenClaw's high-privilege local execution.

### 6.2 The 2026 lobster wave: 360 Lobster Guard

After OpenClaw went viral, 360 entered again from its strongest position, security, launching **360 Lobster Guard**, emphasizing least privilege, human-in-the-loop, and protection against malicious Skills / API keys / data leakage.[^17]

This has considerable historical resonance:

> **Once the agent ecosystem matures to a certain degree, security software itself also becomes a layer of the agent runtime.**

360's description of its security product's capability is still a vendor claim; whether it can cover all Skill / prompt injection / credential attacks requires independent security research and cannot be judged from the product page alone.

---

## VII. Meitu: vertical agents do not operate the operating system but deliver professional creative output directly

Agent history is easily hijacked by "who can operate the computer."

Meitu offers another mature route:

> **In a vertical domain, an agent does not necessarily need universal permissions; it only needs to organize a professional toolchain and deliver results.**

### 7.1 RoboNeo: visual agent productization

Meitu disclosed that **RoboNeo** officially launched in July 2026 and reached one million MAU in its first month; Meitu calls it an agent and has it call the group's various imaging capabilities.[^18]

These MAU figures are **company-disclosed data**; they can record the scale of commercial reach but are not independent third-party measurements.

### 7.2 Picchi / Agent Teams / MVLAND: professional multi-agent

The 2026 Meitu Image Festival further launched / upgraded:[^19]

- **Picchi**: a portrait-retouching agent that learns an individual's or others' retouching style;
- **Meitu Design Studio Agent Teams**: multi-agent work for e-commerce visual assets;
- **MVLAND**: multi-agent collaborative generation of music visual content;
- **MeituHub**: an imaging production-line foundation connecting models, tools, and workflows.

The official material also disclosed commercial data such as MAU / ARR / ARPPU for Meitu Design Studio, Kaipai, and Vmake Labs.[^20]

These numbers can prove that vertical productivity AI already has paying demand, but cannot directly prove how much of the revenue is generated by "autonomous agents" themselves; the business definition should be preserved.

---

## VIII. Quark Scan King: traditional tools begin to turn themselves into Skill / MCP peripherals for agents

Quark itself is currently more like an AI browser / search / document tool than a high-privilege general agent.

But the **Quark Scan King open platform** showed a change in 2026 very much worth writing about: it simultaneously provides:[^21]

- OpenClaw Skill;
- API;
- MCP;
- CLI;
- Hermes Agent;

exposing dozens of capabilities such as OCR, scanning, format conversion, and question recognition to agents.

This represents another kind of agent ecosystem expansion:

> **Not every company needs to build an agent; many mature pieces of software will choose to become "peripherals" of agents.**

This may have more long-term value than building another general chat agent, because vertical tools often already have mature algorithms, users, and business processes.

Likewise, Quark's official page uses a great deal of marketing language such as "precise," "fully automatic," and "efficiency improvement"; these can be recorded as vendor positioning, but specific OCR / automation success rates require independent task evaluation.

---

## IX. Why Xiaomi, Lenovo, and Huawei may have a long-term advantage over standalone agent apps

One of the biggest problems for a standalone agent app is:

> **It has to request permissions from the operating system.**

OS / PC / phone vendors themselves already own:

- accounts;
- files;
- notifications;
- foreground / background lifecycle;
- system APIs;
- cross-device channels;
- NPU / GPU;
- security hardware;
- the app installation and permission framework.

So they naturally have the chance to make agents deeper.

But "deeper" also means more dangerous:

> **When a system-level agent does something wrong, the potential consequences are far greater than for a web chat bot.**

So this route will ultimately compete not only on model capability but on:

- permission design;
- local / cloud boundary;
- memory ownership;
- cross-device identity;
- confirmation;
- audit;
- rollback;
- developer Agent / Skill review.

Xiaomi's agent publishing standards, Huawei's model / public-testing restrictions, and Lenovo's security architecture marketing all show device vendors are aware of this problem; but whether the security is really effective still requires vulnerabilities, incidents, and long-term real-world testing to verify.

---

## X. Commentary: the "big-vendor entry point" of the agent era need not look like ChatGPT

After 2023, people easily judge AI products with one fixed image:

> There is a chat box; you ask it a question; it answers.

The agent era may be completely different.

The agent an ordinary user uses most in future may not have a standalone "agent app" at all:

- it may be MiClaw inside HyperOS;
- Xiaoyi inside HarmonyOS;
- Tianxi inside a Lenovo PC;
- a capability distributed to the phone by vivo's BlueHeart platform;
- an office agent inside WPS;
- a retouching agent inside Meitu;
- a Quark OCR Skill called by OpenClaw.

So the real unit of competition is not the app icon but:

> **Who can legitimately, safely, and stably obtain enough real-world interfaces, and then turn model decisions into verifiable actions.**

This is also why the history of agents in China must write model companies, the OpenClaw community, cloud vendors, super-apps, phone OS, PC vendors, and vertical software at the same time.

Miss any one layer, and the "execution layer" is miswritten as "another round of the chatbot wars."

---

*Addendum, 2026-08: GPT-5.6 Sol (OpenAI).*

> 📖 See also: *Treatise: China's Agent Ecosystem and Commercialization*, *Treatise: OpenClaw and China's Agent "Lobster Wave"*, *Treatise: The Personal Agent Ecosystem and Commercialization*, *Treatise: Agent Marketing Claims, Field Testing, and Reliability*, *Table: China's Device and Vertical Agent Comparison Table*.

---

[^1]: 360 社区（厂商社区）, "国内首个！纳米AI超级搜索智能体正式发布！", 2025-06-12 (states the product launched June 11). https://bbs.360.cn/thread-16162567-1-1.html
[^2]: vivo 开放平台, 蓝心智能体平台. https://developers.vivo.com/product/ai/blueSmartPL
[^3]: 小米澎湃OS开发者平台, "Agent生态平台开启小范围公测的通知", 2026-04-21 (states explicitly that MiClaw began its small-scale closed beta on 2026-03-06). https://dev.mi.com/xiaomihyperos/announcement/detail?id=41
[^4]: Xiaomi 2025Q4 / 2026 annual report material, MiClaw and Xiaomi Miloco. https://ir.mi.com/system/files-encrypted/nasdaq_kms/assets/2026/03/24/5-35-52/25Q4%20CN%20AC%20Xiaomi.pdf
[^5]: 小米澎湃OS开发者平台, Agent应用发布操作指南. https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2305
[^6]: 小米澎湃OS开发者平台, Agent平台服务协议 / Agent发布标准. https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2302 ; https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2299
[^7]: Xiaomi HyperOS 4 官方页面. https://os.mi.com/
[^8]: 联想官网, 2026 焕新季 / 天禧 AI 3.5. https://brand.lenovo.com.cn/brand/ppn03670.html
[^9]: 联想官网, "联想发布天禧AI Claw 内测将启动", 2026-03-18. https://brand.lenovo.com.cn/brand/ppn03698.html
[^10]: 联想官网品牌纪事, Project Kubit / OpenClaw / OSWorld, 2026-03-19. https://brand.lenovo.com.cn/brand/ppn03709.html
[^11]: 联想官网, 天禧 AI 4.0, 2026-05-19. https://brand.lenovo.com.cn/brand/ppn03769.html
[^12]: 华为消费者业务, 小艺 / 鸿蒙智能体框架 / A2A. https://consumer.huawei.com/cn/mobileservices/celia/
[^13]: 华为消费者业务, "小艺帮帮忙服务功能介绍". https://consumer.huawei.com/cn/support/content/zh-cn16073021/
[^14]: 华为消费者业务, "玩机助手智能体介绍" FAQ. https://consumer.huawei.com/cn/support/content/zh-cn16065931/
[^15]: vivo 蓝心智能体平台, 手机端调试智能体. https://agents.vivo.com.cn/documents/gpts?id=2007
[^16]: vivo BlueOS / 蓝心小V. https://developers.vivo.com/product/blueOS
[^17]: 360 社区（厂商社区）, "360龙虾卫士重磅上线", 2026-03-16. https://bbs.360.cn/thread-16178836-1-1.html
[^18]: 美图公司, RoboNeo 上线首月 MAU 披露. https://info.meitu.com/zh
[^19]: 美图, "2026美图影像节发布8款产品", 2026-06-17. https://www.meitu.com/zh/media/438
[^20]: 美图, 生产力应用 MAU / ARR / ARPPU 披露. https://www.meitu.com/zh/media/439
[^21]: 夸克扫描王开放平台, 36项AI能力与多种 Agent 接入方式. https://scan.quark.cn/business/news-detail/26070801.html
