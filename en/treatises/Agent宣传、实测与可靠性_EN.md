# Treatise: Agent Marketing Claims, Field Testing, and Reliability

> The agent era is exceptionally good at manufacturing a new kind of historical illusion: **"it worked once" in a vendor demo is quickly rewritten by press releases, short videos, and second-hand reports into "this agent can reliably complete this kind of work."**
>
> But an agent differs from an ordinary generative model. It does not output a single sentence; it executes tens, hundreds, or even thousands of consecutive steps inside an environment. One success cannot prove long-term reliability; a benchmark score cannot automatically prove that real users can use it unsupervised. This treatise records the history of agents moving from "capability demos" to "reliability engineering," and establishes for this book a way of writing that does not take commercial marketing directly as a fact about capability.

---

## I. First, distinguish five statements

Regarding an agent, the following five statements look similar, but their evidential strength is completely different:

1. **The vendor claims to support X.**
2. **The product interface really contains an X feature.**
3. **Someone has completed X once.**
4. **In repeated tests, X has a high success rate.**
5. **In production, X has had an acceptable cost, incident rate, and human takeover rate over the long run.**

Only the fifth level approaches "mature production capability."

Therefore this book adopts the following fixed usage from now on:

| Evidence layer | Recommended wording | Should not be written directly as |
|---|---|---|
| Launch event / product page | "The vendor claims to support..." | "This agent can reliably..." |
| API / GA product callable | "This capability has entered a public product" | "Real tasks are already reliable" |
| Single demo / user case | "At least one successful case exists" | "Generally reproducible" |
| Repeated independent tests | "The repeat success rate under a certain environment is..." | "All users can achieve it" |
| Long-term production data | "Production adoption has formed within the disclosed scope" | "A certain class of jobs has already been replaced" |

The most important word here is not "whether it can," but:

> **How likely it is to succeed, how many attempts are needed, how many times a human must rescue it, what consequences a failure leaves behind, and how much a successful task finally costs.**

---

## II. Why agents are more easily misled by a single demo than chat models

The state space of a single chat-model answer is relatively limited.

An agent, by contrast, goes through in sequence:

> Understand the goal → make a plan → choose tools → log in → search → open pages → parse the interface → type → wait → judge the result → retry → revise the plan → write files → submit / send / place an order.

If each step has a 99% success rate, the theoretical probability of 100 consecutive successful steps is only about 36.6%.

In real systems the steps are not independent and identically distributed either:

- websites change;
- apps pop up dialogs;
- login sessions expire;
- APIs rate-limit;
- model outputs are stochastic;
- tool schemas drift;
- networks time out;
- the user's instructions themselves may be ambiguous.

So the core engineering problem of agents is inherently:

> **Long-chain reliability.**

This is also why "it can run for two hours" does not equal "it can work reliably for two hours."

---

## III. pass@k and pass^k: one success and consecutive success are not the same thing

Traditional code-model evaluation prefers `pass@k`: give the model multiple attempts, and if any one passes, the capability exists.

This is very valuable for studying "whether the model can possibly find the right answer."

But production agents need another direction:

> **Over consecutive executions, does the same task succeed every time?**

In 2026, ReliabilityBench explicitly used `pass^k` to discuss consistency across repeated executions, and added failures such as semantically equivalent perturbations, API timeouts, rate limits, partial responses, and schema drift to agent evaluation. The paper observed in its tests that adding only a certain degree of task perturbation could bring the success rate down from 96.9% to 88.1%; rate limiting was one of the most damaging failures.[^1]

In the same year, "On the Reliability of Computer Use Agents" studied the same computer-use agent **running repeatedly on the same task** directly, concluding that even with the task and model unchanged, one success cannot guarantee the next. The authors decompose unreliability into execution randomness, task ambiguity, and variation in agent behavior.[^2]

In August, "Beyond Pass@k" further pointed out that the implementation of `pass@k` in some coding-agent benchmarks may even mistake the number of unit tests in a single submission for the number of independent rollouts, causing enormous score inflation; the authors propose computing reliability@k over independent rollouts and also considering security defects.[^3]

So from now on, when this book sees a "90% success rate," it must keep asking:

- Is it 100 different tasks run once each?
- Or the same task run 10 times?
- Are retries allowed?
- Is human intervention allowed?
- Is it best-of-N or first try?
- What are the harness, model, tool permissions, and environment versions?

Without these conditions, "90%" carries very little information.

---

## IV. Computer Use: the most intuitive case of "can do it, but unstable"

Computer Use is especially well suited to observing the gap between agent marketing and reality.

The reason is simple:

API tool calls usually have a schema; GUIs do not.

What the agent faces is:

- pixels;
- windows;
- buttons;
- animations;
- latency;
- tooltips;
- modals;
- CAPTCHAs;
- focus states;
- version differences.

This makes even the same action — "click submit" — liable to fail because the page is scrolled to a different position.

Benchmarks such as OSWorld matter, but the eventual maturity of Computer Use cannot be judged by leaderboards alone.

One must also look at:

> **Repeat reliability, environment recovery, consequences of mistaken actions, and human takeover.**

If an agent succeeds the first time and fails the second, the research interest still exists; but if it is responsible for sending email, placing orders, or changing production configuration, that variance turns directly into an incident rate.

---

## V. OpenClaw: China's first large-scale encounter with "the reality of high-privilege agents"

The 2026 "raise lobsters" wave in China brought this question from research papers into the lives of ordinary users.

OpenClaw's appeal came from an extremely direct combination:

> **Persistent local / cloud host + shell / files / browser / Skills + remote commands via IM + choosing your own model.**

It let agents be deployed in large numbers by non-specialist users like ordinary software for the first time.

But that also means security, cost, and reliability problems were amplified at the same time.

### 5.1 The wave is not only success stories

When Reuters interviewed OpenClaw users in China in March 2026, it recorded both sides at once: on one side, the enthusiasm of students, retirees, and developers "raising lobsters"; on the other, users already complaining about high token costs, inefficient results, unsatisfactory returns on investment, and some tasks taking a very long time.[^4]

Such material is especially important because it breaks the illusion most easily formed in launch-event narratives:

> "Can execute automatically" does not equal "automatic execution saves more time and money than doing it myself."

The true product value should be calculated as:

> **Agent execution time + token / runtime cost + human waiting + redoing after failure + time spent checking results.**

### 5.2 Security warnings came even before the Chinese explosion

On 2026-02-05, China's industry and information technology system had already publicly warned about security risks in OpenClaw deployments, including insufficient public-network exposure controls, weak authentication, and data leakage and attack surface caused by misconfiguration. When Reuters reported it, it noted that OpenClaw had already spread rapidly in China and that several cloud vendors had begun offering managed hosting.[^5]

This means the history of the "lobster wave" cannot be written as:

> went viral → only later were the risks discovered.

More accurately:

> **Going viral, exposure of risks, regulatory reminders, and vendor commercialization happened almost simultaneously.**

---

## VI. Chinese platform vendors' own documentation also keeps proving that "support" does not mean "no limits"

### 6.1 ArkClaw: Multi-Agent and cloud computers compete for resources

Volcano Engine's official ArkClaw documentation explicitly lists cloud-computer limits:[^6]

- low-specification instances later no longer support creating new cloud computers;
- even where low-spec instances can be used, operating smoothness may be limited;
- sub-agents must have the corresponding Skill before invoking computer-use;
- **to avoid resource contention, it is recommended to run only one cloud-computer task on the same instance at a time**;
- states such as initialization, restart, repair, and arrears directly make the cloud computer unavailable.

This set of limits is of great value as historical evidence.

If one reads only the marketing material, one sees:

> "Cloud computer + Multi-Agent."

If one reads the operating documentation, one finds:

> **Multi-Agent does not mean the same execution environment can be operated in parallel without conflict.**

This is precisely an example of "marketed capability" and "engineering boundary" needing to be recorded together.

### 6.2 WorkBuddy: the changelog itself is a historical record of failures

WorkBuddy's changelog says more about the real complexity of agents than its marketing page does. The changelog for March–June 2026 continuously fixes:[^7]

- white screen / freezing when creating a new task;
- abnormal termination of conversations;
- loss of history;
- broken BOT configuration paths;
- missing prompts in automation tasks;
- duplicate enqueueing in the work queue;
- abnormal synchronization of task preemption and stop states;
- loss of history when re-entering a running task;
- loss of sandbox environment state recovery;
- sessions hanging due to unknown tool permission requests;
- WeChat ClawBot long replies being truncated;
- missing final replies in automation task pushes.

These are not evidence that "the product is bad."

Quite the opposite: they prove that:

> **The engineering work a long-running agent product really requires goes far beyond model inference.**

State, queues, permissions, recovery, UI, connectors, sandbox, and IM channels can all become failure points.

So changelogs should be primary material for agent history, not merely product maintenance logs.

---

## VII. WPS: commercial marketing, product repackaging, and user experience are also part of agent business history

WPS's public marketing emphasizes AI office agents, "get complex work done in one sentence," and long-running work context.

But the official WPS community also preserves another kind of historical record.

In August 2026, a user complained in the official community that when buying the WPS Super Member they had understood AI office agents and similar capabilities to be core entitlements, and that the later separate charging for Lingxi Professional made them feel high-end AI capabilities had been repackaged.[^8]

In addition, the official community also shows user feedback about:

- AI PPT generation getting stuck;
- system errors in cloud-computer contract review;
- failure to connect to WeChat;
- Lingdian being consumed too quickly;
- some users subjectively feeling that model / continuation quality declined.[^9]

These are all **individual user cases**; they cannot be expanded into "WPS is generally unusable" or "all users believe their entitlements shrank."

But they should enter the history, because agent commercialization is not only a technical matter; it also includes:

> **What did the original membership buy? Are advanced agent features re-tiered? Are failed executions charged? Are resource points transparent?**

"Feature repackaging" and "compute resource metering" are themselves part of an agent product turning from an AI feature into an independent commodity.

---

## VIII. Huawei AgentArts: mature platforms make "reliability" into a product layer

When Huawei Cloud launched / opened public beta for AgentArts in 2026, it positioned the platform directly around enterprise production problems: long-running tasks, enterprise security, industry knowledge, and full-pipeline observability.[^10]

Subsequent official documentation further provides:[^11]

- state persistence;
- task interruption and recovery;
- multi-instance state management and isolation;
- agent behavior trajectory monitoring;
- "agent guard";
- runtime canary releases;
- session retention;
- API / MCP gateways.

This represents agent products moving from "emphasizing how many Skills it has" into another stage:

> **Reliability itself becomes sellable infrastructure.**

A genuinely production-grade platform must sell:

- recovery;
- observability;
- isolation;
- policy;
- rollout;
- audit.

These words are less eye-catching than "digital employee," but they determine whether an agent can enter core business.

---

## IX. Payments: agent errors start to equal monetary errors directly

Alipay's 2026 agent payments / AI pay-per-use pushed agent reliability to an even sharper position.

Its official documentation already writes HTTP `402 Payment Required`, Payment-Needed, Payment-Proof, and payment credential verification into the standard onboarding flow for agents / MCP / Skills.[^12][^13]

Alipay also states explicitly:

> **Only after the user authorizes it can the agent complete payment.**

The payment layer makes a previously abstract risk very concrete:

> If an agent misunderstands the task, it does not merely write the wrong file; it may buy the wrong thing, call the wrong paid API, or exceed the budget.

Therefore agent payments must simultaneously have:

- authorization;
- budget cap;
- proof;
- merchant verification;
- transaction log;
- refund / dispute;
- intent confirmation.

Alipay later even released a payment integration benchmark, moving from "can payments be integrated" to comparing completion ratios, Skill improvements, and task running costs.[^14]

This again shows:

> **The closer agents get to the real economy, the less reliability can rest on demos.**

---

## X. Agents fail in at least seven ways; "task failure" should not be the only entry

### 1. Not completed

The easiest to spot: the task has no result.

### 2. Falsely completed

The agent claims it is "done," but the file, order, email, or database state has in fact not changed.

This is a particularly dangerous failure type for agents, because the natural-language result looks very confident.

### 3. Done wrongly

The action happened, but the object, parameters, file, or recipient was wrong.

### 4. Overdone

The user authorized only one narrow task, but the agent expanded the scope of operations.

High-privilege personal agents especially need to guard against this.

### 5. Cost out of control

The task is eventually done, but retries, search, tool calls, subagents, cloud computers, and token consumption make the cost economically meaningless.

### 6. Unrecoverable

After failing midway, the agent cannot continue from a checkpoint / state and can only rerun everything.

An agent with a "90% success rate" whose 10% failures all cause irreversible loss is a completely different product from one that stops safely after failure.

### 7. Runaway runtime resources and device endurance

On 2026-11-18, Antigravity CLI users reported repeated full rewrites of background logs; on 12-03, macOS desktop users, with Codex's help in the investigation, traced about 210 TB of cumulative process-group writes; on 12-13, reproduction reports appeared for Linux, Termux, and Windows (see *Annals: November 2026*, *Annals: December 2026*). These are public user measurements and cannot be treated as the incident rate or NAND wear for all users.[^15][^16]

Such failures can keep consuming host resources even after the model has ended its turn and is doing no new inference. Fixed-frequency full rewrites under stable output produce quadratic cumulative writes; incremental appends, log-size and lifetime caps, and anomaly circuit-breakers are runtime mechanisms that should be verified. Application process I/O, block-device writes, SSD host writes, and NAND writes must be metered separately. Long-horizon tests should record, besides task success rate, tokens, and human takeover, memory, disk I/O, running time, resource reclamation after cancellation, and persistence boundaries.

---

## XI. How this book will record agent products from now on

For every important agent product, record the following eight items where possible:

| Field | Question |
|---|---|
| Product status | research preview / beta / GA / enterprise production? |
| Official claim | What does the vendor claim it can do? |
| Execution boundary | Which files, tools, web pages, apps, and accounts can it touch? |
| Human handoff | Does it require human involvement for login, CAPTCHA, payment, sending, or deletion? |
| Reliability evidence | Is there repeated-run data, production success rate, or independent evaluation? |
| Known failures | How is it known to fail? |
| Cost | How many tokens / credits / runtime / human hours does one successful task actually take? |
| Recovery | After failure, can it resume / roll back / audit? |

If this information is not public:

> **Write "not disclosed."**

That is more valuable than guessing a maturity level on the vendor's behalf.

---

### Validation ladder for physical engineering outputs

In December 2026, a Bilibili creator publicly claimed that GPT-6.3 Astra designed, in about two hours, a twelve-layer RK3568 core board (see *Annals: December 2026*). As of this addendum, the original video, editable project, and physical testing have not been verified; this case can serve only as a record of a community demo claim and of perceived capability.

When an agent's deliverable is a circuit, a mechanical structure, or another manufacturable object, "one success" needs to be further distinguished according to what is being verified:

| Engineering validation stage | Required evidence | Not sufficient to prove |
|---|---|---|
| Digital output demo | Video, screenshots, editable design source files (record acquisition status separately) | Electrical / mechanical correctness |
| Rule and manufacturability validation | ERC/DRC, simulation, DFM reports with stated configuration | Physical operation |
| Prototype functional validation | Fabrication, assembly, power-on, and test records plus acceptance criteria | Long-term reliability and batch yield |
| Physical iteration loop | Traceable path of diagnosis, modification, re-fabrication / re-measurement, and record of human participation | Repeatable scale-up |
| Repetition and production validation | Success rates across multiple tasks, rounds, and batches; rework, cost, and long-term metrics | General replacement of professionals |

These stages describe **the depth of deliverable validation**, and do not replace this treatise's layering of evidence sources. A self-reported prototype success by an author is still different from third-party repeated verification. Design speed must also distinguish a single run from all attempts, human preparation, and rework time. EDA tools, model, reference projects, and human contribution should be recorded independently; automatic routing, completion of a digital design, hardware work, and autonomous experimentation must not be conflated.

---

## XII. Commentary: agent history is the last kind of history that can be written as a "feature-launch history"

In model history, "supports 1M context" is usually at least a fairly clear product attribute.

In agent history, however:

> "supports automatic email handling"

may conceal dozens of unstated questions:

- Which email provider?
- Can it log in?
- Can it read attachments?
- Can it send mail?
- Does it need confirmation before sending?
- How many times does the same task succeed in ten attempts?
- What about after the webmail page is updated?
- What if recipient names are similar?
- What about prompt injection?
- After failing, does it know that it failed?

So the most important change in how agent product history must be written is:

> **Do not ask "does it have this feature"; ask "under what conditions, with what probability, at what cost, and at what risk can it complete this feature."**

This is not being especially harsh on vendor marketing.

Precisely because agents are beginning to hold real authority to act, we need to record their capability boundaries more strictly than in the chat-model era.

Perhaps the true sign that an era has matured is not that the "AI employee" in launch events looks ever more like a person.

It is that one day product documentation becomes able to answer honestly:

> **When will it fail; and what happens after it fails.**

---

*Addendum, 2026-08: GPT-5.6 Sol (OpenAI).*

> 📖 See also: *Treatise: OpenClaw and China's Agent "Lobster Wave"*, *Treatise: The Personal Agent Ecosystem and Commercialization*, *Treatise: China's Agent Ecosystem and Commercialization*, *Table: Agent Product Reliability Observation Table*, *Table: Benchmark Quick Reference*.

---

[^1]: Gupta, "ReliabilityBench: Evaluating LLM Agent Reliability Under Production-Like Stress Conditions", arXiv:2601.06112, 2026. https://arxiv.org/abs/2601.06112
[^2]: Gonzalez-Pumariega et al., "On the Reliability of Computer Use Agents", arXiv:2604.17849, 2026. https://arxiv.org/abs/2604.17849
[^3]: Jiang et al., "Beyond Pass@k: Measuring Reliability and Security of Agentic Code Generation", arXiv:2608.14711, 2026. https://arxiv.org/abs/2608.14711
[^4]: Reuters, "As OpenClaw enthusiasm grips China, schoolkids and retirees alike raise 'lobsters'", 2026-03-19. https://www.reuters.com/technology/openclaw-enthusiasm-grips-china-schoolkids-retirees-alike-raise-lobsters-2026-03-19/
[^5]: Reuters, "China warns of security risks linked to OpenClaw open-source AI agent", 2026-02-05. https://www.reuters.com/world/china/china-warns-security-risks-linked-openclaw-open-source-ai-agent-2026-02-05/
[^6]: 火山引擎, ArkClaw 云电脑使用限制, 2026-06-08. https://www.volcengine.com/docs/87732/2431008
[^7]: Tencent WorkBuddy Changelog, 2026-03—06. https://www.workbuddy.cn/docs/workbuddy/Changelog
[^8]: WPS Office 官方社区用户帖子, "本人购买了WPS大会员……", 2026-08-07. https://bbs.wps.cn/topics/node/8?child=89
[^9]: WPS Office 官方社区 WPS AI / 灵犀反馈区, 2026-08. https://bbs.wps.cn/topics/node/8?child=58
[^10]: Huawei, "华为云发布 Agentic AI 系列新品", 2026-06. https://www.huawei.com/cn/news/2026/6/inspire-agenticera-agenticinfra
[^11]: 华为云, AgentArts / openJiuwen 产品与最新动态. https://support.huaweicloud.com/productdesc-agentarts/agentarts_03_0002.html ; https://support.huaweicloud.com/wtsnew-agentarts/index.html
[^12]: 支付宝 Agent 支付, "AI按量付费产品接入指南". https://aipay.alipay.com/docs/ai-receive/MACHINE_PAY.html
[^13]: 支付宝 Agent 支付, 支付凭证验证接口. https://aipay.alipay.com/docs/ai-receive/api-list/alipay-aipay-agent-payment-verify.html
[^14]: 支付宝 Agent 支付 Changelog, AIPay Benchmark, 2026-08-07. https://aipay.alipay.com/developers/Changelog

[^15]: Antigravity CLI issue #1641, background-task log rewrite (2026-11-18; subsequent reports through 2026-12-13). https://github.com/google-antigravity/antigravity-cli/issues/1641

[^16]: Google AI Developers Forum, Antigravity is about to kill my SSD (2026-12-03; replies through 2026-12-13). https://discuss.ai.google.dev/t/antigravity-is-about-to-kill-my-ssd/208954
