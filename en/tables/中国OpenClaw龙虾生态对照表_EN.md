# China's OpenClaw "Lobster" ecosystem comparison table

> Updated: 2026-08-28. This table collects only the main "lobster" routes for which **product existence, origin relationship, or public usage status can be confirmed**, and does not copy every name from the community's so-called "14 vendors / 20 vendors / hundred-lobster list." Note in particular: media shorthand such as **"Tencent's OpenClaw" or "Alibaba's lobster" does not mean the code is necessarily based on OpenClaw.**

| Product | Vendor / team | Relation to OpenClaw | Main form | Confirmed capability / product facts | Known limitations / real-world boundaries | Commercialization / status |
|---|---|---|---|---|---|---|
| **OpenClaw** (formerly Clawd / Moltbot) | Peter Steinberger / open-source community | Original parent | local-first personal agent harness | Messaging channels, workspace, Skills, shell/browser, long-lived gateway, multiple models | Complex installation / permissions; prompt injection, security, and misoperation risks; real user cases show runaway mass messaging | MIT open-source; users bear model / machine costs themselves |
| **QClaw** | Tencent | Highly inherits / productizes OpenClaw | Local personal Agent | One-click install, WeChat / IM remote control, OpenClaw Skills | Customization and compatibility change with versions; still inherits OpenClaw's permission / Skill risks | Aimed at individuals, lowers deployment barrier |
| **ClawBot / WeChat OpenClaw plugin** | Tencent / WeChat | OpenClaw messaging entry point | WeChat gateway | OpenClaw is remote-commanded as a WeChat contact / plugin | Permission, message-input, and prompt injection risks remain | WeChat gradually scaling / ecosystem entry point |
| **WorkBuddy** | Tencent | **Not an OpenClaw fork; CodeBuddy architecture, compatible with OpenClaw Skills / MCP / Claw conventions** | Desktop work Agent | Files, Office, terminal, Skills, automated tasks, Tencent Docs, multiple models / experts | Official capabilities are numerous, but complex tasks still need review; version logs continuously fix session, file, points, Claw issues | Personal subscription + credits + enterprise edition |
| **DuClaw** | Baidu AI Cloud | Hosted OpenClaw | managed cloud agent | zero-deployment OpenClaw; Baidu Search / Baike / Scholar Skills | Cloud hosting does not mean improved reliability; fees and permissions shift to the platform | Cloud service |
| **DuMate** | Baidu | OpenClaw-based / enterprise enhanced | Desktop / enterprise Agent | Desktop office work, enterprise security and management enhancements | Baidu itself reminds that Agents still make mistakes; production reliability needs separate proof | Enterprise / production-oriented positioning |
| **RedClaw** | Baidu | OpenClaw-based | Mobile / Phone Agent | Cross-app / multi-device task route | GUI, login, CAPTCHA, dynamic UI all affect stability | Product family member |
| **Xiaodu OpenClaw Agent** | Baidu | OpenClaw-based | Smart home / hardware entry point | Extends the Agent entry point to Xiaodu devices | Permission boundaries for physical / home actions are more sensitive | Product family experiment |
| **ArkClaw** | Volcano Engine | Hosts and continuously syncs OpenClaw; supports migrating OpenClaw state | managed agent + cloud browser/computer | OpenClaw migration, backup and recovery, cloud browser / cloud computer, team mode, observability, Agent Plan | Official documentation states explicitly: some specs do not support cloud computers; multiple Agents operating the same cloud computer simultaneously easily conflict over resources, single task recommended | Cloud subscription / Agent Plan / enterprise edition |
| **AutoClaw** | Zhipu | Officially stated to be based on OpenClaw | Local personal Agent | IM, files, browser, code, 50+ Skills, memory / cluster mode | Many features do not mean stability in all scenarios; long-term self-evolution and similar capabilities still need repeated empirical testing | Ready to use on download / monetization of models and services |
| **CoPaw → QwenPaw** | Alibaba AgentScope | Independent reimplementation; not an OpenClaw fork | self-host personal assistant | Multi-channel, ReMe memory, proactive tasks, local / cloud deployment | Alibaba Cloud documentation explicitly requires assessing security and stability; still depends on model and server resources | Open-source + cloud image + Token/Coding Plan |
| **HiClaw** | Alibaba Cloud community | Independent lightweight multi-Agent design under the OpenClaw wave | Manager + Worker multi-agent | Attempts to reduce worker container memory, splitting manager/worker | An engineering route, not a mature end-user product | Open-source / technology ecosystem |
| **Wukong** | Alibaba / DingTalk | **Not an OpenClaw fork; an independent enterprise Agent driven by the lobster wave** | enterprise multi-agent workspace | DingTalk organization / permissions / documents / calendar / enterprise apps, multi-Agent collaboration | Invited testing / high complexity of enterprise scenarios; vendor demos cannot be directly equated with production completion rates | Personal Suanli + enterprise sales |
| **Kimi Claw / Agent / Swarm** | Moonshot AI | Not a simple OpenClaw fork; absorbs Claw / persistent-agent product forms | cloud agent / swarm | Agent, Swarm, scheduled tasks, Claw runtime, Code | More concurrency does not mean higher ROI; total token / runtime cost may increase markedly | Membership + credits + Agent / Swarm quota |
| **Coze OpenClaw cloud computer / Coze 3.0** | ByteDance | Can connect / host third-party Agents such as OpenClaw; the platform itself is independent | cloud device / AI team workspace | Third-party Agent access, cloud computer / cloud phone, multi-Agent project spaces | Cloud devices billed by online duration; external Agent permissions / compatibility still need governance | Subscription + points + cloud device duration |
| **MiniMax + OpenClaw provider / MaxClaw** | MiniMax | OpenClaw officially supports the MiniMax provider; MiniMax's own Agent product is independent | model provider + personal cloud agent | Domestic / international MiniMax OAuth/API can be configured directly in OpenClaw; also has its own Agent / Claw | provider compatibility details change with API / thinking format | Token Plan / Agent subscription |

---

## I. The whole ecosystem can no longer be summed up with the word "wrapper"

At least four categories must be distinguished:

1. **Directly using / productizing OpenClaw**: QClaw, DuClaw, ArkClaw, AutoClaw;
2. **OpenClaw-based device / enterprise derivatives**: DuMate, RedClaw, Xiaodu Agent;
3. **Compatible with the OpenClaw ecosystem but with an in-house kernel**: WorkBuddy;
4. **Independent reimplementations / new products driven by the lobster wave**: QwenPaw, HiClaw, Wukong, and subsequent Claw / persistent-agent products from Kimi / Coze and others.

Without this distinction, "all the big Chinese vendors are wrapping OpenClaw" becomes a very convenient but false historical narrative.

---

## II. A feature list cannot serve as a success-rate table

| Common vendor page phrasing | How the history should write it |
|---|---|
| "Automatically completes complex tasks" | "The vendor claims support for multi-step automatic execution"; without repeated empirical testing, do not write "can complete stably" |
| "No human supervision needed throughout" | Record as a product goal / marketing; at the same time check whether login, CAPTCHA, approval, and high-risk actions need humans |
| "One-click generate PPT / reports" | Proves the artifact entry point exists, does not automatically prove the content is correct, the format stable, or time shorter |
| "Multi-Agent collaboration improves efficiency" | Must also ask about total token / runtime cost, serial bottlenecks, conflicts, and human acceptance |
| "Local operation is safer" | Only means the data boundary may be more controllable; does not mean Skill, plugins, shell, credentials carry no security risk |
| "Enterprise-grade security" | Must continue checking sandbox, credential isolation, audit, network policy, and independent security assessment |

---

## III. Typical gaps already seen in real use

### OpenClaw

- Reuters interviews with Chinese users recorded complaints of **high token cost, low return on investment, and unsatisfactory results**;
- Bloomberg recorded a runaway case in which, after connecting to iMessage, the Agent sent hundreds of messages to contacts;
- MIIT and financial / government institutions separately issued warnings about public exposure, permissions, and the risk of installing on office devices.

### Baidu's "lobsters"

When Baidu publicly released DuMate / RedClaw / DuClaw, its executives also explicitly reminded that Agents **still make mistakes**. This limitation must be placed in the same stretch of history as capability claims such as "edit video, make PPT, research, order coffee."

### ArkClaw

Volcano Engine's official documentation states explicitly:

- Some low-spec instances later no longer support cloud computers;
- Cloud computer smoothness is affected by resource spec;
- Multiple Agents / multiple sessions simultaneously triggering cloud computer tasks cause resource contention, so it is recommended that only one cloud computer task run per instance at a time;
- Complex CAPTCHA, QR-code login, and high-risk permission confirmation require human takeover of the cloud browser.

These limitations are closer to real product engineering than "supports cloud computers, multi-Agent."

### WorkBuddy / QClaw

User empirical testing in Tencent's developer community shows clear scenario divergence: some tests find QClaw more convenient for simple personal office work, OpenClaw freer for deep customization, and WorkBuddy more oriented toward standardized office work / teams; other articles record users not knowing how to instruct the Agent, redundant features, and permissions or workflows not fitting.

These are not unified conclusions, but they are enough to show:

> **Between "the product has this feature" and "this feature really saves time for a specific user" there is still a long distance.**

---

## IV. To judge whether a "lobster" is really mature, look at at least eight items

1. **Task success**: is the final environment state really correct;
2. **Repeat reliability**: is the same task stable when repeated;
3. **Human intervention**: how many times does a human have to rescue it along the way;
4. **Latency**: how long does completing the task actually take;
5. **Cost**: total cost of token, runtime, tools, cloud devices;
6. **Recovery**: can it resume / roll back after failure;
7. **Security**: how are prompt injection, Skills, credentials, shell, and network permissions isolated;
8. **Availability**: is the so-called feature GA, beta, invited testing, or only a launch-event demo.

Looking only at "how many Skills, how many Agents, how many kinds of tasks it can do" will systematically overestimate product maturity.

---

## V. Sources

For detailed history and sources see "Treatise: OpenClaw and China's Agent 'Lobster Wave'" and "Treatise: China's Agent Ecosystem and Commercialization."

*Supplemented 2026-08: GPT-5.6 Sol (OpenAI).*
