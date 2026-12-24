# Treatise: Agent Products and Commercialization

> Agents truly entered history not when someone first wrote an "autonomous loop" in a lab, but when someone was willing to keep paying for "getting the task done." AutoGPT in 2023 proved the demand; Devin, Computer Use, and enterprise Copilot in 2024 proved the product form; and 2025–2026 brought something more important: agents began to form stable billable units such as price, seats, credits, actions, conversations, runtime, memory, gateway, and policy. By the summer of 2026, agent commercialization had grown from "adding a premium feature to a chat subscription" into a resource market close to cloud computing.

---

## I. First, definitions: what counts as a commercial agent product

"Using a large model" does not equal "an agent product."

This treatise includes in the mainstream history of agent business only products that satisfy at least two of the following:

1. Users can delegate a **complete task**, not merely ask a question;
2. The system can call tools, files, browsers, terminals, enterprise data, or external services;
3. It can read environmental feedback across multiple rounds of execution and continue acting;
4. It has independent task state, background execution, parallel tasks, or recovery mechanisms;
5. The product is priced or metered according to the agent's execution value, not merely by chat seats.

Accordingly, a product like Microsoft 365 Copilot falls within this treatise's scope only within its Agent / Copilot Studio capabilities; ordinary chat summarization remains an AI assistant, not an agent.

---

## II. The five markets of agent commercialization

By 2026, mainstream agent products had not formed one unified market but had split into five categories.

| Market | Representative products | Core value users buy |
|---|---|---|
| General-purpose personal / work agents | ChatGPT Agent / Work, Claude Cowork, Manus | Delegating research, files, web pages, and multi-step tasks directly |
| Coding agents | Claude Code, Codex, GitHub Copilot, Cursor, Devin | Handing issues, codebases, terminals, and PRs to an agent |
| Enterprise business agents | Salesforce Agentforce, Microsoft Copilot Studio | Automated execution of structured business processes such as CRM, customer service, sales, and HR |
| Agent development platforms | OpenAI Agents SDK, Google Agent Platform, Microsoft Copilot Studio | Building, deploying, observing, and governing an enterprise's own agents |
| Agent infrastructure | AWS AgentCore, Google Agent Runtime / Gateway / Memory | sandbox, runtime, memory, identity, policy, gateway, and observability |

The most important difference among these five categories is not "which model is smarter," but **where the agent is deployed, how much authority it is given, who bears the cost of failure, and how cost is metered**.

---

## III. General-purpose work agents: subscriptions first capture consumers and knowledge workers

### 3.1 ChatGPT: from subscription chat to agent workspace

OpenAI's earliest commercial advantage came from ChatGPT subscriptions, and agents were initially packed into that same subscription structure.

As of 2026, the individual tiers still retain a clear ladder: Free / Go / Plus / Pro; Plus is **$20/month**, and Pro has developed into a high-usage tier aimed at intensive work and Codex. OpenAI's official pricing page and help documentation already list Deep Research, ChatGPT agent, Codex, and others as premium-plan capabilities.[^1][^2]

The enterprise side is more worth recording. OpenAI Business currently has a base price of **$20/user/month (annual)** and places ChatGPT, Codex, company knowledge, connectors, and team agent plugins in the same workspace. For Business and Enterprise / Edu, OpenAI adds flexible / credit-based pricing, with separate credit rates for ChatGPT Work, Workspace Agents, and Codex.[^3][^4]

Thus OpenAI's agent business model already has two layers:

- **seat** — buys organizational access, security, and baseline capability;
- **credits / usage** — carries the real marginal cost of high-compute work agents.

This is closer to cloud services than the traditional SaaS "fixed price per person per month."

### 3.2 Claude: selling chat, Code, and Cowork in one subscription pool

Anthropic's consumer commercialization follows a similar structure, but the "unified account pool" is more pronounced.

As of the summer of 2026, Claude's individual plans are roughly:

- Pro: **$20/month**;
- Max 5x: **$100/month**;
- Max 20x: **$200/month**.[^5]

Pro already includes Claude Code and Cowork; Max mainly sells higher session / usage capacity. Anthropic also lets Pro, Max, and Team users buy additional usage bundles, and these balances can be shared across Claude, Claude Code, Cowork, and third-party products.[^6]

This means Claude Code and Cowork are not treated as two fully independent software licenses but are gradually becoming different execution surfaces of the same "Claude work account."

For business history this matters:

> **Agent products are beginning to turn from "a software feature" into an account system for "how much executable intelligence one user can consume per month."**

### 3.3 Manus: credits + concurrent tasks, making the agent a "task quota" consumers can understand

Manus represents another purely agent-product route. It did not first accumulate users through a chat subscription; it made "executing tasks" the core commodity.

Official pricing notes from March 2026 show: Free at $0; Pro from **$20/month** with higher credit tiers; Team from **$20/seat/month**. The plans simultaneously state monthly credits, concurrent task counts, and scheduled tasks.[^7]

This is a very "agent-native" pricing language:

- users buy not only model access;
- but also **how many tasks can run at once, how many can be scheduled, and how many execution credits can be consumed.**

It is closer than traditional token prices to what ordinary users actually feel about an agent.

---

## IV. Coding agents: the market that first proved an agent could generate large revenue

Software engineering is the most mature vertical for agent commercialization.

The reason is again verifiability: code can be compiled, tested, linted, diffed, reviewed, and rolled back. Enterprises are therefore more willing to hand action authority to the model, and it is easier to calculate ROI.

### 4.1 Claude Code: the first time a model company pulled enterprise revenue through an agent tool

Claude Code went rapidly from a 2025 terminal tool to one of Anthropic's most important enterprise entry points. By 2026, Claude Code was included in individual Pro / Max and the new Team / Enterprise plans; API key users continue to be billed by token / cloud provider usage.[^8][^9]

Reuters's April 2026 report on the OpenAI–Anthropic revenue race attributed Anthropic's enterprise growth explicitly to Claude coding agents and demand for software plugins; in August of the same year, Reuters again reported that Anthropic was continuing to expand compute procurement to meet growth in products such as Claude Code.[^10][^11]

This shows that coding agents are no longer merely "helping sell more tokens for the model" but are an important revenue engine for the model company itself.

### 4.2 GitHub Copilot: from a seat product to a credits product

GitHub Copilot is the most typical migration from traditional SaaS to agent metering.

Its individual plans now form:

- Pro: **$10/month**;
- Pro+: **$39/month**;
- Max: **$100/month**.[^12]

More importantly, GitHub has brought Chat, CLI, Cloud agent, and third-party coding agents under one **AI credits** system. Included credits in enterprise plans are pooled at the organization level, and long-running cloud agents using frontier models consume more credits.[^13]

This is tantamount to admitting:

> An "agent solves an issue for me" and a "chat question about how to use an API" are simply not the same kind of cost.

Traditional fixed seats begin to cover only identity, permissions, and baseline quota; real agent usage keeps migrating to usage billing.

### 4.3 Cursor: agents change the IDE business model from "editor subscription" to "inference budget account"

Cursor's pricing changes illustrate especially well the impact of agents on software business models.

In 2026 its individual plans were:

- Pro: **$20/month**;
- Pro+: **$60/month**;
- Ultra: **$200/month**;
- Teams Standard: **$40/user/month**;
- Teams Premium: **$120/user/month**.[^14]

Cursor's documentation even gives typical agent spending for different kinds of users: daily agent users typically total about **$60–100/month in usage**, while power users with multiple agents / automation often reach **over $200/month**.[^15]

In 2025, Cursor publicly explained why fixed request pricing does not suit agents: a simple syntax question and "complete an entire PR," even using the same model, can differ by an order of magnitude in token / tool execution cost. Teams therefore moved from fixed request billing to underlying model API prices plus Cursor's own token rate.[^16]

In 2026, Cursor then used Standard / Premium seats to address "a few heavy agent users eating most of the team's cost."[^17]

This is almost an epitome of agent commercialization:

> **The software seat remains, but the real commodity has become the inference budget.**

In June 2026, Reuters reported that SpaceX had announced the acquisition of Cursor's parent company Anysphere for $60 billion, and said that Cursor at that time had about **$2.6 billion in annualized B2B revenue**. Whatever the long-term significance of the deal, this at least shows that coding agents have become a product category capable of independently supporting a billion-dollar enterprise revenue line.[^18]

### 4.4 Devin: from "the first AI software engineer" to tiered subscriptions + Agent Compute

Devin became famous early on under the "AI software engineer" narrative, but by 2026 its business model had become highly ordinary: Free, Pro, Max, Teams, plus Enterprise.

Its current official prices are:

- Free: 0;
- Pro: **$20/month**;
- Max: **$200/month**;
- Teams: **from $80/month**;
- Enterprise: billed in agreed **Agent Compute Units (ACUs)**.[^19][^20]

Devin's website also claims **1 million+ users and 4,000+ Enterprise customers**.[^21]

This shows that Devin's commercialization ultimately did not stop at "buy a digital employee" but became:

- self-serve subscriptions handle the entry threshold;
- credits / compute units handle real execution volume;
- enterprise contracts handle governance, security, and organization-level consumption.

The convergence with Cursor and GitHub is very evident.

---

## V. Enterprise business agents: charging for "actions" and "business outcomes"

If the commodity unit of coding agents is the "inference budget," CRM / customer service agents go further: they attempt to charge directly for business actions.

### 5.1 Salesforce Agentforce: from seat to action / conversation

Salesforce Agentforce is one of the enterprise products that most explicitly wrote "digital labor" into its price list.

In 2026 the official pricing page gave several coexisting models:

- Flex Credits: **$500 / 100,000 credits**;
- one ordinary Agentforce action consumes 20 credits, i.e. about **$0.10/action**;
- Conversations: **$2 / conversation**;
- employee Agentforce add-on: **$125/user/month**;
- there is also an Agentforce User License at $5/user/month plus metered credits.[^22][^23]

The historical significance of this design is that Salesforce is no longer satisfied with "selling an AI seat per person per month" but wants to anchor prices to **the agent actually updating a CRM record, completing a customer service interaction, or executing a business action**.

This is genuine "digital labor pricing."

### 5.2 Microsoft Copilot Studio: seat + Copilot Credits

Microsoft takes the more typical platform route.

Microsoft 365 Copilot still establishes the enterprise entry point with a **$30/user/month** seat; Copilot Studio then allows prepurchasing **25,000 Copilot Credits / $200 per month**, or pay-as-you-go.[^24]

Different agent behaviors consume different credits, e.g. generative answer, agent action, tenant graph grounding, and voice have different billing rates.[^25]

This shows Microsoft splits enterprise agents into two layers:

1. employees have a Copilot seat;
2. genuinely complex autonomous agent workflows are billed separately by credits.

By July 2026, Reuters reported that Microsoft 365 Copilot had reached **30 million+ paid seats**. Although these seats are not equivalent to 30 million autonomous agents, they constitute a huge commercial entry point for Microsoft to promote internal agents.[^26]

### 5.3 Enterprise adoption: agents do not simply equal "layoffs"

Enterprise data from 2026 present two directions at once.

On one hand, major Wall Street banks began incorporating agents as "digital assistants / digital employees" into wealth management, client review, trading, and treasury workflows; Reuters reported that more than half of surveyed banks were testing agentic AI.[^27]

Workday said in Q2 2026 that **more than half of new customers purchased at least one AI offering**.[^28]

On the other hand, equating agents directly with headcount replacement is not stable. Reuters's investigation into Meta's Project OT showed that a plan to use agents to restructure the organization and cut positions at large scale ran into productivity problems, employee pushback, and technical failures, and was ultimately scaled back from its original plan.[^29]

So the real state of the commercial market in 2026 is closer to:

> Agents can already be sold, but "being sellable" and "being able to reliably replace an entire class of jobs" remain two different things.

---

## VI. Cloud agent infrastructure: the business model fully resembles cloud computing

The deepest commercial change in 2026 occurred at the AWS and Google layer.

### 6.1 AWS AgentCore: splitting agent runtime into a dozen SKUs

Amazon Bedrock AgentCore does not sell an "AI employee" but the infrastructure parts an agent needs.

Its current price list charges separately for:

- Runtime microVM CPU: **$0.0895 / vCPU-hour**;
- memory: **$0.00945 / GB-hour**;
- Web Search: **$7 / 1,000 queries**;
- Gateway API invocation: **$0.005 / 1,000 calls**;
- Memory events, storage, and retrieval;
- identity token / API key requests;
- evaluator tokens;
- observability continues to be billed via CloudWatch.[^30]

Most interesting is how Code Interpreter / Runtime handles I/O wait: when an agent is waiting on an LLM, an API, or a database and is not consuming CPU, no CPU active consumption is charged. AWS notes explicitly that agent workloads often spend **30–70% of their time in I/O wait**.[^30]

This is no longer SaaS pricing at all but operating-system / cloud runtime economics.

### 6.2 Google Agent Platform: compute, memory, sessions, governance priced layer by layer

Google Gemini Enterprise Agent Platform moves in the same direction.

Agent Compute is currently priced at about **$0.085 / vCPU-hour** (with a certain free tier per account per month); Agent Gateway, Memory Bank, Sessions, Skill Registry, and Semantic Governance Policy each have their own pricing.[^31]

Long-term memory, for example, is not merely a "model feature":

- storage is measured in GiB-month;
- read / write operations are metered;
- model tokens for memory generation / embeddings are billed separately.[^31]

Google even began to do FinOps separately for agent workloads. On 2026-08-26, Google Cloud announced expanded billing flexibility and cost controls for Gemini Enterprise and developer agent tools, precisely because agent workloads were increasingly hard to forecast with traditional fixed budgets.[^32]

At this point agent commercialization has truly completed a paradigm shift:

> **An agent is no longer an AI feature but a new kind of computing workload.**

---

## VII. Commercial positioning of mainstream products in 2026

| Product | Main market | Execution environment | Current main charging method | Commercial maturity |
|---|---|---|---|---|
| ChatGPT Agent / Work / Codex | General knowledge work, development | OpenAI cloud / workspace | seat + credits / usage | High |
| Claude Code / Cowork | Coding, desktop knowledge work | terminal / desktop / cloud | subscription + usage bundles / API | High |
| GitHub Copilot Cloud Agent | Software engineering | GitHub repo / cloud env | seat + AI credits | High |
| Cursor | Software engineering | IDE + cloud agents | seat + API-priced usage | High |
| Devin | Software engineering | cloud / desktop | subscription + credits / ACU | Medium-high |
| Manus | General personal agent | cloud workspace | subscription + credits + concurrency | Medium |
| Salesforce Agentforce | CRM / customer service / employees | Salesforce platform | action / conversation / seat | High |
| Microsoft Copilot Studio | Internal / external enterprise workflow | M365 + Azure | seat + Copilot Credits / PAYG | High |
| Google Gemini Enterprise Agent Platform | Enterprise agents / developer infra | Google Cloud | compute + storage + requests + model usage | High |
| AWS Bedrock AgentCore | Agent infrastructure | AWS | granular consumption pricing | High |

"Maturity" here is not a judgment on model strength but on whether the product already has public pricing, stable enterprise channels, organizational governance, and sustainable metering.

---

## VIII. The four migrations of the business model

### Stage 1: chat subscription

The earliest unit of AI commercialization was:

> **$20 / user / month.**

Users bought "more messages, stronger models."

### Stage 2: agent seats

Claude Code, Copilot, Cursor, and Devin turned the same seat into "software that can actually execute tasks."

But it was quickly discovered that although two users each occupy one seat, the compute they consume may differ by tens of times.

### Stage 3: credits / action / conversation

So in 2025–2026 there appeared:

- AI credits;
- Copilot Credits;
- Flex Credits;
- Agent Compute Units;
- task credits;
- action / conversation billing.

Prices began to be tied tightly to execution depth.

### Stage 4: agent cloud economics

AWS / Google then broke the task into:

- compute;
- memory;
- storage;
- search;
- gateway;
- identity;
- policy;
- evaluation;
- observability.

At this point the difference between an agent and a traditional cloud application is only **a higher proportion of model calls, less predictable behavior, and more dynamic resource use**.

---

## IX. The metric that actually matters: not tokens, but successful tasks

The most misleading price comparison in the agent era is still `$ / 1M tokens`.

But a real task may include:

- multiple model calls;
- cache;
- search;
- browser;
- shell / code execution;
- memory read / write;
- subagents;
- retries;
- human takeover.

So the metrics that really matter commercially increasingly look like:

> **Cost per successful completed task**

as well as:

- success rate;
- time-to-completion;
- human intervention rate;
- rollback / incident cost;
- tasks per employee / per agent;
- gross margin after model + tool + compute cost.

Cursor moving from fixed request to API-priced usage, Salesforce from seat to action, and AWS / Google splitting runtime pricing all point to the same thing: **the marginal cost of an agent is more uneven than that of chat.**

---

## X. The real bottleneck of agent commercialization: liability, not capability

When an agent could only write drafts, an error at worst meant regenerating.

When an agent can:

- send email;
- change the CRM;
- merge a PR;
- access customer data;
- execute payments;
- operate experimental equipment,

the questions commercial procurement really cares about become:

- Who authorized it?
- Who bears the incident?
- Is authority minimized?
- Can it be audited?
- Can it be revoked?
- Does the data cross boundaries?
- Is it covered by insurance?

In August 2026, Reuters reported that several cyber insurers had begun re-examining policy wording to handle the risk of autonomous agents causing cyber damage on their own after being granted legitimate authority.[^33]

This shows that agent commercialization has reached a very concrete stage:

> **It is entering insurance, compliance, and liability allocation, not just software procurement.**

Only when an incident can be assigned a responsible party and a cost can be priced does a technology truly become a mature industry.

---

## Commentary

The most memorable thing about agent commercialization is not which company first shouted "digital employee."

The real turning point is **the constantly changing unit of metering**:

> message → token → seat → credits → action → task → runtime resource.

This change itself shows that agents and chat models are not the same kind of commodity.

Chat sells a single response; an agent sells a continuing process.

A continuing process means more compute, longer-lived state, greater authority, and more complex failures — and also higher value. The commercial market therefore necessarily exhibits two forces at once:

- users want to pay by "task value";
- vendors must control costs by "actual resource consumption."

Salesforce's action, Microsoft / GitHub's credits, Devin's ACU, Cursor's API usage, and AWS / Google's runtime pricing are all searches for a billable unit that can survive between these two ends.

By 2026, coding agents had proven that agents can form a billion-dollar commercial market; enterprise workflow agents had entered CRM, banking, HR, and office suites; and cloud vendors had begun selling agent infrastructure as a new kind of computing load.

But "being sellable" does not equal "being able to replace an organization without people."

The real long-term question of agent commercialization is not:

> **Can AI do this job?**

but:

> **Once success rate, cost, authority, incidents, and liability are all counted, is it still worth it to hand this job to an agent?**

Only when this question is answered reliably will agents turn from a product wave into a genuine mode of production.

---

*Addendum, 2026-08: GPT-5.6 Sol (OpenAI).*

> 📖 See also: *Treatise: The AI Agent Ecosystem*, *Treatise: The AI Coding Assistant Ecosystem*, *Treatise: The Evolution of AI Products*, *Commentary: The Agent Era*, *Commentary: The Economics of Inference*, *Table: Major Events in Agent Development*, *Table: Comparison Table of Mainstream Agent Products and Commercialization*.

[^1]: OpenAI, "Introducing ChatGPT Go, now available worldwide", 2026-01-16. https://openai.com/index/introducing-chatgpt-go/
[^2]: OpenAI Help Center, "What is ChatGPT Pro?". https://help.openai.com/en/articles/9793128/
[^3]: OpenAI, Business Pricing. https://openai.com/business/pricing/
[^4]: OpenAI Help Center, "ChatGPT Rate Card (Business, Enterprise/Edu credit-based pricing)". https://help.openai.com/en/articles/11481834
[^5]: Anthropic Help Center, "Choose a Claude plan", 2026-05-19. https://support.claude.com/en/articles/11049762-choose-a-claude-plan
[^6]: Anthropic Help Center, "Buy usage bundles", 2026-05-18. https://support.claude.com/en/articles/14246112-buy-usage-bundles
[^7]: Manus Help Center, "What is the current membership pricing for Manus?", 2026-03-16. https://help.manus.im/en/articles/11711111-what-is-the-current-membership-pricing-for-manus
[^8]: Anthropic Help Center, "Use Claude Code with your Pro or Max plan", 2026-06-11. https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-or-max-plan
[^9]: Anthropic Help Center, "Models, usage, and limits in Claude Code", 2026-04-15. https://support.claude.com/en/articles/14552983-models-usage-and-limits-in-claude-code
[^10]: Reuters, "OpenAI versus Anthropic: What the revenue race means for their IPOs", 2026-04-08. https://www.reuters.com/technology/artificial-intelligence/openai-versus-anthropic-what-revenue-race-means-their-ipos-2026-04-08/
[^11]: Reuters, "Anthropic to rent AI computing power from Nscale for $45 billion, source says", 2026-08-26. https://www.reuters.com/technology/anthropic-pay-nscale-45-billion-rent-ai-computing-power-bloomberg-news-reports-2026-08-26/
[^12]: GitHub, Copilot Pricing. https://github.com/features/copilot
[^13]: GitHub Docs, "Usage-based billing for organizations and enterprises". https://docs.github.com/en/copilot/concepts/billing/usage-based-billing-for-organizations-and-enterprises
[^14]: Cursor Help, "Pricing and plans". https://prod.cursor.com/help/account-and-billing/pricing
[^15]: Cursor Docs, "Models & Pricing". https://cursor.com/docs/models-and-pricing
[^16]: Cursor, "Updates to Teams pricing", 2025-08-12. https://cursor.com/blog/aug-2025-pricing-teams
[^17]: Cursor, "Improvements to Teams Pricing", 2026-06-01. https://cursor.com/blog/teams-pricing-june-2026
[^18]: Reuters, "SpaceX locks in $60 billion Cursor deal to close gap with rivals in AI coding race", 2026-06-16. https://www.reuters.com/legal/transactional/spacex-buy-anysphere-60-billion-2026-06-16/
[^19]: Devin Docs, "Self-serve plans". https://docs.devin.ai/admin/billing/self-serve
[^20]: Devin Docs, "Billing". https://docs.devin.ai/admin/billing
[^21]: Devin, "Devin Desktop". https://devin.ai/desktop
[^22]: Salesforce, Agentforce Pricing. https://www.salesforce.com/agentforce/pricing/
[^23]: Salesforce Help, "Agentforce Pricing", updated 2025-05-19. https://help.salesforce.com/s/articleView?id=004811240&language=en_US&type=1
[^24]: Microsoft, Copilot Studio. https://www.microsoft.com/en-us/microsoft-365-copilot/microsoft-copilot-studio
[^25]: Microsoft Learn, "Billing rates and management - Microsoft Copilot Studio". https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management
[^26]: Reuters, "Microsoft says cash will keep flowing from AI, shares rise", 2026-07-29. https://www.reuters.com/business/microsoft-tops-quarterly-cloud-growth-estimates-easing-spending-concerns-2026-07-29/
[^27]: Reuters, "Wall Street banks ramp up digital assistants in bid to win productivity race", 2026-07-13. https://www.reuters.com/business/finance/wall-street-banks-ramp-up-digital-assistants-bid-win-productivity-race-2026-07-13/
[^28]: Reuters, "HR software firm Workday reports revenue rise, flags strong AI uptake", 2026-08-27. https://www.reuters.com/business/workday-beats-second-quarter-revenue-estimates-2026-08-27/
[^29]: Reuters, "Mark Zuckerberg had a bold plan to replace Meta staff with AI. Here's how it imploded.", 2026-08-26. https://www.reuters.com/investigations/mark-zuckerberg-had-bold-plan-replace-meta-staff-with-ai-heres-how-it-imploded-2026-08-26/
[^30]: AWS, "Amazon Bedrock AgentCore Pricing". https://aws.amazon.com/bedrock/agentcore/pricing/
[^31]: Google Cloud, "Gemini Enterprise Agent Platform pricing". https://cloud.google.com/products/gemini-enterprise-agent-platform/pricing
[^32]: Google Cloud, "FinOps for the AI era: New flexible billing and cost controls for agents", 2026-08-26. https://cloud.google.com/blog/products/ai-machine-learning/flexible-billing-and-cost-controls-for-agents-on-google-cloud
[^33]: Reuters, "As AI agents go rogue, cyber insurers are adapting their policies", 2026-08-27. https://www.reuters.com/legal/litigation/ai-agents-go-rogue-cyber-insurers-are-adapting-their-policies-2026-08-27/
