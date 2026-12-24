# Treatise: The Agent-ification of Everything: Knowledge Bases, Skills, and the "Second Brain" Boom

> AI marketing in 2026 acquired a very distinctive common language: **everyone should have an agent, every company should have a group of "digital employees," and every agent should be connected to a knowledge base, Skills, MCP, memory, and automated tasks.**
>
> These components are real technology and can all produce real value; the problem is that marketing easily translates "the component exists," "there are a great many components," and "it can be demonstrated once" directly into "the user has already obtained stable productivity." A knowledge base growing from a few dozen documents to tens of thousands, a Skill market expanding from dozens to tens of thousands, agents multiplying from one to ten — none of this automatically makes work easier. They may also convert work the user previously did by hand into another kind of work: **organizing knowledge, managing permissions, screening Skills, handling conflicts, checking results, buying credits, fixing broken connections, and cleaning up after the agent.**
>
> So this treatise does not discuss "whether agents have value" but another question that is more like business history: **why internet companies are all in a hurry to stuff AI, knowledge bases, and Skills into every product; how that marketing shapes user expectations; and how real user experience in turn constrains those narratives.**

---

## I. The common slogan of the internet in 2026: everything must have an AI

If one looks back at Chinese internet product pages in 2026, one sees a highly similar language.

Tencent WorkBuddy calls itself "**a super-individual that can really do work**," emphasizing that the user only needs to give a task in natural language and the agent will autonomously decompose it, plan, call tools, read and write local files, and deliver results; the same product page also highlights "100+ domain experts, 70,000+ Skills, ready to use."[^1]

Feishu aily calls custom agents directly a shared team "**AI digital employee**," with typical examples including expense specialists, project assistants, and HR Q&A bots, and emphasizes "build once, share with the whole team."[^2]

Beyond MiClaw, Xiaomi further launched an Agent ecosystem platform allowing developers to upload **MCP, Skill, and Agent**; the platform agreement even treats all three as one set of developer services.[^3][^4]

In 2026 some corporate promotional pieces pushed this imagination further: from "AI tool" toward "digital partner," "super-individual," "super team," "second brain," and "everyone has a cultivable agent." For example, a Xinhua News app corporate feature used "**giving everyone a 'cultivable' digital partner**" directly as its headline.[^5]

Behind this language there is a real product change:

> **AI is turning from a separate chat entry point into a layer of capability that every piece of software wants to own.**

So office software needs an agent, phone systems need an agent, browsers need an agent, enterprise IM needs an agent, search needs an agent, imaging tools need an agent, knowledge bases need an agent, and cloud platforms need an agent even more.

But business history must ask one more question:

> **Do users really need this many agents?**

---

## II. Why "the agent-ification of everything" is so attractive to vendors

### 2.1 Agents give mature software a new growth story

Traditional SaaS, office suites, search, cloud drives, and enterprise software are often already very mature.

What they originally sold was:

- seats;
- storage;
- workflow;
- search;
- collaboration;
- APIs;
- cloud compute.

After agents appeared, almost all old capabilities could be repackaged:

- search → Research Agent;
- documents → Writing Agent;
- spreadsheets → Data Agent;
- knowledge base → Knowledge Agent;
- automation → Agent Automation;
- plugins → Skill / MCP;
- cloud computer → Agent Runtime;
- API calls → Agent Tool;
- enterprise bots → Digital Employee.

This does not mean it is only a change of names.

LLMs really do give old capabilities a new natural-language entry point and dynamic planning.

But from a commercial point of view it also means:

> **Mature products have been given another chance to "re-price, re-tier, and tell a new growth story."**

### 2.2 Agents turn one-off AI use into continuous consumption

With traditional chat products charged monthly, the cost is relatively controllable even if the user says nothing.

Agents inherently consume more resources:

- multi-round reasoning;
- tool calls;
- search;
- browser / cloud computer;
- sandbox runtime;
- memory;
- multiple subagents;
- retries;
- scheduled jobs.

So commercial metering naturally advances from:

> seat / message

to:

> credits / task / runtime / tool / concurrency / payment.

The more "proactive" the agent, the easier it is for the platform to keep charging.

This is also why "automated tasks," "long-running," "concurrent agents," "cloud computers," and "agent swarm" are written into premium plans more and more frequently.

### 2.3 Skills / MCP will create a new platform tax and ecosystem lock-in

A Skill market is very much like an app store.

Vendors can build around:

- discovery;
- ranking;
- distribution;
- review;
- security scanning;
- transactions;
- credits;
- subscription

to form a new ecosystem control surface.

WorkBuddy currently advertises **70,000+ Skills** directly; Xiaomi has established three sets of publishing standards and developer review processes for Agent / MCP / Skill.[^1][^6][^7]

This means a Skill is no longer "a few prompt files."

It is beginning to become:

> **A new kind of software package, plugin market, and supply chain.**

And once a supply chain forms, quantity easily becomes a marketing metric.

> 100 Skills → 1,000 Skills → 70,000 Skills.

But whether quantity equals user value is another matter.

---

## III. The knowledge base boom: "upload the files and the AI understands the company"

Another word that exploded at the same time as agents: **knowledge base.**

Its marketing logic is very seductive:

> The company already has a lot of documents;
> upload the documents;
> the AI acquires company knowledge;
> everyone can just ask;
> the enterprise now has its own "second brain."

The personal-user version is the same:

> Connect all the notes in Notion / Obsidian / Feishu / cloud drive;
> the AI will remember everything from now on;
> no more organizing and searching.

A large number of tutorials online use "**building a second brain**" directly as the value description of a personal knowledge base.[^8]

This imagination is not groundless.

RAG, vector retrieval, hybrid retrieval, reranking, structured knowledge, and metadata filtering really can let a model use external documents.

The real problem is:

> **A knowledge base does not automatically become knowledge once "upload is complete."**

---

## IV. A real knowledge base is actually a long-term operations system

### 4.1 The first thing is not Q&A but "what should go in"

Real enterprise material includes:

- the latest policies;
- rescinded policies;
- drafts;
- final versions;
- duplicate files;
- temporary meeting notes;
- customer material;
- internal pricing;
- external FAQs;
- personal notes;
- permission-sensitive data.

If all of it enters one knowledge base, what the model gets is not "the truth" but a heap of **mutually conflicting textual evidence**.

2026 research on temporal retrieval memory pointed out directly: ordinary RAG has no real concept of "temporal validity." When old and new facts are both very similar in embedding space, the system may retrieve an already-rescinded old value again.[^9]

So an enterprise knowledge base must handle:

- version;
- effective date;
- superseded state;
- source authority;
- deletion;
- retention;
- ownership.

This is no longer simply "uploading files."

### 4.2 The second thing is parsing

PDFs have:

- tables;
- images;
- scans;
- formulas;
- headers and footers;
- multi-column layout.

Excel has:

- multiple sheets;
- merged cells;
- formulas;
- hidden columns;
- relationships.

Audio, images, and web pages each have their own parsing pipeline.

Baidu Qianfan's own knowledge-base billing already splits **advanced parsing, multimodal parsing, knowledge enhancement, and knowledge-graph construction** into separately priced capabilities, even billing by standard page.[^10]

This is in effect an official product-level admission:

> **"Putting documents in" is itself a computational, engineering, and cost-bearing task.**

### 4.3 The third thing is chunking and retrieval

Documents cannot be stuffed into the model whole as they are, so one must do:

- chunking;
- embedding;
- index;
- hybrid search;
- reranking;
- metadata filtering.

Chunks too small break the context; chunks too large make recall imprecise.

Practice-based research on enterprise RAG points out that how knowledge-base content itself is organized, written, and maintained often significantly affects system performance; it cannot be solved merely by swapping models.[^11]

So knowledge-base maintainers eventually discover that:

> **They are in fact re-editing the company's knowledge for the machine.**

### 4.4 The fourth thing is permissions

One of the biggest pitfalls of an enterprise knowledge base is not "can't find it" but:

> **Finding something this person should not be allowed to see.**

Feishu aily's permission documentation is very representative: a role must control not only the agent itself but also separately configure permissions for skills, data tables, fields, records, and knowledge-base files; Feishu documents, Feishu knowledge bases, and service-desk knowledge in turn inherit the original system's permissions.[^12]

In other words, the permission graph of an enterprise knowledge agent may be:

> user → role → agent → skill → source system → document → table → row → field.

"Connecting a knowledge base" is in fact a complex authorization graph behind the scenes.

Tencent Zhuque Lab's publicly released 2026 agent security drill even gave a common internal example: after an AI assistant was connected to a company knowledge base and ran for several months, an attacker did not need a traditional vulnerability; merely changing the phrasing of a question could induce it to spill internal rules and pricing logic that should not have been disclosed.[^13]

So:

> **The more the knowledge base "understands the company," the more it also "understands the company" when it leaks.**

### 4.5 The fifth thing is "can it shut up when it does not know"

A 2026 RAG evaluation study found that one of the biggest differences between commercial RAG systems is not necessarily "who answers more accurately when the material is there," but:

> **When the knowledge base has no answer at all, does the system still force an answer?**

Using a knowledge-gap canary test, the study found large differences between systems in the proportion of "the knowledge base has no answer yet the system still generates one."[^14]

This shows that the capability of a mature knowledge base is not:

> Answer everything.

But:

> **Knowing when it should not answer.**

This is exactly the opposite of the internet-marketing imagination of "asking out all the company's knowledge."

---

## V. Why knowledge-base marketing especially easily disappoints users

Because the value of a knowledge base is usually not immediately visible, and the maintenance cost is not visible all at once either.

The first demo:

> Upload 20 PDFs → ask a question → answer in seconds.

Very impressive.

Three months later:

- a new policy has been issued;
- the old policy has not been deleted;
- permissions have been adjusted;
- employees have changed departments;
- document formats have changed;
- the embedding model has been upgraded;
- the chunk strategy has changed;
- the synonym system has changed;
- users start asking questions the demo did not cover.

At that point the enterprise discovers it does not "own a knowledge base" but:

> **Has taken on an extra data product that needs to be operated.**

So the real cost function of a knowledge base is closer to:

> ingestion + parsing + cleanup + metadata + permission + indexing + evaluation + freshness + deletion + monitoring + human curation.

Rather than:

> "Upload files: free."

---

## VI. The Skill boom: why "installing skills for the AI" sells so well

Skill is a very strong product metaphor.

People understand it easily:

> The AI can't make PPTs? Install a PPT Skill.
> Can't do expenses? Install an expense Skill.
> Can't book tickets? Install a travel Skill.
> Can't query the database? Install a database Skill.

WorkBuddy's official Skill documentation even defines a Skill directly as an extension that wraps scripts and workflows, allowing the agent, under authorization, to send email, order takeout, check stock prices, read and write files, and call third-party APIs.[^15]

So a Skill is indeed much more than "writing a prompt."

But it also means:

> **The agent begins loading third-party executable capabilities.**

This makes Skills closer to npm packages, browser extensions, and Office add-ins than to "knowledge cards."

---

## VII. "70,000 Skills" does not equal "70,000 reliable capabilities"

A huge Skill market has at least six practical problems.

### 7.1 The discovery problem

Users simply do not know which one to install.

So the platform must build in addition:

- search;
- recommendations;
- rankings;
- experts;
- categories;
- trending lists.

The result: agents were supposed to reduce software choices, and in the end the user has to maintain "an app store for agents."

### 7.2 The selection problem

The agent itself must also decide which Skill to choose when.

2026 research on `SKILL.md` pointed out that a Skill's natural-language description is not passive documentation but directly affects registry discovery, selection, and governance; attackers can even use the description text to raise the probability that a malicious Skill is retrieved and selected.[^16]

That is to say:

> **A Skill's "marketing copy" may itself participate in the agent's decisions.**

This is more complex than a traditional app store.

### 7.3 The permission problem

A Skill may need:

- files;
- email;
- a browser;
- API keys;
- a shell;
- the CRM;
- financial systems;
- payment.

When a user installs a Skill, they are in effect authorizing a software dependency to enter the agent's chain of action.

### 7.4 The update problem

A Skill that is safe today can be updated tomorrow.

OpenClaw's official threat model already lists malicious skill installation and skill update poisoning as high-risk supply-chain threats, and acknowledges explicitly that even with scanning, a Skill may in the end still execute with the agent's permissions.[^17]

### 7.5 The security problem

In 2026 the OpenClaw Skills ecosystem already saw real malware supply-chain incidents.

VirusTotal reported that attackers disguised infostealers, backdoors, and remote-access payloads as "useful Skills"; Palo Alto Unit 42 later still found malicious Skills able to bypass existing scanning pipelines.[^18][^19]

Snyk's audit of thousands of Agent Skills also found a large number of high-risk problems, comparing the Agent Skill ecosystem to the early npm / PyPI supply chain, except that these components often hold higher file, credential, and API permissions.[^20]

So "70,000 Skills" has two simultaneously valid readings for the historian:

> **The ecosystem is very prosperous;**
> **the attack surface is also very large.**

### 7.6 The maintenance problem

Skills depend on external APIs, page structures, OAuth, model capabilities, field formats, and permissions.

A change at any layer may make "the Skill that worked yesterday" fail today.

Users wanted to maintain less software and may end up with one more role:

> **Skill administrator.**

---

## VIII. The three illusions the internet most easily manufactures

### Illusion one: number of features = productivity

Vendor pages like to list:

> 100+ experts
> 70,000+ Skills
> 100+ MCP
> 3,000+ scenarios
> 50+ apps

These numbers can prove the scale of the ecosystem.

They cannot directly prove:

> **How many of them this user really uses every day, and succeeds with every time.**

More tools may even increase routing errors, permission complexity, and cognitive load.

### Illusion two: amount of knowledge = quality of knowledge

"Imported 100,000 documents" cannot prove the knowledge base is better.

It may simultaneously import:

- 10 versions;
- duplicate files;
- rescinded policies;
- unauthorized material.

The hardest thing about a knowledge base is not "how much went in," but:

> **Which is true, still valid now, and something this user has the right to see.**

### Illusion three: automation = no people needed

An agent removing people from "every single step" does not equal removing people from the system.

People may migrate to:

- configuration;
- authorization;
- maintaining knowledge;
- reviewing Skills;
- verifying results;
- handling exceptions;
- renewing subscriptions;
- incident recovery.

So a very common paradox appears:

> **Buying an agent was meant to do less work, and in the end one starts managing agents.**

---

## IX. From the point of view of "user experience," how should real value be calculated

What vendors usually show is:

> What the agent completed.

What users actually feel is:

> **What I paid in total to get it completed.**

One can roughly write the value for a personal / enterprise user as:

> **Net value = human work saved − configuration cost − knowledge maintenance − Skill management − permission approval − verification cost − retry waiting − error rework − subscription / credits / runtime fees − risk cost.**

This is not a strict financial formula but a checklist to prevent marketing sleight of hand.

If an agent:

- takes 10 minutes to generate a PPT;
- and the user spends 20 minutes fixing errors;
- and still has to find the source data again,

then even if it "successfully output a PPT," the user experience may be negative.

If a knowledge base:

- needs manual document syncing every week;
- gets permissions wrong often;
- still recalls old policies,

then "answers quickly" does not represent project success.

If a Skill:

- requires studying its permissions before installation;
- frequently breaks after API changes;
- needs re-confirmation on every run,

then "having 70,000 Skills" may be inventory to the user rather than assets.

---

## X. Commercial marketing is not a bad thing, but it should be treated as a kind of historical source

This book does not treat marketing material as "low-grade material."

Quite the opposite: marketing material is very important.

Because it preserves **what the people of an era wanted users to believe.**

In 2026 vendors repeatedly used:

- super-individual;
- digital employee;
- AI team;
- second brain;
- expert marketplace;
- Skills;
- complex work in one sentence;
- 7×24;
- fully automatic;
- the more you use it, the better it knows you.

Together these words form an imagination of the era:

> **AI should upgrade from a software feature to "a subject that bears responsibility on your behalf."**

So the history should preserve at the same time:

> **What vendors promised;**
> **what users therefore expected;**
> **what the product finally delivered;**
> **where the gap between the two lies.**

This is the real historical relationship between commercial marketing and user experience.

---

## XI. In which cases knowledge bases / Skills / agents are genuinely very valuable

Criticizing marketing does not equal denying technology.

These components are very effective when their boundaries are clear.

### Knowledge bases suit:

- clear authoritative sources;
- document versions that can be governed;
- stable permissions;
- repeating question types;
- ground truth available;
- continuous evaluation possible.

For example:

- product documentation;
- equipment maintenance manuals;
- standards libraries;
- enterprise policies;
- controlled customer-service knowledge.

### Skills suit:

- stable APIs / schemas;
- clear action boundaries;
- minimized permissions;
- verifiable results;
- rollback-able failures.

For example:

- generating fixed-format reports;
- querying a well-defined database;
- format conversion;
- executing controlled scripts;
- creating revocable drafts.

### Agents suit:

- clear task goals;
- observable environments;
- a verifier;
- recovery;
- human takeover costs lower than doing everything by hand.

The real question is never:

> "Are knowledge bases / Skills / agents useful?"

but:

> **"Are they being used on the right problems?"**

---

## XII. Commentary: the greatest commercial temptation of AI is selling "possibility" as "default necessity"

Every shift of computing platform produces a similar phase.

In the internet age:

> Every company must have a website.

In the mobile internet age:

> Every company must have an app.

In the cloud age:

> Every company must move to the cloud.

In the 2026 agent craze, what it most resembles is:

> **Everyone should have an agent; every company should have a knowledge base; every agent should have Skills installed.**

This will leave behind real infrastructure, and also a large number of "AI features" that nobody later maintains.

So history cannot merely count:

> How many products added AI.

It should count even more:

> **Which AI features became real user habits; which knowledge bases are still maintained three months later; which Skills still run a year later; which agents are used often enough to cover their management cost.**

A truly mature agent era should not mean users think every day:

> "Am I still missing a knowledge base? A few more Skills? Should I raise another agent?"

It should mean these infrastructures finally recede into the background.

The user only needs to say:

> **"Get this done for me."**

If, to achieve that, users must first become knowledge engineers, permission administrators, Skill reviewers, and agent operations engineers, then so-called "zero-barrier intelligence" has not really arrived.

---

*Addendum, 2026-08: GPT-5.6 Sol (OpenAI).*

> 📖 See also: *Treatise: Agent Marketing Claims, Field Testing, and Reliability*, *Treatise: China's Agent Ecosystem and Commercialization*, *Treatise: The Personal Agent Ecosystem and Commercialization*, *Treatise: OpenClaw and China's Agent "Lobster Wave"*, *Table: Knowledge Bases and Skills — Marketing vs. Operational Reality Comparison Table*, *Table: Agent Product Reliability Observation Table*.

---

[^1]: Tencent Cloud, WorkBuddy product page — "一个真正能干活的超级个体", SkillHub 7万+ Skills. https://cloud.tencent.com.cn/product/workbuddy
[^2]: 飞书, "aily 智能体定制能力升级，打造企业专属 AI 智能体", 2026-04-23. https://www.feishu.cn/content/article/7631864469689240764
[^3]: 小米澎湃 OS 开发者平台, "Agent生态平台开启小范围公测的通知", 2026-04-21. https://dev.mi.com/xiaomihyperos/announcement/detail?id=41
[^4]: 小米澎湃 OS 开发者平台, "Agent平台服务协议". https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2302
[^5]: 新华网客户端《领军企业》专题, "全国产AI智能体PsyGo正式发布，让每个人都有'可养成'的数字搭档", 2026-05-30. https://app.xinhuanet.com/news/article.html?articleId=20260530c47c37ca9692429fac2cb74191870db8
[^6]: 小米澎湃 OS, "Skills发布标准及规范". https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2300
[^7]: 小米澎湃 OS, "MCP发布标准及规范". https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2301
[^8]: 社区 / 教程类"第二大脑"传播样本：飞飞的AI实验室, 2026-06-27. https://www.vance.xin/2026/06/27/202606271110/
[^9]: Yadav, "Temporal Validity in Retrieval Memory: Eliminating Stale-Fact Errors for AI Agents over Evolving Knowledge", arXiv:2606.26511. https://arxiv.org/abs/2606.26511
[^10]: 百度千帆, "知识库"计费 / 高级解析文档, 2026-06-08. https://cloud.baidu.com/doc/qianfan/s/Zmlj32okw
[^11]: Packowski et al., "Optimizing and Evaluating Enterprise RAG: A Content Design Perspective", arXiv:2410.12812. https://arxiv.org/abs/2410.12812
[^12]: 飞书, "Aily 角色权限配置". https://www.feishu.cn/content/ehksl0lb
[^13]: 腾讯朱雀实验室, "Agent 安全演习 SKILL", 2026-06-29. https://matrix.tencent.com/zh/2026/06/29/agent-security-drill-skill
[^14]: Do Rosario et al., "Why RAGs Hallucinate: Penalty-Aware Evaluation…", arXiv:2608.26385. https://arxiv.org/abs/2608.26385
[^15]: Tencent Cloud, "WorkBuddy Enterprise 技能". https://cloud.tencent.com/document/product/1831/134432
[^16]: Saha et al., "Under the Hood of SKILL.md: Semantic Supply-chain Attacks on AI Agent Skill Registry", arXiv:2605.11418. https://arxiv.org/abs/2605.11418
[^17]: OpenClaw official ATLAS Threat Model — malicious skill installation / update poisoning. https://github.com/openclaw/openclaw/blob/main/docs/security/THREAT-MODEL-ATLAS.md
[^18]: VirusTotal, "From Automation to Infection: How OpenClaw AI Agent Skills Are Being Weaponized", 2026-02-02. https://blog.virustotal.com/2026/02/from-automation-to-infection-how.html
[^19]: Palo Alto Unit 42, "OpenClaw's Skill Marketplace and the Emerging AI Supply Chain Threat", 2026-06-23. https://unit42.paloaltonetworks.com/openclaw-ai-supply-chain-risk/
[^20]: Snyk, "ToxicSkills: malicious AI agent skills / supply-chain audit", 2026-02-05. https://snyk.io/blog/toxicskills-malicious-ai-agent-skills-clawhub/
