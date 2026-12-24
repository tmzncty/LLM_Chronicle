# China Agent products and platforms comparison table

> Updated: 2026-08-28. "China Agent" here is recorded separately by operating entity, team origin, and execution layer. **"Officially lists a capability" does not equal "stably usable for real tasks"**; this table adds an "Evidence / limitations" column to distinguish product status, vendor claims, public limitations, and empirically tested boundaries. Prices change; this table is not a procurement quotation.

| Product / platform | Vendor / team | Type / relation to OpenClaw | Main runtime environment | Commercialization / status | Evidence / known limitations and historical position |
|---|---|---|---|---|---|
| **OpenClaw** | Peter Steinberger / community | Parent open-source personal-agent harness | local machine + IM + workspace | MIT; model / machine costs borne by the user | The 2026 China "raise lobsters" ignition point; high privileges also bring prompt injection / shell / credential risks |
| **QClaw** | Tencent | OpenClaw productization / local-first | Windows / macOS + WeChat / WhatsApp / Telegram | Client + BYOK / model fees | Lowers the deployment barrier; closer to the native OpenClaw route, and not equivalent to WorkBuddy |
| **ClawBot** | Tencent / WeChat | OpenClaw's WeChat entry point | WeChat | Progressively productized | The Agent is remote-commanded like a contact; a broader messaging entry also broadens the prompt-injection boundary |
| **WorkBuddy** | Tencent | **In-house CodeBuddy architecture; compatible with OpenClaw Skills / MCP** | Windows / macOS / mobile / Mini Program | Free; ¥99/199/999 monthly, continuous subscription about ¥70/140/700; credits | Official claims of file/Office/code/terminal/automated-task support; stability on complex tasks still needs judgment by repeated empirical testing |
| **ima copilot** | Tencent | Personal knowledge / memory Agent | Web / Desktop / Mobile + KB | Personal knowledge entry point | Leans more toward memory and knowledge; not equivalent to a high-privilege executor |
| **Tencent Cloud ADP** | Tencent Cloud | enterprise AgentOps | Tencent / customer cloud | subscription / PU; workbench / Claw runtime commercialized; cloud License | Agentic Loop, RAG, Workflow, Multi-Agent, observability; enterprise control layer |
| **DuClaw** | Baidu | Managed OpenClaw | Baidu Cloud / Web | Managed cloud service | zero-deployment OpenClaw; cloud hosting lowers the install barrier but does not automatically improve task reliability |
| **DuMate** | Baidu | OpenClaw-based desktop / enterprise | PC / enterprise | Formal product family | Baidu executives publicly reminded that Agents still make mistakes easily |
| **RedClaw** | Baidu | OpenClaw-based mobile | Mobile | Product family | Phone / cross-app route; GUI / login / risk control affect stability |
| **Xiaodu OpenClaw Agent** | Baidu | OpenClaw-based hardware entry | smart devices | Product family / exploration | Execution actions extend to home hardware; permission boundaries are more sensitive |
| **Baidu Qianfan Agent** | Baidu AI Cloud | enterprise Agent platform | Baidu Cloud | model/search/RAG/KB and other items billed separately | Agent engine, MCP/tools, Workflow; enterprise platform layer |
| **ArkClaw** | Volcano Engine | Managed OpenClaw, can migrate OpenClaw state | Volcengine + cloud browser/computer | Agent Plan / cloud subscription | Official statement is explicit: some specs have no cloud computer; concurrent cloud computers conflict over resources; CAPTCHA / high-risk operations require human takeover |
| **Coze 3.0** | ByteDance | Independent AI Team Workspace, can connect third-party / OpenClaw | Web / Desktop / App / cloud devices | personal/team/enterprise + points + PAYG | One person + multiple Agents / multiple people + multiple Agents; cloud devices being online itself incurs cost |
| **Feishu OpenClaw** | Feishu / ByteDance | Official OpenClaw one-click deployment / deep Feishu integration | Feishu group / cloud | Open to Feishu users / campaign quota | Vendor claims support for multi-Agent teams, templates, cloud memory; breadth of features does not equal continuous success rate |
| **Feishu aily** | Feishu | enterprise custom Agent | Feishu | Open to users / enterprise product | Knowledge, permissions, scheduled tasks, document/Bitable operations; Team Agent route |
| **Feishu Bitable agents** | Feishu | business-data Team Agent | Feishu Bitable | 2026-07 product capability | Reads/writes real business tables, reminders / analysis / write-back; depends on table structure and enterprise permissions |
| **Seed1.8 / Seed2.x** | ByteDance Seed | Agent-native model foundation | API / Volcengine / products | model API | Search, Code, GUI, workflow belong to the model base, not equivalent to a complete terminal Agent |
| **Doubao phone assistant** | ByteDance | Phone Agent | partner smartphones | early hardware / product exploration | The real app environment is affected by login, CAPTCHA, payment, and UI updates |
| **Wukong** | Alibaba / DingTalk | Independent enterprise multi-Agent, not an OpenClaw fork | DingTalk + cloud | Suanli packages + enterprise sales | Directly inherits organizational identity, calendar, documents, approvals, permissions; the enterprise-collaboration answer |
| **QwenPaw / CoPaw** | Alibaba AgentScope | Independent reimplementation during the OpenClaw wave | self-host / cloud image | open-source + cloud deployment | AgentScope/Runtime/ReMe; official documentation also reminds users to assess security/stability themselves |
| **HiClaw** | Alibaba Cloud community | lightweight manager/worker multi-Agent | local/cloud | open-source / ecosystem | Focuses on optimizing worker resources; not equivalent to a mature consumer commercial product |
| **Bailian Managed Agents** | Alibaba Cloud | managed Agent runtime | Alibaba Cloud | **¥0.5/hour runtime + model token + tools/MCP** | A Chinese cloud vendor explicitly billing Agent runtime as a separate item |
| **WUYING Agentic Computer** | Alibaba Cloud | enterprise Agent cloud computer | WUYING | cloud infra / enterprise | Gives the Agent an independent managed cloud computer, rather than directly taking over an employee's physical PC |
| **Qoder CN** | Alibaba Cloud | Coding Agent / IDE | Desktop + cloud models | Token/Coding Plan/PAYG | Coding Agent entry point, linked with the model/credits system |
| **AutoGLM / AutoGLM-Phone** | Zhipu | Phone / GUI Agent, **earlier than OpenClaw** | Android / cloud phone | App/API/partner | Representative of China's Phone Use; must not be miswritten as a product of the 2026 lobster wave |
| **AutoClaw** | Zhipu | Officially stated to be based on OpenClaw | local + IM | download / model service | files/browser/code/Skills/memory; feature claims need to be separated from long-term empirical testing |
| **GLM Agent API / PPT** | Zhipu | vertical Agent API | API | task-flow / API usage | Commoditization of vertical artifact Agents |
| **GLM Coding Plan** | Zhipu | Coding Agent subscription | coding tools | individual/team subscription | A model company moving down into the developer workflow |
| **Kimi Agent / Swarm / Claw** | Moonshot AI | cloud/personal multi-Agent | Web/App/Desktop/cloud sandbox | ¥49/99/199/699 + credits / Extra Usage | Agent/Swarm/concurrency/runtime go directly into membership; more concurrency does not equal lower task cost |
| **MiniMax Agent / MaxClaw** | MiniMax | general personal Agent | Web/Desktop/App/cloud | subscription + credits | Concurrent Agents and credits enter the packages; total company revenue cannot be entirely attributed to Agents |
| **JoyAgent / JoyClaw** | JD | model/agent hub + personal Agent | Web/cloud/API | personal points + API key; enterprise customization | JoyClaw Professional is listed on the official platform as a 2026-03-13 product; retail/enterprise AI enters the Agent hub |
| **Yanxi** | JD | customer-service / interaction platform | enterprise | custom sales | An earlier enterprise AI capability, one of the business/interaction foundations of JoyAgent; should not be lumped in with general Agents |
| **AgentArts / openJiuwen** | Huawei Cloud | enterprise harness + open-source runtime | Huawei Cloud / private | AgentArts enterprise + openJiuwen open-source | Long-horizon tasks, safety, industry knowledge, observability; Huawei's efficiency figures are vendor test conventions |
| **WPS multi-agent / Knowledge Agent** | Kingsoft Office | Office-native / team Agent | WPS / WPS 365 | WPS AI / enterprise plans | Bitables, knowledge bases, Office-native; official marketing efficiency figures should be treated as vendor case conventions |
| **WPS Lingxi Professional** | Kingsoft Office | personal office Agent | standalone/Web/WPS | separate charge / Lingdian and other systems | The official community already has an individual user complaint that the old membership advertising was inconsistent with later separate charges; only as a user experience sample |
| **YOYO agent / YOYO Claw** | Honor | system/PC Agent | Honor phone / PC | terminal product capability | YOYO Claw directly uses the "one-click raise shrimp" product language; scenario counts are vendor conventions |
| **Robot Phone / Agentic OS** | Honor | system-level / embodied Agent | smartphone + gimbal | 2026-08 hardware product | Extends the Agent to cross-app and physical gimbals; actual repeat success rate still needs independent verification |
| **Alipay Agent payments / AI pay-per-use** | Ant / Alipay | **Agent commerce infrastructure** | payment APIs / MCP/Skill ecosystem | transaction / usage billing | Not an Agent app but the Agent-authorized payment, 402, API/Skill/MCP billing layer; platform transaction figures are vendor statistics |
| **Dify Agent** | Dify (originated in China, operating globally) | open-source / enterprise Agent platform | Cloud/self-host/VPC/on-prem | Community free + Cloud + Enterprise | workflow-first → reusable Agent; private deployment / migration route |
| **Manus** | Originated in China, later globalized | general-purpose cloud Agent | cloud | subscription + credits + Cloud Computer | Of Chinese origin but mainly a global market; should not be equated with SaaS inside China |
| **DeepSeek V3.2 / V4** | DeepSeek | Agent model foundation | API/open weights/third-party runtime | model API / weights | A strong Agent base; do not force it into a complete first-party WorkBuddy/Cowork-type product |

---

## I. OpenClaw relation quick reference

| Relation | Representative | How to write it in the history |
|---|---|---|
| Original parent | OpenClaw | 2025-11 Clawd → 2026-01 OpenClaw → March China eruption |
| Directly hosted / productized | QClaw, DuClaw, ArkClaw, AutoClaw | May write "based on / hosting OpenClaw," but still record vendor modifications and limitations separately |
| OpenClaw-based device / enterprise derivatives | DuMate, RedClaw, Xiaodu | Not equivalent to native OpenClaw products |
| Compatible ecosystem, in-house kernel | WorkBuddy | **Must not be written as a simple wrapper** |
| Independent reimplementation / competing products in the same wave | QwenPaw, HiClaw, Wukong, Kimi/Coze, etc. | Write "driven by the lobster wave / similar products," not posing as a fork |

> 📖 For more detail see "Table: China's OpenClaw 'Lobster' Ecosystem Comparison Table."

---

## II. By market layer

### Personal / local machine

OpenClaw, QClaw, WorkBuddy, ima, Kimi, MiniMax, AutoClaw, QwenPaw, YOYO Claw.

Core variables: **whether it is resident, where the data is, whether it can be remotely commanded, cost, and permission radius.**

### Phone / GUI / OS

AutoGLM, Doubao phone assistant, RedClaw, Honor YOYO / Robot Phone, cloud phone / cloud computer.

Core variables: **real app state changes, CAPTCHA / login / payment boundaries, repeat reliability after UI changes.**

### Enterprise / AgentOps / Collaboration

Wukong, ADP, Qianfan, AgentArts, Feishu aily / Team Agent, WPS, Dify Enterprise.

Core variables: **identity, permission, private knowledge, workflow, audit, deployment, budget.**

### Cloud runtime

ArkClaw, DuClaw, Managed Agents, WUYING, Coze cloud devices, Tencent workbench/Claw.

Core variables: **runtime duration, CPU/memory, backup, resume, concurrency conflicts, human takeover.**

### Commerce / Payment

Alipay Agent payments / pay-per-use.

Core variables: **authorization, intent-drift detection, payment proof, refunds, liability tracing, and Skill/MCP billing.**

---

## III. Commercial metering has already become very fragmented

| Metering method | Examples |
|---|---|
| Membership / seat | WorkBuddy, Kimi, MiniMax, WPS, Wukong |
| credits / points / Suanli / PU | WorkBuddy, Kimi, Coze, Wukong, ADP, JoyAgent |
| token | Bailian, Qianfan, Zhipu, MiniMax, Seed |
| task / automation | WorkBuddy, Kimi, Manus |
| Agent / Swarm / concurrency | Kimi, MiniMax |
| runtime duration | Bailian, ArkClaw, ADP, Coze cloud devices |
| Search / MCP / Tool / Retrieval | Alibaba, Baidu, Tencent, Alipay |
| enterprise license | ADP, AgentArts, Dify, WPS, etc. |
| payment / transaction | Alipay Agent payments |

So the most meaningful composite metric is still:

> **Cost per successful completed task**

not any single token unit price.

---

## IV. Promotion versus actual use: the quick reference must also keep failure information

The following facts must not be covered up by feature lists:

- Reuters interviewed OpenClaw users in China and found complaints of high token cost, unsatisfactory results, and low return on investment;
- Baidu itself reminded that Agents still make mistakes when launching the "lobster family";
- ArkClaw's official documentation explicitly states cloud computer spec limits, multi-Agent resource conflicts, and human-takeover scenarios;
- The official WPS community contains individual user complaints about AI Agent promotion versus later product splitting / pricing changes;
- Phone / GUI Agents still face CAPTCHA, login, payment, UI redesigns, and error retraction.

These pieces of evidence cannot prove "some product is bad," but they can prove:

> **"Officially supported" and "the user can reliably save time" are not the same proposition.**

---

## V. Variables to continue tracking

1. Will the OpenClaw ecosystem persist long-term, or be absorbed by big vendors' native runtimes?
2. Will personal multi-product layering such as WorkBuddy / QClaw / ima merge again?
3. Can Phone / system Agents cross the thresholds of reliability and payment permissions?
4. Will Team Agents grow inside Feishu / DingTalk / WPS data, or be taken over by an independent Agent OS?
5. Will Chinese cloud runtime / token / tool / payment form a unified Agent bill?
6. Can domestic models + domestic runtime + domestic chip serving form a genuinely portable full chain?
7. Will vendors eventually be willing to publish **repeat success rate, human takeover rate, and task cost**, rather than only Skills counts and benchmarks?

---

## Sources

See "Treatise: China's Agent Ecosystem and Commercialization," "Treatise: OpenClaw and China's Agent 'Lobster Wave'," "Treatise: Personal Agent Ecosystem and Commercialization," and the corresponding `sources/` for details.

*Revised 2026-08: GPT-5.6 Sol (OpenAI).*
