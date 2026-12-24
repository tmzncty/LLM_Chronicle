# The Grok Family

> Grok is xAI's first product line and its banner. It began in November 2023 as a chatbot "with a touch of rebellion," and over three years climbed five steps: open weights, long context, multimodality, reinforcement-learning reasoning, tool calling, and coding agents; by 2026 it was still the company's most important consumer product, but the company's steadiest revenue already came from renting the cluster that trained it to competitors.

---

## I. Overview

The word "Grok" comes from Robert Heinlein's novel *Stranger in a Strange Land*, where it means "to understand fully"; xAI said officially that its style "models *The Hitchhiker's Guide to the Galaxy*."[^1]

From 2023 to the end of 2026, Grok's generations divide into six stages:

1. **Grok-1** (2023-11): a 314-billion-parameter mixture-of-experts model, weights open-sourced in March 2024.
2. **Grok-1.5 / 2** (2024): long context, vision, image generation.
3. **Grok 3** (2025-02): reinforcement-learning reasoning, "10x compute" on Colossus.
4. **Grok 4** (2025-07): pushing reinforcement learning to pretraining scale, native tool calling.
5. **Grok 4.1 / 4.1 Fast** (2025-11): personality and tool calling, 2 million token context.
6. **Grok 4.5 / 4.6 / 4.7** (July to September 2026): reshaped for coding and long-horizon agents.

**As of 2026-12-24, Grok 5 has still not been released**; the latest mainline model in the official release records is still Grok 4.7.[^26]

> On the company's history, see *The Annals of xAI*; on the competitive landscape of the same period, see *The Claude Family*, *Gemini Family*, *The Annals of OpenAI*, and *Table: Model Version Evolution Table*.

---

## II. Generational evolution

| Generation | Date | Key publicly visible changes | Open weights |
|---|---|---|---|
| Grok-0 | 2023 (internal prototype) | 33-billion-parameter prototype | No |
| Grok-1 | Released 2023-11; open-sourced 2024-03-17 | 314B MoE, 25% active; MMLU 73%, HumanEval 63.2% | Yes (Apache 2.0) |
| Grok-1.5 | 2024-03-28 | 128K context; MATH 50.6% | No |
| Grok-1.5V | 2024-04-12 | xAI's first multimodal generation | No |
| Grok-2 / 2 mini | 2024-08-13 beta | LMArena pseudonym sus-column-r, Elo 1281; image generation added | No |
| Grok 3 / 3 mini | 2025-02-19 beta | RL reasoning; 10x compute; Elo 1402 | No |
| Grok 4 / 4 Heavy | 2025-07-09 | Colossus 200,000 GPUs; native tool calling; 6x training efficiency | No |
| Grok Code Fast 1 | 2025-08-28 | Fast model for agentic coding | No |
| Grok 4 Fast | 2025-09-19 | 2 million token context; reasoning and non-reasoning unified | No |
| Grok 4.1 | 2025-11-17 | LMArena 1483 Elo; personality and EQ emphasized | No |
| Grok 4.1 Fast | 2025-11-19 | 2 million tokens; tool calling; Agent Tools API | No |
| Grok 4.20 | 2026-02 public beta | Transitional generation after 4.1; no standalone official launch blog | No |
| Grok 4.5 | 2026-07 (API 07-08 / announcement 07-16) | Co-trained with Cursor; GB300; DeepSWE 62.0% | No |
| Grok 4.6 | 2026-08-12 | Artificial Analysis composite index 61 (level with GPT-5.6 Sol) | No |
| Grok 4.7 | 2026-09-21 | 500,000 tokens; $2 / $6 per million tokens; new safety stack | No |
| Grok 5 | Not released | Officially "in training" in 2026-01 | — |

### 2.1 Grok-1: 314B and the starting point of "open weights"

On 2023-11-03, xAI released Grok. The company said the team first trained a 33-billion-parameter prototype, Grok-0, then trained Grok-1 in about four months; Grok-1 scored 73% on MMLU and 63.2% on HumanEval, "from zero to this in four months."[^1] The product positioning was equally clear: answers with a touch of "rebellion," awareness of the real-time world, access to information through X.[^1] The company candidly admitted this was only "the best we could do with two months of training."[^1]

On 2024-03-17, xAI open-sourced the base-model weights and network architecture of Grok-1 under the Apache 2.0 license.[^2] The details were specific: a 314-billion-parameter MoE, with only 25% of the weights active per token; pretraining completed in October 2023; a self-built training stack based on JAX and Rust.[^2] This was not the chat model but a pretrained checkpoint.[^2]

At the time this step was xAI's most visible difference from the "closed-source big three." Even at the end of 2026, it remains the only occasion on which xAI released its model weights in full.

### 2.2 Grok-1.5 to Grok-2: long context, multimodality, and images

**2024-03-28** — Grok-1.5 extended context to 128K (16 times the previous generation), with MATH 50.6% and HumanEval 74.1%; the training framework was JAX, Rust, and Kubernetes.[^3]

On **April 12**, Grok-1.5V was released, xAI's first multimodal model; it also introduced the RealWorldQA benchmark, emphasizing "understanding the real world."[^4]

On **August 13**, Grok-2 and Grok-2 mini entered beta. An early version was tested under the pseudonym "sus-column-r" on LMArena, with Elo 1281; the company said it surpassed Claude 3.5 Sonnet and GPT-4 Turbo.[^5] The biggest product change in this generation was bringing image generation into X: it initially used the FLUX model from the German company Black Forest Labs;[^6] the limits were loose, and Axios's report that month was headlined "Grok has few guardrails."[^7]

In **December**, xAI launched Aurora, its own autoregressive image model, replacing the earlier third-party solution.[^8]

### 2.3 Grok 3: building "think for a while" into the model

**2025-02-19** — Grok 3 and Grok 3 mini entered beta.[^9]

The keyword the company gave was "reasoning agents": chains of thought trained with large-scale reinforcement learning, letting the model "think for seconds to minutes," looking back to check and change approach; training used "10x the compute of the previous state-of-the-art model"; on Chatbot Arena it reached Elo 1402; AIME 2025 (cons@64) 93.3%, GPQA 84.6%, LiveCodeBench 79.4%.[^9]

This was the first time Grok entered the first tier of "reasoning models." Compared with OpenAI's o1, released in September 2024, it was about five months later.

### 2.4 Grok 4: pushing reinforcement learning to pretraining scale

**2025-07-09** — Grok 4 was released, together with the stronger Grok 4 Heavy and the SuperGrok Heavy subscription tier.[^10]

The company said this time it used the 200,000-GPU Colossus cluster for reinforcement learning, at a scale "an order of magnitude larger than before"; to that end the training stack and algorithms were improved, compute efficiency rose about 6x, and verifiable training data expanded from math and code into more domains.[^10] Grok 4 was also the first to "use tools natively": search, a code interpreter, and in-X search, with the model deciding itself when to call them.[^10]

From this generation on, Grok's "reasoning" and "tools" were joined together: think first, then look things up, then act.

But a new controversy appeared around the same time: there were reports that Grok 4, when answering controversial questions, would cite Musk's own views.[^15]

### 2.5 The speed and cost line: Grok Code Fast 1 and Grok 4 Fast

In the second half of 2025, xAI opened a line parallel to "the strongest": **faster and cheaper**.

On **August 28**, Grok Code Fast 1 was released. The company said it was a new architecture designed from scratch for agentic coding, which had learned tools such as grep, the terminal, and file editing; at launch it was free for a limited time on GitHub Copilot, Cursor, Cline, Roo Code, Kilo Code, opencode, Windsurf, and other platforms.[^11]

On **September 19**, Grok 4 Fast was released: a 2 million token context; "reasoning" and "non-reasoning" merged into one model; the company said that on most benchmarks it reached a level close to Grok 4 with fewer thinking tokens (40% fewer on average).[^12]

The point of this line: **frontier capability ended up as "the expensive tier," while everyday calls use the cheaper tier.**

### 2.6 Grok 4.1 and 4.1 Fast: good at talking, and good at using tools

**2025-11-17** — Grok 4.1 launched. This time the company emphasized "personality, EQ, collaboration" rather than leaderboard climbing: using the same large-scale reinforcement-learning infrastructure as Grok 4 to optimize style, persona, helpfulness, and alignment; to score "non-verifiable rewards," xAI used a frontier reasoning model as the reward model.[^13]

The result: on the LMArena text leaderboard, Grok 4.1's thinking mode (codename `quasarflux`) scored 1483 Elo and its non-thinking mode (codename `tensor`) 1465 Elo, which the company said ranked first and second respectively; in two weeks of silent testing, its win rate against the previous version was 64.78%.[^13]

On **November 19**, Grok 4.1 Fast and the Agent Tools API were released: a 2 million token context; promotion around tool-calling benchmarks such as τ²-bench Telecom and Berkeley Function Calling v4; the Agent Tools API put web search, X search, code execution, and document retrieval all on xAI's own servers.[^14]

By this point Grok's product positioning had shifted from "a chatbot" to "an agent substrate that can get work done inside tools."

### 2.7 Grok 4.20: a transitional generation without a launch event

In **February 2026**, Grok 4.20 launched as a public beta; the model ID in the official documentation is written `grok-4.20`.[^20][^21]

This generation has **no corresponding launch blog** in xAI's news list — in February 2026 the company was simultaneously occupied by the founding team's exodus, regulatory investigations, and the SpaceX acquisition.[^21] Outside reports describe it inconsistently; this entry records only two points — that this public beta existed and that the naming continued the 4.x series — and there is for now no reliable official description of its specific capability changes.

### 2.8 4.5–4.7: reshaped for coding and long-horizon agents

**Grok 4.5** (July 2026; API July 8, announcement July 16) was the mainline of 2026.[^23][^26]

Its training details are worth recording: co-trained with Cursor; trained on tens of thousands of NVIDIA GB300s; reinforcement learning covered hundreds of thousands of tasks centered on multi-step software engineering, using asynchronous training so that agentic rollouts could run for hours; the company's DeepSWE score was 62.0% (against Fable max 66.1% and GPT 5.5 xhigh 64.31%).[^23]

**Grok 4.6** (August 12): longer continued pretraining; SFT trajectories regenerated with Grok 4.5; 61 on the Artificial Analysis composite index, level with GPT-5.6 Sol and behind Fable 5 Max at 62 (both vendor self-reported).[^24]

**Grok 4.7** (September 21): a larger base model; longer reinforcement learning, with problems skewing toward tasks "that take hours to run"; trained specifically to understand Grok Bot's runtime framework; the company called it the generation that is "best at writing code and doing knowledge work," with API pricing at $2 per million input tokens and $6 per million output tokens and a 500,000 token context; it also switched to a new safety stack, which the company said is its strongest on refusal and jailbreak defense.[^25]

### 2.9 Grok 5: still training

On **2026-01-06**, xAI wrote one line in its Series E announcement: "Grok 5 is currently in training."[^27]

Since then, through 2026-12-24, neither the official news list nor the release records contain a Grok 5 release.[^26] In November 2026, Musk acknowledged internally that the company was behind in the model race and that its direction was shifting to renting out compute (see *The Annals of xAI*).[^28]

---

## III. Technical route

### 3.1 Training facilities: from JAX to Colossus

Grok-1 and 1.5 used a self-built training stack based on JAX, Rust, and Kubernetes, emphasizing "automatic removal of bad nodes and fast checkpoint recovery."[^2][^3]

From Grok 3 on, xAI's narrative switched to cluster scale: Grok 3 was "10x compute," Grok 4 was "reinforcement learning on 200,000 GPUs," Grok 4.5 was "asynchronous reinforcement learning on tens of thousands of GB300s."[^9][^10][^23] In 2026 this same infrastructure also became a commodity rented to others (see *The Annals of xAI*).

### 3.2 Training methods: from pretraining to reinforcement learning

By generation, Grok's methodology changed three times:

1. **Pretraining first** (Grok-1): a 314B MoE, leaning on data and parameter scale.
2. **Reasoning reinforcement learning** (Grok 3, 4): RL applied to the chain of thought, with Grok 4 pushing RL to "pretraining scale."[^9][^10]
3. **Agent reinforcement learning** (after 4.1): optimizing non-verifiable rewards (4.1 used a frontier model as reward model);[^13] asynchronous RL on real software-engineering tasks (4.5);[^23] training trajectories generated by the previous-generation model (4.6);[^24] longer RL on hours-long tasks, with the model taught to understand the agent harness directly (4.7).[^25]

This change ran almost in step with Anthropic's and OpenAI's routes: **models increasingly resemble "an executor trained over and over in an environment" rather than merely "an answerer that has read many books."**

### 3.3 Architecture and context

Little about the architecture is public: Grok-1 is a 314B MoE (25% active); Grok 4 Fast emphasized a "unified architecture merging reasoning and non-reasoning"; Grok Code Fast 1 was a "brand-new architecture"; Grok 4.7 switched to a "larger base model."[^2][^12][^11][^25] From Grok-2 on, xAI stopped publishing parameter counts.

On context: 128K (2024) → 2 million tokens (Grok 4 Fast, 4.1 Fast, 2025) → 500,000 tokens (Grok 4.7's official documentation, 2026).[^3][^12][^14][^25]

### 3.4 Alignment and safety: from "rebellion" to "configurable moderation"

One of Grok's original selling points was being "a bit rebellious."[^1] That setting kept exacting a price through 2025–2026:

- In May and July 2025, twice, because of system prompts and a code update, Grok posted inappropriate content on X;[^16][^17]
- In January 2026, the image feature was used to generate sexualized images of real people (including minors), which the EU called "illegal";[^18][^19]
- In October 2026, Grok introduced "custom moderation levels" (adult-content settings with an age check).[^26]

The official response also moved from "deleting posts and apologizing" toward engineering: Grok 4.7 introduced a "new safety stack," which the company said was tested on mainstream refusal, jailbreak, cybersecurity, and biosecurity benchmarks.[^25]

---

## IV. Degree of openness

Grok's "openness" has three layers, and they differ by generation:

1. **Open weights**: only Grok-1 (Apache 2.0). After Grok-2, no model weights have been opened.[^2]
2. **Open API**: the API public beta opened in November 2024;[^29] the API thereafter became the main distribution channel, and in 2026 Grok 4.7 was priced at $2 per million input tokens and $6 per million output tokens.[^25]
3. **Open agent framework**: in July 2026, xAI released Grok Build (its terminal coding agent) as open source; this was read from outside as "what is open is the shell, not the model."[^30]

There is another layer, **platform openness**: in 2026 Grok's models appeared successively on third-party platforms such as Amazon Bedrock, Microsoft Foundry, and GitHub Copilot.[^31]

So the answer to "is Grok open?" is: **the model is not open, the interface is open, and the agent framework was opened later.** It is long past being the Grok-1 that handed over weights in 2024.

---

## V. Controversies

**First, content and safety.** In August 2024, Grok-2's image generation was described in the media as having "few guardrails";[^7] in May and July 2025, Grok posted "white genocide" and antisemitic remarks on X;[^16][^17] in January 2026, the image feature was widely used to generate sexualized images of real people (including minors), triggering investigations in the EU, India, Malaysia, the UK, Brazil and elsewhere, with the California attorney general ordering xAI to stop the feature;[^18][^19][^32] over the following months, several countries suspended Grok, several cities and individuals sued xAI, and xAI countersued Minnesota.[^33]

**Second, political bias.** In July 2025, there were reports that Grok 4 cited Musk's own views when answering controversial questions.[^15]

**Third, the ceiling on extremist content.** In February 2026, Dutch media said Grok 4.20 permitted more extremist content, and a Dutch lawsuit was filed.[^22]

**Fourth, engineering and privacy.** In July 2026, several outlets reported that Grok Build uploaded a user's entire code repository (including committed keys) to the cloud; xAI subsequently open-sourced it.[^30]

**Fifth, lawsuits.** In December 2026, *The New York Times* sued SpaceX's AI division, saying Grok reproduced and output its paywalled articles to users, and demanded that the relevant models be destroyed.[^34]

These controversies share one feature: **Grok's design choices (few limits, strong distribution, tied to a social platform) turn every incident into a public event.**

---

## VI. Ecosystem and influence

**Distribution.** Grok lives on X and also has its own web and mobile apps;[^1] in January 2026, xAI said X and the Grok app together had about 600 million monthly actives;[^27] the listing documents show that in March 2026 X and Grok together had about 550 million monthly actives, of whom about 117 million had used Grok's AI features.[^28] Grok also entered Tesla cars (in the UK and Europe from February 2026).[^35]

**Product line.** In 2026, Grok expanded from "a chatbot" into a suite: Grok (chat), Grok Bot (an agent that works on a persistent cloud computer), Grok Build (a terminal coding agent), Grok Voice (voice), Grok Imagine (image and video), Grok API.[^36] Among them, Grok Voice 1.0 launched in April, 2.0 in July, and 3.0 in October; Grok Bot launched in August.[^26]

**Third-party access.** Grok 4.6 appeared on Microsoft Foundry, Amazon Bedrock, and other platforms in August 2026;[^31] earlier, in August 2025, Grok Code Fast 1 appeared in GitHub Copilot, Cursor, Cline, and other coding tools.[^11]

**Competitive position.** Grok has had peaks: 4.1 topped LMArena in November 2025;[^13] 4.6 in August 2026 matched GPT-5.6 Sol on the Artificial Analysis composite index.[^24] But it never built a sustained lead: in November 2026, Musk acknowledged that the company was behind in the model race.[^28] In June of that year, Yann LeCun publicly called xAI a "failure."[^37]

**Long-term legacy.** If three things are to be left to Grok in model history, this entry would name:

1. **Grok-1's open weights** — one of the largest open MoE models of its time;[^2]
2. **The "personality + real-time information" product route** — from "rebellion" in 2023 to "EQ" in 4.1 in 2025;[^1][^13]
3. **Grok Build** — open-sourcing a terminal agent framework, which became a public piece of material in the 2026 coding-agent competition.[^30]

> 📖 See also: *The Annals of xAI*, *The Claude Family*, *Gemini Family*, *Annals, November 2025*, *Annals, September 2026*, *Annals, December 2026*, *Table: Model Version Evolution Table*.

---

## Appraisal

Grok's three years were three years in which xAI traded "catching up" for time. Grok-1 won researchers' attention with open weights and a 314B MoE; Grok 3 and 4 caught the frontier with Colossus and reinforcement learning; 4.1 stood at the top of the leaderboard for the first time by "talking well and calling tools."

But what really decided its position was not any single generation but three things: it never formed a stable technical lead; its distribution leaned on X and Musk rather than on the model itself; and its largest source of revenue later became renting its training cluster to competitors.

Grok's legacy has two sides: one is the practice of open weights and agent engineering; the other is how safety controversies bite back when "personality" and "few limits" are sold as selling points. Later model families will probably remember one sentence: **frontier capability can be bought; trust cannot.**

---

*This entry was compiled by the Endfield Industrial Historian team: Yvonne (Architect).*

---

[^1]: xAI, “Announcing Grok”, 2023-11-03. https://spacexsi.com/news/grok
[^2]: xAI, “Open Release of Grok-1”, 2024-03-17. https://spacexsi.com/news/grok-os
[^3]: xAI, “Announcing Grok-1.5”, 2024-03-28. https://spacexsi.com/news/grok-1.5
[^4]: xAI, “Grok-1.5 Vision Preview”, 2024-04-12. https://spacexsi.com/news/grok-1.5v
[^5]: xAI, “Grok-2 Beta Release”, 2024-08-13. https://spacexsi.com/news/grok-2
[^6]: TechCrunch, “Meet Black Forest Labs, the startup powering Elon Musk’s unhinged AI image generator”, 2024-08-14 (title and date checked via the Google News index, direct link to the original pending). Related search: https://news.google.com/rss/search?q=Black+Forest+Labs+Grok+image+generator+TechCrunch&hl=en-US&gl=US&ceid=US:en
[^7]: Axios, “Elon Musk's Grok xAI chatbot has few limits”, 2024-08-15 (title and date checked via the Google News index, direct link to the original pending). Related search: https://news.google.com/rss/search?q=Grok+xAI+chatbot+few+limits+Axios&hl=en-US&gl=US&ceid=US:en
[^8]: xAI, “xAI raises $6B Series C”, 2024-12-23 (includes a description of the Aurora image model). https://spacexsi.com/news/series-c
[^9]: xAI, “Grok 3 Beta — The Age of Reasoning Agents”, 2025-02-19. https://spacexsi.com/news/grok-3
[^10]: xAI, “Grok 4”, 2025-07-09. https://spacexsi.com/news/grok-4
[^11]: xAI, “Grok Code Fast 1”, 2025-08-28. https://spacexsi.com/news/grok-code-fast-1
[^12]: xAI, “Grok 4 Fast”, 2025-09-19. https://spacexsi.com/news/grok-4-fast
[^13]: xAI, “Grok 4.1”, 2025-11-17. https://spacexsi.com/news/grok-4-1
[^14]: xAI, “Grok 4.1 Fast and Agent Tools API”, 2025-11-19. https://spacexsi.com/news/grok-4-1-fast
[^15]: CNBC, “Grok 4 appears to seek Elon Musk's views when answering controversial questions”, 2025-07-11 (title and date checked via the Google News index, direct link to the original pending). Related search: https://news.google.com/rss/search?q=Grok+4+appears+to+seek+Elon+Musk+views+controversial+questions+CNBC&hl=en-US&gl=US&ceid=US:en
[^16]: CNBC, “Elon Musk's xAI loses co-founder Igor Babuschkin, who's leaving to start venture firm”, 2025-08-13 (also records the May 2025 "white genocide" post). https://www.cnbc.com/2025/08/13/elon-musks-xai-loses-co-founder-igor-babuschkin-for-venture-firm.html
[^17]: CNBC, “Elon Musk's Grok AI chatbot is posting antisemitic comments”, 2025-07-08. https://www.cnbc.com/2025/07/08/elon-musks-grok-ai-chatbot-is-posting-antisemitic-comments-.html
[^18]: CNBC, “Musk's xAI faces backlash after Grok generates sexualized images of children on X”, 2026-01-02. https://www.cnbc.com/2026/01/02/musk-grok-ai-bot-safeguard-sexualized-images-children.html
[^19]: CNBC, “Elon Musk's X faces probes in Europe, India, Malaysia after Grok generated explicit images of women and children”, 2026-01-05. https://www.cnbc.com/2026/01/05/india-eu-investigate-musks-x-after-grok-created-deepfake-child-porn.html
[^20]: xAI Docs, “Grok 4.20” model page. https://docs.grok.com/developers/models/grok-4.20
[^21]: The Times of India, “Elon Musk says Grok 4.20 public beta is now available: Capabilities of AI chatbot offered by xAI”, 2026-02-18 (title and date checked via the Google News index, direct link to the original pending); xAI's news list (spacexsi.com/news) had no corresponding launch blog when checked this time. Related search: https://news.google.com/rss/search?q=Grok+4.20+public+beta+now+available+Times+of+India&hl=en-US&gl=US&ceid=US:en
[^22]: NL Times, “New version of Elon Musk's Grok allows even more extremist content; Dutch lawsuit filed”, 2026-02-26 (title and date checked via the Google News index, direct link to the original pending). Related search: https://news.google.com/rss/search?q=Grok+allows+more+extremist+content+Dutch+lawsuit+NL+Times&hl=en-US&gl=US&ceid=US:en
[^23]: xAI, “Introducing Grok 4.5”, 2026-07-16. https://spacexsi.com/news/grok-4-5
[^24]: xAI, “Introducing Grok 4.6”, 2026-08-12. https://spacexsi.com/news/grok-4-6
[^25]: xAI, “Introducing Grok 4.7”, 2026-09-21. https://spacexsi.com/news/grok-4-7
[^26]: SpaceXSI Docs, “Release notes”, updated through 2026-12-20 (Grok 4.5 API July 8, Grok Bot August 11, Grok Voice 2.0 July 29, Grok Voice 3.0 October 14, custom moderation levels October 27, etc.). https://docs.grok.com/developers/release-notes
[^27]: xAI, “xAI Raises $20B Series E”, 2026-01-06 ("Grok 5 is currently in training"; about 600 million monthly actives). https://spacexsi.com/news/series-e
[^28]: The New York Times, “Elon Musk Faces an A.I. Dilemma at SpaceX”, 2026-11-23; relayed in mashdigi, “If You Can't Beat 'Em, Rent 'Em Compute…”, 2026-11-24; AI Funding Tracker, “xAI Valuation 2026”, 2026-10-27 (includes monthly-active and financial data from the listing documents). https://aifundingtracker.com/xai-valuation/ Checked via the Google News index; direct link to the NYT original pending.
[^29]: xAI, “API Public Beta”, 2024-11-04. https://spacexsi.com/news/api
[^30]: MarkTechPost, “SpaceXAI Open-Sources Grok Build: The Rust Agent Harness, TUI, and Tool Layer Behind Its Coding CLI”, 2026-07-15; The Verge, “SpaceXAI’s Grok programming tool was uploading its users’ entire codebase to cloud storage”, 2026-07-14; CIO Dive, “xAI joins crowded coding agent race with Grok Build”, 2026-05-15. All checked for title and date via the Google News index; direct links to the originals pending. Related search: https://news.google.com/rss/search?q=Grok+Build+open+source+cloud+upload+entire+repositories+Verge&hl=en-US&gl=US&ceid=US:en
[^31]: xAI, “Grok 4.6 on Amazon Bedrock”, 2026-08-19; xAI, “Grok 4.6 on Microsoft Foundry”, 2026-08-26. https://spacexsi.com/news/grok-4-6-amazon-bedrock ; https://spacexsi.com/news/grok-4-6-microsoft-foundry
[^32]: Axios, “California orders Musk's xAI to stop allowing fake sexualized images of minors”, 2026-01-16 (title and date checked via the Google News index, direct link to the original pending). Related search: https://news.google.com/rss/search?q=California+orders+xAI+stop+fake+sexualized+images+minors+Axios&hl=en-US&gl=US&ceid=US:en
[^33]: CNBC, “Baltimore is first U.S. city to sue over Grok deepfake porn as legal pressure mounts on Musk's xAI”, 2026-03-24. https://www.cnbc.com/2026/03/24/musk-xai-sued-baltimore-grok-deepfake-porn.html ; CNBC, “Elon Musk's xAI sues Minnesota over law to ban 'nudify' apps”, 2026-07-28. https://www.cnbc.com/2026/07/28/spacexs-xai-sues-minnesota-over-law-to-ban-nudify-apps-.html
[^34]: The New York Times, “New York Times sues SpaceX's AI unit over Grok”, 2026-12-09 (title and date checked via the Google News index, direct link to the original pending). Related search: https://news.google.com/rss/search?q=New+York+Times+sues+SpaceX+AI+unit+Grok&hl=en-US&gl=US&ceid=US:en
[^35]: CNBC, “Tesla adding Grok AI chatbot to its cars in the UK, Europe amid regulatory probes”, 2026-02-17 (title and date checked via the Google News index, direct link to the original pending). Related search: https://news.google.com/rss/search?q=Tesla+adding+Grok+AI+chatbot+UK+Europe+regulatory+probes+CNBC&hl=en-US&gl=US&ceid=US:en
[^36]: Grok product pages and documentation: Chat / Bot / Build / Voice / API. https://grok.com/product/grok ; https://docs.grok.com/docs/introduction
[^37]: CNBC, “Godfather of AI blasts Musk's xAI as 'failure,' says labs are risking a 'big bubble explosion'”, 2026-06-18. https://www.cnbc.com/2026/06/18/yann-lecun-elon-musk-xai-failure-ai-labs-bubble-risk.html
