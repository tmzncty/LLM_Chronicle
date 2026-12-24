# Comparison table of mainstream Agent products and commercialization

> Updated: 2026-08-28. Prices vary with region, contract, promotions, and usage; this table records public prices and metering logic and is not a procurement quotation. What matters more is how the **unit of sale** is migrating from seats to credits, actions, tasks, and runtime resources.

## The core ten commercial routes

| Product | Vendor | Primary audience | Agent form | Public price / metering (2026-08) | Commercialization signal |
|---|---|---|---|---|---|
| ChatGPT Agent / Work / Codex | OpenAI | Individuals, teams, enterprises | research + browser + files + coding + workspace agents | Plus $20/month; higher-usage Pro tiers; Business $20/user/month (annual); enterprise Work / Codex can run on credits | From chat subscription to seat + flexible usage |
| Claude Code / Cowork | Anthropic | Developers, knowledge workers, enterprises | terminal / IDE coding agent + desktop task agent | Pro $20/month; Max 5x $100; Max 20x $200; usage bundles available; API billed separately | Code/Cowork and chat merged into a unified Claude usage pool |
| GitHub Copilot Cloud Agent | GitHub / Microsoft | Software teams | repo / issue / PR cloud coding agent | Pro $10; Pro+ $39; Max $100; enterprises use AI credits pools | Traditional seats are becoming seat + pooled AI credits |
| Cursor | Anysphere / SpaceX | Developers, software teams | IDE agent + cloud agent + automations + review | Pro $20; Pro+ $60; Ultra $200; Teams $40 / Premium $120; overage priced by model usage | The most typical "editor subscription → inference budget account" |
| Devin | Cognition | Developers, enterprise engineering teams | cloud / desktop software engineer agent | Free; Pro $20; Max $200; Teams from $80; Enterprise uses ACU | Official site claims 1M+ users, 4000+ enterprise customers |
| Manus | Manus | Individuals, research, general tasks | browser / research / artifact / scheduled tasks | Free; Pro from $20 / higher credit tiers; Team from $20/seat; credits + concurrency + scheduled tasks | Directly commodifies the "task quota" |
| Agentforce | Salesforce | CRM, customer service, sales, employee workflows | customer / employee business agents | $500/100k Flex Credits; a typical action about $0.10; $2/conversation; seats/add-ons also available | The clearest "digital labor" pricing by action / conversation |
| Copilot Studio | Microsoft | Internal and external enterprise business processes | autonomous agents + M365 / Azure integrations | 25,000 Copilot Credits / $200/month, or PAYG; M365 Copilot $30/user/month | Seats handle the entry point, credits handle the volume of Agent actions |
| Gemini Enterprise Agent Platform | Google Cloud | Enterprise Agent and development platforms | runtime + gateway + memory + sessions + governance | Agent Compute about $0.085/vCPU-h; storage / memory / requests / model tokens billed separately | Agents treated as an independent cloud workload for FinOps |
| Bedrock AgentCore | AWS | Agent developers and enterprises | runtime + browser + code interpreter + gateway + identity + memory + policy | Runtime CPU $0.0895/vCPU-h; memory $0.00945/GB-h; search/gateway/memory and others priced separately | The closest thing to "the Agent operating system as a cloud SKU" |

These ten are not a "ranking of all Agent products worldwide," but ten of the most representative commercial routes: general subscription, the model vendor's workbench, the Git-native Agent, the AI IDE, the independent digital engineer, the general task Agent, the CRM digital laborer, the enterprise low-code platform, and two kinds of cloud Agent infrastructure.

---

## Second circle: mainstream products already commercialized but not needing a place in the core ten

| Product / platform | Vendor | Commercial status in 2026 | Why it is worth noting |
|---|---|---|---|
| AI Agents / Otto / AI Agent Orchestrator / AI Control Tower | ServiceNow | Formal products; offered under existing product tiers / licenses, with a partner-built Agent marketplace established | Making multi-Agent, a control tower, and a marketplace into one enterprise platform across IT, customer service, HR, and CRM workflows |
| Sana AI Agents + Agent System of Record | Workday | Formally sold; **Workday Flex Credits** used to purchase Agent / AI capability in bulk | HR / Finance SaaS explicitly treats Agents as a governable "system-of-record object" and a continuing upsell |
| Joule Agents | SAP | Premium AI; officially priced by **agent actions** | Similar to Salesforce: the price unit begins to anchor directly to "how much work the Agent did" |
| Fusion Agentic Applications / AI Agent Studio | Oracle | Formal Fusion Cloud capability; supports specialized agent teams, workflow, approval, audit | Traditional ERP embeds Agents directly into business objects and approval chains rather than as an external chatbot |
| watsonx Orchestrate | IBM | Formal enterprise Agent platform; Essentials / Standard, cloud credits, AWS and other purchase paths | The focus is not a single Agent but cross-framework import, gateway, governance, catalog, and Agent monetization |
| Comet for Enterprise | Perplexity | Enterprise AI-native browser; Enterprise Pro $40/seat/month, Enterprise Max $325/seat/month | The browser itself becomes the Agent execution surface, with enterprise-grade Agent policies / controls / monitoring |
| Genspark | Genspark | Consumer / professional subscription; Plus $24.99/month, Pro $249.99/month (annual discounts available) | Takes the "multi-model + multi-Agent + one-stop Slides/Sheets/Docs/Code aggregation subscription" route, different from single-model vendors |

What deserves most notice in the second circle is the **comprehensive Agentification of traditional enterprise software**. Beyond Salesforce, ServiceNow, Workday, SAP, Oracle, and IBM no longer treat Agents as a future concept but have formally written them into product catalogs, licenses, credits, action billing, marketplaces, or governance platforms.

On the other side, Comet and Genspark show that general Agent commercialization is not limited to just three routes — ChatGPT / Claude / Manus:

- **Comet** turns the browser into an enterprise working environment with Agent policies;
- **Genspark** packages several frontier models and Agents into an "AI Costco"-style subscription.

Sources for these products are unified in the second-circle sources (refs 34—40) of `sources/志/Agent产品与商业化/index.json`.

---

## I. Personal / general Agents: subscriptions still matter, but are no longer enough

| Product | Base subscription | How heavy usage is handled | Key commercial implication |
|---|---:|---|---|
| ChatGPT | Plus $20/month | Pro / credits / enterprise flexible usage | High-compute Agents cannot be fully covered by a unified subscription price over the long term |
| Claude | Pro $20/month | Max $100/$200 + usage bundles | The same balance can be used across Chat, Code, and Cowork |
| Manus | Free / Pro from $20 | credits, concurrent tasks, scheduled task quotas | Users directly buy "how many tasks can run" |
| Genspark | Plus $24.99/month | Pro $249.99/month, a large increase in credit allowance | After aggregating multiple models / Agents, credits become a common currency across models |
| Perplexity Enterprise / Comet | Enterprise Pro $40/seat/month | Enterprise Max $325/seat/month | Browser Agents combined with enterprise seat / policy management |

### Observation

Personal Agents still keep the monthly subscription price point familiar from SaaS, but genuinely heavy execution has shifted toward higher plans, credits, or enterprise tiers. At the same time, **aggregated Agent products** are beginning to appear: what the user buys is not a particular checkpoint but a workspace spanning models.

---

## II. Coding Agents: the most mature commercial market

| Product | Individual price | Team / enterprise | Overage cost | Characteristics |
|---|---:|---|---|---|
| Claude Code | Claude Pro from $20 | Team / Enterprise | subscription allocation or API tokens | The model vendor itself occupies the terminal / IDE |
| GitHub Copilot | $10 / $39 / $100 | Business / Enterprise | AI credits | repo, PR, review, cloud agent natively fused with GitHub |
| Cursor | $20 / $60 / $200 | $40 / $120 per user | API-priced usage | Agent usage volume directly determines the plan tier |
| Devin | $20 / $200 | Teams from $80 / Enterprise | credits / ACU | From an independent AI software engineer toward a standard enterprise seat + compute |

### Observation

Coding Agents have already validated three things:

1. Users are willing to pay monthly fees for Agents far above those for traditional IDEs;
2. Heavy-user costs differ enormously, and fixed request-based billing is hard to sustain;
3. Git / test / CI make ROI and the cost of failure easier to measure.

The typical consumption given in Cursor's official documentation states this plainly: daily Agent users commonly use about $60—100/month in total, and multi-Agent / automation power users often exceed $200/month.

---

## III. Enterprise business Agents: from "buying seats" to "buying actions"

| Product | Base pricing | Unit of value | Typical scenario |
|---|---|---|---|
| Salesforce Agentforce | Flex Credits / conversations / add-on seats | action, conversation | CRM updates, customer-service resolution, sales actions |
| Microsoft Copilot Studio | Copilot Credits / PAYG | answer, agent action, grounding, voice | M365 internal processes and external customer channels |
| Workday Sana Agents | Flex Credits | agent / platform innovation usage | HR, finance, talent workflows |
| SAP Joule Agents | Premium AI commercial model | **agent action** | HR, finance, service / ERP workflows |
| ServiceNow AI Agents | product tier / license | workflow / AI specialist / agentic outcome | ITSM, customer service, HR, CRM |
| Oracle Fusion Agentic Applications | Fusion Cloud commercial stack | workflow / application entitlement | ERP / HCM / SCM business objects, approvals, audit |
| IBM watsonx Orchestrate | Essentials / Standard / cloud credits | capacity / orchestration usage | cross-system agent orchestration, catalog, governance |

### Observation

Enterprise Agent vendors are trying three anchors:

- **Seats / product tiers**: continuing SaaS;
- **credits / capacity**: covering inference and execution costs that vary enormously;
- **action / conversation / outcome**: getting as close as possible to business value.

SAP explicitly writes that "agents are Premium AI capabilities, charged based on agent actions," and Salesforce likewise bills by action / conversation. Traditional enterprise software is pushing "digital labor" from a marketing phrase to a billing meter.

---

## IV. Agent infrastructure: cloud vendors have begun selling "every part of running an Agent"

### AWS AgentCore

| Resource | Current public price example |
|---|---:|
| Runtime / Browser / Code Interpreter CPU | $0.0895 / vCPU-hour |
| Runtime memory | $0.00945 / GB-hour |
| Web Search | $7 / 1000 queries |
| Gateway API invocation | $0.005 / 1000 |
| Gateway search API | $0.025 / 1000 |
| Identity token / API key request | $0.010 / 1000 |
| Short-term memory new event | $0.25 / 1000 |
| Long-term memory retrieval | $0.50 / 1000 |

### Google Gemini Enterprise Agent Platform

| Resource | Current pricing direction |
|---|---|
| Agent Compute | about $0.085 / vCPU-hour (free tier available) |
| Agent Storage | GiB-month |
| Gateway | request / compute |
| Memory Bank | storage + read/write + model token |
| Sessions | storage + operations |
| Skill Registry | storage + operations + vulnerability analysis tokens |
| Semantic Governance | policy evaluation / model tokens |

### Observation

Agent cloud pricing already looks very much like ordinary cloud infrastructure, but adds model inference, memory generation, tool calls, and policy evaluation. This indicates that the Agent is becoming an independent workload, not "a parameter of a chat API."

---

## V. Commercial maturity cannot be judged by user counts alone

| Metric | Why it matters |
|---|---|
| Paid seats | Shows the organization is willing to keep buying the entry point |
| Agent usage / credits | Shows users are actually having the Agent execute work, rather than only activating licenses |
| Task success rate | Determines whether the Agent can reduce rework |
| Human intervention rate | Directly affects real labor savings |
| Cost per successful task | The single most critical composite cost in the Agent era |
| Enterprise retention | Distinguishes whether the Agent is experimental budget or a stable production tool |
| Security / incident rate | Determines insurance, compliance, and procurement costs |
| Gross margin after inference/tools | Determines whether the product's business model is truly sustainable |

Looking only at "how many enterprise customers" or "how many seats" will overestimate Agent maturity. Many companies have already purchased AI products, but the share of genuinely autonomous action may be far lower than that of chat, summarization, and search.

---

## VI. Several commercialization signals visible in 2026

- **Cursor**: Reuters reported in 2026-06 that its annualized B2B revenue was about **$2.6 billion**, showing that coding Agents can already form a billion-dollar-scale enterprise market.
- **Devin**: the official site claims **1M+ users and 4000+ enterprise customers**.
- **Microsoft 365 Copilot**: Reuters reported in 2026-07 that paid seats exceeded **30 million**; these do not mean all are using Agents, but they constitute a huge distribution entry point for enterprise Agents.
- **Workday**: in 2026 Q2 more than half of new customers bought at least one AI offering, showing that traditional SaaS is turning Agent / AI into an upsell.
- **ServiceNow**: in 2026 it continued to expand the Agent marketplace / partner program and placed Otto, AI Agent Orchestrator, AI Control Tower, and Autonomous Workforce within one platform strategy.
- **Banking**: Reuters reported in 2026-07 that more than half of surveyed banks were testing agentic AI, and some institutions were already managing Agents as "digital employees" with accounts, managers, and duties.
- **Insurance**: in 2026-08 cyber insurers began revising policy wording to address liability for cyber damage caused autonomously by Agents under lawful authorization.

Together these signals show that Agents have entered procurement, budgets, partner marketplaces, organizational design, and insurance — not just technology demos.

---

## VII. Commercial propositions still not proven

The following statements cannot, as of 2026, be taken as established fact:

- "Agents will replace the vast majority of white-collar jobs at scale";
- "Buying an Agent seat necessarily raises productivity";
- "Multi-Agent is necessarily more cost-effective than single-Agent";
- "Improving success rate by a few benchmark points will cover inference cost";
- "Enterprises are willing to fully unstaff high-risk actions."

The turbulence around Meta Project OT reminds the industry: writing Agents directly into organizational layoff plans is far harder than writing them into software workflows.

Commercial history must therefore record **revenue growth** and **deployment failure** at the same time.

---

## Sources

See the footnotes of "Treatise: Agent Products and Commercialization" and `sources/志/Agent产品与商业化/index.json` for details. The "second circle" sources of this table correspond to source bank refs 34—40.

*Supplemented 2026-08: GPT-5.6 Sol (OpenAI).*
