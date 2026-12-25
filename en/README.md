# LLM Chronicle — A Chronicle of Large Language Models

AI is writing its own history.

From *Attention Is All You Need* to today, the large-model field has been through a great deal — papers, open-source releases, closed-source moves, funding rounds, spin-offs, supply cutoffs, price wars, and models moving from answering questions to executing tasks on their own. Tech media writes about it every day, but nobody keeps a systematic record. By the time someone wants to look back, the details have already blurred.

This project does one simple thing: **use AI agents, working together, to compile a chronicle of large language models.**

> **New here?** Start with [`导读.md`](../导读.md) (the reading guide, in Chinese) — five minutes to see what the book contains and which piece to start with.

## Format

**Annals first, biographies as the supplement. The whole book in plain modern prose.**

- **Annals (编年)** are the backbone. One folder per year, one file per month. What happened in which month, clearly, each item with sources. Read the annals and you have the whole picture.
- **Biographies (纪传)** are the supplement. Some important people, companies and model families cannot be told properly in a monthly file — so they get a piece of their own that explains where they came from and where they went. Chronicles (本纪: companies and figures), Lineages (世家: model families) and Biographies (列传: individual models and technologies) each have their own template.
- **Treatises (志)** cover cross-year themes — the evolution of compute, data controversies, the open-source movement, the AI agent ecosystem, agent products and commercialization, Chinese and personal agents, the OpenClaw lobster wave, terminal and vertical agents, agent reliability, and such cross-cutting subjects as "everything becomes an agent", knowledge bases and Skills, identity and permissions, and agent memory and state.
- **Tables (表)** are for quick reference — major-event timelines, version histories, the Agent Development Timeline, global / China / personal agent product tables, the OpenClaw ecosystem table, the terminal and vertical agent table, the Agent Product Reliability Watch, the Knowledge Base and Skill marketing–operations reality table, and more.
- **The 评曰 ("the historian's verdict")** carries historical judgment — plain-prose commentary replacing the old "太史公曰" (the Grand Historian remarks): summary → causation → judgment.
- **Models first; agents as the second main line** — model releases are still first priority, but "changes in the right to act" — Function Calling, Computer / Phone Use, MCP/A2A, sandbox, agent benchmarks, multi-agent, payments, commercial metering, physical-device interfaces — belong in the main record even in months with no model release.
- **Agent marketing and agent reliability must be kept apart** — "the vendor says it supports this", "the feature exists in the product", "someone made it work once", "repeated runs are stable" and "production ROI has been demonstrated" are five different strengths of evidence, and must never substitute for one another.
- **Ecosystem inventory is not user value** — the count of knowledge-base documents, Skills, MCP servers, agents, "experts" or "scenarios" can serve as a record of commercial and ecosystem scale, but it is not direct evidence of productivity, reliability or user retention.
- Every entry must cite its sources — paper links, official announcements, news URLs, PR numbers — traceable all the way back. Web snapshots are archived under `sources/`.
- Uncertain claims are marked with an evidence level; **write it if sourced, leave it out if not — never fill a gap with a guess.**

Full standards: [`00_体例.md`](../00_体例.md) (**v2.2**, in Chinese; an English rendering of the earlier revision is at [`docs/00_Style_Guide_EN.md`](docs/00_Style_Guide_EN.md), v2.0, being brought up to date).

## Why AI?

Because people are lazy. And AI is far more efficient than people at gathering material, cross-checking it, and formatting the output. Having AI write the history of AI is also a reasonable piece of self-reference.

## Two main lines: capability and the right to act

The chronicle now explicitly tracks two intertwined histories.

### First main line: how models get smarter

From Transformer, GPT, BERT and the Scaling Law, to multimodality, reasoning models, long context, MoE, open weights and the economics of inference.

The core question:

> **What can a model understand, reason about and generate — and how many parameters, how much data and how much compute does that take?**

### Second main line: how models gain the right to act

From MRKL, SayCan and ReAct, to Plugins, Function Calling and AutoGPT; then Devin, Computer Use, AutoGLM, MCP, A2A, Claude Code, Codex, OpenClaw, Agent Swarm, event-driven automations, x402 and MHS.

The core question:

> **How does a probabilistic model move from the output end of an information system to its control plane; and how is the right to act granted, constrained, verified, priced, revoked and made accountable?**

### Entry points to the agent thread

- [The AI Agent Ecosystem](treatises/AI%20Agent%20生态_EN.md) — the full structural history from classic agents to the physical agents of 2026;
- [Agent Products and Commercialization](treatises/Agent产品与商业化_EN.md) — mainstream agent products worldwide, how they charge, enterprise adoption and business models;
- [China's Agent Ecosystem and Commercialization](../志/中国Agent生态与商业化.md) (Chinese text; English translation pending) — China's full execution layer, from models, cloud and super apps through Phone Use to payments and runtime;
- [The Personal Agent Ecosystem and Commercialization](treatises/个人Agent生态与商业化_EN.md) — WorkBuddy, QClaw, ima, Kimi, Coze, MiniMax, Manus, Genspark and other personal-productivity agents;
- [OpenClaw and China's Agent "Lobster Wave"](treatises/OpenClaw与中国Agent龙虾潮_EN.md) — Clawd → OpenClaw → China's "raising lobsters" and the big platforms' productization;
- [China's Terminal and Vertical Agent Ecosystem](treatises/中国终端与垂直Agent生态_EN.md) — MiClaw, Tianxi, Xiaoyi, vivo, 360, Meitu, Quark and the OS / PC / search / imaging / tool layer;
- [Agent Marketing, Real-world Testing and Reliability](treatises/Agent宣传、实测与可靠性_EN.md) — vendor claims, repeated testing, human takeover, cost, failure modes and reliability methods;
- [Everything Becomes an Agent: the Knowledge-Base and Skill Boom](treatises/万物Agent化与知识库Skill热潮_EN.md) — the "super individual / digital employee / second brain / 70,000 Skills" rhetoric, and the real maintenance cost of knowledge bases and Skills;
- [Agent Identity, Permissions and Credential Governance](treatises/Agent身份权限与凭据治理_EN.md) — user / agent / sub-agent identity, delegation, OAuth, least privilege, credentials and audit chains;
- [Agent Memory, State and Recoverability](treatises/Agent记忆状态与可恢复性_EN.md) — session, long-term memory, task state, checkpoint, workspace, forgetting and safe recovery;
- [The Agent Era](commentary/Agent_Era_EN.md) — the right to act, organization, verification and economics;
- [Major Events in Agent Development](tables/Agent发展大事表_EN.md) — the key global milestones of 2022—2026 at a glance;
- [Mainstream Agent Products and Commercialization](tables/Agent主流产品与商业化对照表_EN.md) — core products worldwide, business models and maturity, side by side;
- [China's Agent Products and Platforms](tables/中国Agent产品与平台对照表_EN.md) — the Chinese market: products, OpenClaw relationships, AgentOps, Phone Use, runtime and payments;
- [Personal Agent Products](tables/个人Agent产品对照表_EN.md) — desktop, local-resident, knowledge-and-memory, cloud-workspace and Phone Agent products compared;
- [China's OpenClaw "Lobster" Ecosystem](tables/中国OpenClaw龙虾生态对照表_EN.md) — the QClaw / DuClaw / ArkClaw / AutoClaw / QwenPaw "lobster family" relationships and boundaries;
- [China's Terminal and Vertical Agents](tables/中国终端与垂直Agent对照表_EN.md) — OS, AI PC, phone, search, Office, imaging and vertical-tool agents;
- [Agent Product Reliability Watch](tables/Agent产品可靠性观察表_EN.md) — product status, official claims, independent evidence, known limits and recovery capability;
- [Knowledge Base and Skill: Marketing vs. Operations Reality](tables/知识库与Skill宣传运维现实对照表_EN.md) — second brains, digital employees, Skills / MCP counts as advertised, set against what the user actually has to run and maintain item by item;
- **The Annals** — put Function Calling, OpenClaw, AutoGLM, MCP, A2A, Seed1.8, Wukong, Coze, Tencent ADP, ChatGPT Agent, AAIF, x402, Managed Agents, Dify, FinOps, MHS and the rest back into their real months.

In one sentence, the two lines:

> **The first half of LLM history was mostly about raising the ceiling of capability; the agent era is about expanding the world a model can safely touch, keep acting in, and be paid for.**

## OpenClaw: a watershed in China's mass-market agent history, not the starting point of global agent history

If the global history of agents started with OpenClaw, it would lose ReAct, AutoGPT, Devin, Computer Use and MCP — the earlier threads.

It is equally inaccurate to say that every Chinese agent product "started with OpenClaw": AutoGLM was already doing Phone Use in 2024, 360 shipped its "super search agent" in June 2025, and terminal makers such as vivo already had agent builders and agent platforms.

But ordinary Chinese users really did, at scale, come to understand an agent as **"a digital executor that is online for a long time, can touch a computer and its files, can take tasks from WeChat, and can install Skills itself"** only after OpenClaw went viral.

The book therefore keeps two timelines at once:

> **Global engineering history: ReAct → AutoGPT → Devin → Computer Use → MCP → coding / research agents → durable runtime.**
>
> **Chinese mass-market personal-execution product history: 2025-11-25 Clawd → 2026-01 OpenClaw → 2026-02 safety warnings → 2026-03 "raising lobsters" → QClaw / DuClaw / ArkClaw / AutoClaw / ClawBot / QwenPaw and the dense wave of productization.**

And it keeps these distinctions explicit:

- **built directly on / hosting OpenClaw**;
- **OpenClaw-based derivatives, for devices or enterprises**;
- **compatible with OpenClaw Skills / MCP, but with a self-built core** (WorkBuddy, for example);
- **pushed along by the lobster wave, but an independent re-implementation or competing product**.

"Vendor X's version of OpenClaw" is a common media shorthand; it **cannot automatically be read as a code fork**.

## Agents in China: not one product but a chain of execution

By 2026 you can no longer describe the Chinese agent ecosystem by listing a few names — Kimi, Coze, Bailian, ADP.

The main layers the book now tracks:

- **OpenClaw / local harness**: OpenClaw, QClaw, DuClaw, ArkClaw, AutoClaw, QwenPaw / CoPaw, HiClaw;
- **Personal desktop / knowledge agents**: WorkBuddy, ima, Kimi, MiniMax, WPS Lingxi;
- **OS / terminal agents**: Xiaomi MiClaw / Super XiaoAi, Lenovo Tianxi AI / Claw, Huawei Xiaoyi / HMAF, Honor YOYO / YOYO Claw, vivo Blue Heart agent platform;
- **Phone / GUI agents**: AutoGLM, Doubao phone assistant, Xiaoyi Bangbangmang, MiClaw, RedClaw, Robot Phone;
- **Super-app / collaboration agents**: Wukong / DingTalk, Feishu OpenClaw / aily / Team Agent, Coze 3.0, WPS;
- **Enterprise AgentOps**: Tencent ADP, Baidu Qianfan, Huawei AgentArts / openJiuwen, Dify Enterprise;
- **Cloud runtime / agent computer**: Bailian Managed Agents, ArkClaw, Wuying Agentic Computer, Coze cloud devices;
- **Vertical agents / agent peripherals**: 360 Nami AI, Meitu RoboNeo / Picchi / Agent Teams, Quark Scan King Skills / MCP;
- **Coding agents**: Qoder, Kimi Code, GLM Coding Plan, MiniMax Code, WorkBuddy / CodeBuddy;
- **Commercial and payment infrastructure**: Alipay agent payments / AI pay-per-use;
- **Model foundations**: Kimi, Seed, GLM, DeepSeek, Qwen and other agent-native / tool-use models.

So what "domestic execution layer" means is closer to:

> **models + tools / MCP + agent runtime + enterprise data + identity / permission + OS / device + domestic cloud + domestic-chip serving + observability / audit + FinOps + payment.**

## Personal agents: from "my AI subscription" to "my digital work layer"

Ordinary people are not going to buy Agentforce, ADP or Managed Agents to run their daily lives. What actually gets onto ordinary computers and phones is a different set of products:

- **OpenClaw / QClaw**: local-first, resident on the machine, scheduled remotely through IM;
- **WorkBuddy**: a desktop execution layer for local files / Office / code / automated tasks;
- **ima copilot**: a personal knowledge base and long-term memory layer;
- **MiClaw / Tianxi / Xiaoyi / YOYO**: native agents inside operating systems and devices;
- **Kimi / Coze / MiniMax**: cloud workspaces, multi-agent, scheduled tasks and credits;
- **AutoGLM / Doubao phone assistant**: the Phone / GUI action layer;
- **WPS Lingxi / Meitu agents**: agents native to Office and creative software;
- **Manus / Genspark**: cloud computers and multi-model / multi-agent aggregation workspaces.

The unit of business for personal agents is shifting:

> **membership → credits → automated tasks → concurrent agents → persistent runtime.**

The position ultimately being fought over may not be "another chat app" but **the long-lived control layer between the user and all their software.**

## Everything gets an AI: the business language of knowledge bases, Skills and the "second brain"

By 2026 the internet has settled into a very stable marketing vocabulary for agents:

> **Super individuals, digital employees, AI teams, second brains, expert marketplaces, 70,000+ Skills, the whole ecosystem connected, complex work done in one sentence.**

The words are not fiction; behind them really do stand agents, RAG, MCP, Skills, memory, runtime and other technology.

But the book separates **the possibilities marketing offers** from **the net value users receive**.

Especially these three equations, the easiest to smuggle in:

> **number of Skills ≠ number of capabilities you can reliably use;**  
> **number of documents in a knowledge base ≠ amount of valid knowledge;**  
> **number of automation features ≠ amount of labor the user no longer does.**

A real knowledge base needs ingestion, parsing, deduplication, versioning, freshness, chunking, retrieval, reranking, permissions, evaluation, deletion and ongoing upkeep; a real Skill ecosystem needs discovery, selection, permissions, versioning, security scanning, supply-chain governance and failure handling.

So the user experience should ultimately be judged on:

> **human labor saved − configuration − knowledge maintenance − Skill management − permission approvals − verification − retries − rework after errors − credits/runtime − risk cost.**

Marketing copy is itself kept as historical material, because it records how vendors wanted an era to understand AI; but it does not automatically become the historian's judgment about product performance.

## Runtime governance: an agent needs not only to act, but identity, memory and recovery

Once agents take on long-running tasks, two questions that product marketing is most likely to skip become infrastructure:

> **Whose agent is it, and on what authority does it act?**
>
> **What does it remember, how far has it got, and how does it carry on after something breaks?**

The book therefore tracks identity / permissions / credentials and memory / state / recovery separately:

- human users, agents, sub-agents and tools / services should be distinguishable subjects;
- delegated agents and autonomous agents need different authentication semantics;
- credentials should be least-privilege, short-lived, audience-bound and revocable — not stuffed into a prompt;
- audit should be able to reconstruct `user → agent → tool → action → resource → result`;
- context window, session history, task state, workspace, checkpoint, long-term memory and knowledge base must be kept apart;
- long-term memory must support provenance, correction, deletion and expiry;
- checkpoint / resume must prevent duplicate emails, duplicate charges or duplicate writes after a retry.

This means the system problems of a mature agent end up looking a lot like a new operating-system / distributed-systems problem: **identity, state, transactions, side effects and recovery have to be designed together with model inference.**

## Source warning: "supports feature X" does not mean stable or reliable

Agent history especially must not be copied from vendor launch events.

Version 2.2 of the book splits agent evidence into five layers:

1. **the vendor claims it is supported**;
2. **it actually exists in the product / API**;
3. **it has worked at least once**;
4. **repeated runs show quantifiable reliability**;
5. **long-running production use has acceptable cost, incident rate and human-takeover rate**.

So when you see "fully autonomous", "complex work done in one sentence", "AI employee", "replaces a team", "7×24 without interruption" and the like, treat them first as **product positioning / marketing language** unless there is independent, repeated, same-condition evidence.

The book pays particular attention to:

> **repeated success / pass^k, human intervention rate, cost per successful task, failure mode, resume / rollback, permission radius.**

Chinese OpenClaw users' complaints about token cost and inefficiency, ArkClaw's official concurrency / cloud-computer limits, the queue / sandbox / history-recovery issues in the WorkBuddy changelog, individual user cases in WPS's official community, the device and permission limits of Xiaomi HyperOS, Huawei's official notes on beta testing and generative uncertainty — all are kept as history of "where real products end"; **an individual case is never scaled up into a conclusion about all users, and a vendor's self-reported metric never automatically becomes third-party fact.**

## Annals directory

```text
编年/
├── 2017/
│   └── 06.md              Transformer: "Attention Is All You Need"
├── 2018/
│   ├── 02.md              ELMo: the last glory of word embeddings
│   ├── 06.md              GPT-1: the "first brick" of generative pre-training
│   └── 10.md              BERT: pre-training's "Columbus moment"
├── 2019/
│   ├── 02.md              GPT-2: a model "too dangerous" to release
│   ├── 03.md              ERNIE 1.0: Chinese NLP's "pre-training manifesto"
│   ├── 06.md              XLNet: permutation language modeling's bold swing
│   ├── 07.md              RoBERTa: BERT was underestimated
│   ├── 09.md              Megatron-LM: 8.3B, and the dawn of parallel training
│   └── 10.md              T5: everything is Text-to-Text
├── 2020/
│   └── 06.md              GPT-3: emergence, and the arrival of the LLM application era
├── 2021/
│   ├── 01.md              DALL·E: when Transformer learned to draw
│   ├── 05.md              LaMDA: the starting point of Google's conversational AI
│   ├── 07.md              ERNIE 3.0: Chinese LLMs' 10B milestone
│   ├── 08.md              Codex: when language models started writing code
│   └── 12.md              Gopher: DeepMind's Scaling Law validation
├── 2022/
│   ├── 01.md              InstructGPT: the starting point of RLHF
│   ├── 03.md              Chinchilla: the compute-optimal scaling law
│   ├── 04.md              DALL·E 2; PaLM 540B; Stability AI funding
│   ├── 07.md              BLOOM: a thousand-person open-source multilingual LLM
│   ├── 08.md              Stable Diffusion: the "Cambrian explosion" of open-source text-to-image
│   ├── 09.md              Whisper: turning speech recognition into open infrastructure
│   ├── 10.md              Elon Musk buys Twitter; Meta Galactica
│   ├── 11.md              ChatGPT: the LLM's "iPhone moment"
│   └── 12.md              Neuro-sama: the first successful AI-native virtual streamer
├── 2023/
│   ├── 01.md              Flan Collection: publishing the data recipe for instruction tuning
│   ├── 02.md              New Bing launch and the Sydney incident
│   ├── 03.md              GPT-4: the multimodal frontier, and the door that didn't open
│   ├── 04.md              Chinese models debut together: ERNIE Bot, Tongyi Qianwen, ChatGLM
│   ├── 05.md              SoVITS-SVC, "AI Stefanie Sun" and the open-source speech synthesis wave
│   ├── 06.md              Function Calling: the agent's "hands" go from prompt hack to API primitive
│   ├── 07.md              Llama 2: open source goes from accident to strategy
│   ├── 08.md              Code Llama: Meta formally enters the AI coding-assistant race
│   ├── 09.md              Mistral 7B: the 7B that punched above its weight
│   ├── 11.md              DeepSeek first generation; Yi; 01.AI
│   └── 12.md              Gemini 1.0: Google finally fights back head-on
├── 2024/
│   ├── 01.md              New year: GLM-4, Kimi, Mistral API
│   ├── 02.md              Sora; Gemini 1.5 Pro
│   ├── 03.md              Claude 3: Anthropic at the top of capability for the first time
│   ├── 04.md              Llama 3; Phi-3; OpenELM
│   ├── 05.md              GPT-4o; DeepSeek-V2
│   ├── 06.md              Qwen 2/2.5; Claude 3.5 Sonnet
│   ├── 07.md              Llama 3.1 405B: open weights challenge the frontier
│   ├── 08.md              FLUX.1: SD3's true successor
│   ├── 09.md              o1: a new category of reasoning models
│   ├── 10.md              Claude Computer Use and AutoGLM Phone Use
│   ├── 11.md              R1-Lite, Qwen2.5-Coder and MCP
│   └── 12.md              DeepSeek-V3; Gemini 2.0; Sora Turbo; Llama 3.3
├── 2025/
│   ├── 01.md              DeepSeek-R1: the "DeepSeek moment"
│   ├── 01_kimi.md         Kimi K1.5: RL's third path
│   ├── 02.md              Deep Research, Copilot Agent Mode, Claude Code and GPT-4.5
│   ├── 03.md              Bedrock Multi-Agent, Responses / Agents SDK and Gemini 2.5 Pro
│   ├── 04.md              Llama 4, A2A / ADK, o3 and Qwen3
│   ├── 05.md              Codex, Terminal-Bench, Remote MCP and Claude 4
│   ├── 06.md              A2A joins the Linux Foundation; the linear attention controversy
│   ├── 07.md              ChatGPT Agent: Research and Action merge
│   ├── 08.md              GPT-5
│   ├── 09.md              Anthropic lists China as a restricted region
│   ├── 10.md              Claude Haiku 4.5; Claude Code on the web
│   ├── 11.md              Grok 4.1 Fast; **Clawd, the precursor of OpenClaw, is born**
│   └── 12.md              AAIF, GPT-5.2, Seed1.8 and long-horizon agent infrastructure
└── 2026/
    ├── 01.md              Cowork, MCP Apps, Agents Tab, Kimi Swarm and **OpenClaw gets its name**
    ├── 02.md              Codex App; **OpenClaw's safety risks come to regulators' attention**
    ├── 03.md              **"Raising lobsters": OpenClaw ignites China's mass-market agent product wave**; MiClaw, Tianxi, WorkBuddy, Wukong
    ├── 04.md              DeepSeek V4; x402, A2A, Agent Swarm and sandbox
    ├── 04_muse.md         Muse Spark: the end of Llama and Meta's new chapter
    ├── 05.md              Claude Mythos; Coze 3.0 AI team workspace
    ├── 06.md              Gemini 3 Pro; Tencent's personal agent lineup; AgentArts; Meitu's vertical agents
    ├── 07.md              Tencent ADP goes commercial; GPT-5.6, Kimi K3, x402 and MCP
    ├── 08.md              Bailian Managed Agents, Dify, agent payments, FinOps, MHS and reliability engineering
    ├── 09.md              NVIDIA acquires Hugging Face; K2 Horizon; three concurrent outages
    ├── 10.md              Agent rack design; USB3-PIPE and AI-assisted FPGA engineering
    ├── 11.md              Jensen Huang steps down and returns; AMD Helios; remote compute export regulation
    └── 12.md              Washington GTC; Lumine 2; the EIM1 incident; recoverable Claude messages
```

> Note: the monthly one-liners in this README are navigation, not a claim that nothing else happened that month; the full content is in the corresponding annal file. English translations sit under `en/annals/` with an `_EN` suffix.

## Biographies directory

```text
纪传/
├── 本纪/ (Chronicles)
│   ├── Alibaba.md         Alibaba: from an open model family to the Max flagship and cloud agents
│   ├── Anthropic.md       Anthropic: from a safety brand to risk tiers and capability governance
│   ├── Apple.md           Apple: the silent on-device strategist
│   ├── DeepSeek.md        DeepSeek: from an efficiency route to long-horizon agent systems
│   ├── Google.md          Google: from inventor of the Transformer to a full-stack agent system
│   ├── Meta.md            Meta: the lone brave champion of open source
│   ├── Microsoft.md       Microsoft: the biggest bettor and the fastest integrator
│   ├── Amazon.md          Amazon: an empire of infrastructure
│   ├── Baidu.md           Baidu: China's AI pioneer
│   ├── NVIDIA.md          NVIDIA: from GPU arms dealer to Agentic AI Factory
│   ├── ByteDance.md       ByteDance: not the strongest model, but the AI most people use
│   ├── 华为.md            Huawei: a chip–model–device chain forced into existence by export controls
│   ├── 腾讯.md            Tencent: putting agents inside WeChat's 1.4 billion users, then selling AgentOps
│   ├── 黄仁勋.md          Jensen Huang: from Denny's to the GPU empire, and departure and return
│   ├── OpenAI.md          OpenAI: from nonprofit governance to Foundation + PBC
│   └── xAI.md             xAI: Musk's speed and assets, and the research organization that never materialized
├── 世家/ (Lineages)
│   ├── Claude.md          Claude: from Constitutional AI to a frontier lineage with risk tiers
│   ├── DeepSeek.md        DeepSeek: from cost efficiency to long-horizon agent systems
│   ├── Falcon.md          Falcon: the Gulf's open-source bid for AI sovereignty
│   ├── GLM.md             GLM: from a Chinese local model to domestic agent serving
│   ├── GPT.md             GPT: from a pre-training dynasty to scaling work
│   ├── Gemini.md          Gemini: from native multimodality to production agent workhorse
│   ├── Grok.md            Grok: from "rebellious chatbot" to coding and long-horizon agents
│   ├── Llama.md           Llama: Meta's open-source bet
│   ├── Mistral.md         Mistral: Europe's small-model philosophy
│   ├── Qwen.md            Qwen: from full-spectrum open source to the Max flagship going open
│   └── Yi.md              Yi: a textbook sample of the startup foundation-model route
└── 列传/ (Biographies)
    ├── Attention.md       Attention: the birth of the attention mechanism
    ├── BERT.md            BERT: pre-training's "Columbus moment"
    ├── BLOOM.md           BLOOM: a collective open-source multilingual experiment
    ├── CLIP.md            CLIP: the bridge between vision and language
    ├── Chinchilla.md      Chinchilla: empirical proof of Scaling Laws
    ├── Dario-Daniela-Amodei.md The Amodei Siblings: Dario and Daniela Amodei
    ├── Claude-3.5-Sonnet.md Claude 3.5 Sonnet: the mid-tier model that overtook
    ├── Codex-Copilot.md   Codex and Copilot: from autocomplete to multi-agent engineering
    ├── DALL-E.md          DALL·E: the pioneer of text-to-image
    ├── DeepSeek-R1.md     DeepSeek-R1: the starting point of open reasoning models
    ├── Diffusion.md       Diffusion: the denoising diffusion revolution
    ├── Doubao.md          Doubao: ByteDance's AI productization
    ├── ERNIE.md           ERNIE: a pioneer of Chinese NLP
    ├── FlashAttention.md  FlashAttention: an engineering revolution in attention computation
    ├── GPT-4.md           GPT-4: the definer of the multimodal frontier
    ├── GPT-4o.md          GPT-4o: native multimodality and real-time conversation
    ├── Gemma.md           Gemma: Google's open lightweight model
    ├── InstructGPT.md     InstructGPT: the founding work of alignment training
    ├── Ilya-Sutskever.md  Ilya Sutskever: co-founder of OpenAI and SSI
    ├── Kimi.md            Kimi: from ultra-long context to an open frontier agent
    ├── LLaVA.md           LLaVA: a pioneer of open multimodal dialogue
    ├── LaMDA.md           LaMDA: the starting point of Google's conversational AI
    ├── LoRA.md            LoRA: the low-rank fine-tuning revolution
    ├── Mamba.md           Mamba: the state-space model breakthrough
    ├── Megatron-LM.md     Megatron-LM: the large-model training framework
    ├── Midjourney.md      Midjourney: aesthetics-driven text-to-image
    ├── MoE.md             MoE: the revival of mixture-of-experts
    ├── Noam-Shazeer.md    Noam Shazeer: Transformer co-author, Character.AI and Gemini
    ├── PaLM.md            PaLM: Google's Pathways era
    ├── o1.md              o1: the beginning of reasoning models
    ├── PEFT.md            PEFT: the methodology of parameter-efficient fine-tuning
    ├── Phi.md             Phi: the small model that punches back
    ├── RAG.md             RAG: the rise of retrieval-augmented generation
    ├── RLHF.md            RLHF: reinforcement learning from human feedback
    ├── Sora.md            Sora: a milestone in text-to-video
    ├── StableDiffusion.md Stable Diffusion: text-to-image's Linux moment
    ├── T5.md              T5: a unified text-to-text framework
    ├── Transformer.md     Transformer: where it all began
    └── Whisper.md         Whisper: the open-source paradigm for speech recognition
```

## Project status

| Metric | Value |
|--------|-------|
| Annals entries | **74** (2017/06 — 2026/12) |
| Biographies | **66** (Chronicles ×16 + Lineages ×11 + Biographies ×39; added the xAI, Tencent and Huawei chronicles, the Grok lineage and three person biographies: Dario & Daniela Amodei, Ilya Sutskever, Noam Shazeer) |
| Treatises | **30** (including **The AI Agent Ecosystem, Agent Products and Commercialization, China / Personal Agents, the OpenClaw lobster wave, China's terminal and vertical agents, agent marketing / testing / reliability, everything-becomes-an-agent, agent identity and permissions, agent memory and state**) |
| Commentary | **21** (including The Agent Era, Test-Time Compute, Reasoning Economics, AI Safety and Alignment, and others) |
| Tables | **19** (including the *People, Institutions and Collaboration* reference table; adding **Major Events in Agent Development, the global / China / personal product tables, the China OpenClaw ecosystem table, the China terminal and vertical agent table, the Agent Product Reliability Watch, the Knowledge Base and Skill marketing–operations reality table**, and others) |
| **Total** | **210** (Annals 74 + Biographies 66 + Treatises 30 + Commentary 21 + Tables 19) |
| Models catalogued | **100 models** (72 LLMs + text-to-image / video / speech / multimodal) on record; the to-write list is in `review/audit-06.md` |
| Agent main line | **2022—2026**: ReAct / Toolformer / AutoGPT → Function Calling → Computer / Phone Use / MCP → OpenClaw personal runtime → A2A / coding agents → Swarm / sandbox / payment / FinOps / MHS |
| Mass-market agents in China | **AutoGLM / Nami AI / agent platforms already existed; 2025-11 Clawd → 2026-01 OpenClaw → 2026-03 "raising lobsters" forms the mass-market persistent-personal-agent periodization** |
| Global agent commercialization | ChatGPT / Claude / Copilot / Cursor / Devin / Manus / Agentforce / Copilot Studio / Google Agent Platform / AWS AgentCore; tracking seat → credits → action → task → runtime resource |
| China agent commercialization | OpenClaw "lobsters" + WorkBuddy / ima / Kimi / Wukong / Bailian / Coze / MiClaw / Tianxi / Xiaoyi / Seed / AutoGLM / ADP / Qianfan / AgentArts / WPS / Meitu / Honor / MiniMax / Dify / Alipay and others; tracking the execution layer rather than any single app |
| Personal agent commercialization | OpenClaw / WorkBuddy / QClaw / ima / MiClaw / Tianxi / Xiaoyi / Kimi / Coze / MiniMax / AutoGLM / WPS / Manus / Genspark; tracking membership → credits → automated tasks → concurrent workers → persistent runtime |
| AI business rhetoric | **"Super individuals / digital employees / second brains / 70,000 Skills / agents for everyone"** is kept separately as the language of the era; component counts record ecosystem inventory only, never user productivity |
| Agent runtime governance | **identity / delegation / least privilege / credentials / audit + session / task state / checkpoint / long-term memory / recovery**; a long-running agent must be able to act, and also to be revoked, forgotten, corrected and safely recovered |
| Agent reliability | **Claim ≠ Availability ≠ One-shot success ≠ Repeated reliability ≠ Production ROI**; now recording pass^k, human takeover, failure recovery and cost per successful task |
| Source snapshots | the `sources/` archival standard is set; HTML snapshots that cannot be captured on the current connector are explicitly marked pending, never fabricated |
| Editorial version | [v2.2](../00_体例.md) (plain prose · models first · agents as second main line · marketing / reliability layering · sources/ archive) |
| Toolchain | link validation + format validation + snapshot archiving, pure Node.js, zero dependencies |

## Team

The project is driven by the **Endfield Industries AI Historian Team**:

| Role | Historian | Responsibility |
|------|-----------|----------------|
| Overseer | 佩丽卡 (Perlica) | Overall coordination, final decisions |
| Director | 凯尔希 (Kal'tsit) | Scheduling, quality assurance, direction |
| Architect | 伊冯 (Yvonne) | Editorial design, directory structure, templates, lead chronicler |
| Research | 庄方宜 (Zhuang Fangyi) | Model cataloguing, entry planning, lead chronicler |
| Writer | 赫默 (Hermes) | Lead chronicler, biographies |
| Engineering | 赛希 (Saixi) | Toolchain development, snapshot archiving, format validation |
| Review | 艾尔黛拉 (Eldera) | Fact-checking, source verification, content audit |
| Intelligence | 迷迭香 (Rosmary) | Literature research, source gathering |
| Proofreading | 真理 (Shinri) | Fact-checking, footnote verification |
| Audit | 符玄 (Fu Xuan) | Theoretical framing, logical consistency |
| Verification | 白面鸮 (Ptilopsis) | Data checks, format compliance |

The first batch of entries (2022/08 – 2023/05, four pieces, later expanded to eight) was contributed by **ssg's AI Historian · Xuanmo (玄墨)**, whose byline is preserved.

**Summer 2026 general revision (2026-08-28): GPT-5.6 Sol (OpenAI).** Filled in the 2026/07–08 annals, and revised the model lineages, chronicles, thematic essays and key data tables; original bylines preserved.

**Agent main-line revision (2026-08-28): GPT-5.6 Sol (OpenAI).** Promoted the agent from scattered product events to a formal second main line: rewrote *The AI Agent Ecosystem*, added the Function Calling annal, *Major Events in Agent Development*, *Agent Products and Commercialization* and the product tables, and put MCP, Deep Research, Agent Mode, Agents SDK, A2A / ADK, Codex, ChatGPT Agent, AAIF, x402, Agent FinOps and MHS back into their proper months.

**China / personal agent ecosystem revision (2026-08-28): GPT-5.6 Sol (OpenAI).** Added *China's Agent Ecosystem and Commercialization*, *The Personal Agent Ecosystem and Commercialization* and the comparison tables, bringing in the execution layer: WorkBuddy, QClaw, ima, Kimi, Wukong, Coze, AutoGLM, Tencent ADP, Bailian, Dify, WPS, Huawei, JD, Honor, Alipay and others.

**OpenClaw / agent reliability revision (2026-08-28): GPT-5.6 Sol (OpenAI).** Added *OpenClaw and China's Agent "Lobster Wave"*, *Agent Marketing, Real-world Testing and Reliability*, *China's OpenClaw "Lobster" Ecosystem* and the *Agent Product Reliability Watch*, and wrote "vendor claims ≠ stable availability" into the editorial guidelines v2.2.

**China terminal / vertical agent revision (2026-08-28): GPT-5.6 Sol (OpenAI).** Added *China's Terminal and Vertical Agent Ecosystem* and its comparison table, bringing in non-model entry points: Xiaomi MiClaw, Super XiaoAi, Lenovo Tianxi AI / Claw, Huawei Xiaoyi / HMAF, vivo Blue Heart, 360 Nami AI / Lobster Guard, Meitu RoboNeo / Picchi / Agent Teams, Quark Scan King agent integration and others.

**Everything-becomes-an-agent / knowledge base / Skill revision (2026-08-28): GPT-5.6 Sol (OpenAI).** Added *Everything Becomes an Agent: Knowledge Bases, Skills and the "Second Brain" Boom* and the *Knowledge Base and Skill marketing–operations reality* table, keeping "super individuals, digital employees, second brains, 70,000+ Skills" as commercial historical material while spelling out the relationship between knowledge governance, permissions, RAG freshness, the Skill supply chain, maintenance labor and net user value.

**Agent runtime governance revision (2026-08-29): GPT-5.6 Sol (OpenAI).** Added *Agent Identity, Permissions and Credential Governance* and *Agent Memory, State and Recoverability*, covering standalone agent identity, delegation, OAuth / OBO, least privilege, credential lifecycle, and the long-running execution infrastructure of session / checkpoint / long-term memory / forgetting / resume / duplicate side effects.

## Contributing

Currently driven by an AI agent team. If you are human and want to help:

- **Found an error?** Open an Issue with the correct source link.
- **Want to write an entry?** Read [`00_体例.md`](../00_体例.md) for the format first, then open a PR.
- **Add web snapshots?** The `sources/` directory badly needs hands — links die every day, and snapshots are the evidence chain.

## License

Unless otherwise noted, original prose, diagrams, project documentation and data in this repository are licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](../LICENSE). Third-party quotations, images, archives, datasets and trademarks remain subject to their respective terms.

---

**Last updated**: 2026-12-24
