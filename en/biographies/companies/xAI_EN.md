# The Annals of xAI

> xAI is the AI company Elon Musk set up in July 2023. On the speed and assets of the Musk system it climbed to a $250 billion valuation in two and a half years; in February 2026 SpaceX bought the whole company, and in October it was renamed again, to SpaceXSI. What it left behind most concretely is the Colossus cluster in Memphis, and a model family that has never stopped being argued about: Grok.

---

## I. Overview

xAI's history is only a little over three years, but it divides clearly into four phases:

1. **2023: birth.** Musk and 11 others built the team from nothing, and released Grok at the end of the year.
2. **2024: catching up.** Open-sourcing Grok-1, adding long context and multimodality, building a 100,000-GPU cluster in Memphis, raising two $6 billion rounds.
3. **2025: reaching the first tier.** Taking in X, launching Grok 3 and Grok 4; but May and July brought two speech incidents back to back.
4. **2026: merged into SpaceX, the founding team disperses.** Acquired in February; all 11 co-founders left over the course of a year; the company went from "a lab challenging OpenAI" to "a company selling compute plus a Grok product line."

One sentence: **xAI proved Musk could build a frontier lab very fast; it did not prove that this speed could hold up a research organization.**

A note on names: from 2023 to early 2026 the company was called xAI; after it was merged into SpaceX in February 2026, the media mostly called its AI division SpaceXAI; in October 2026 Musk renamed it again, to SpaceXSI (SpaceX Super Intelligence).[^38] This entry calls it xAI before February 2026, and "SpaceX's AI division (SpaceXAI / SpaceXSI)" after.

> Related entries: on xAI's entanglement with OpenAI, see *The Annals of OpenAI*; on its clusters and the compute expansion of the same period, see *Treatise: The Compute Shift* and *Treatise: AI Infrastructure and Chips*; on funding and valuation, see *Table: Major Funding and Valuation Table*; on the models themselves, see *The Grok Family*.

---

## II. 2023: growing out of the crack in OpenAI

**March 2023** — xAI was registered in Nevada as a public benefit corporation. This step was not immediately disclosed to Tesla shareholders; in 2024 the company gave up the public benefit corporation status and the commitments that came with it.[^2]

**2023-07-12** — xAI made its formal debut, with a single slogan: "understand the true nature of the universe."[^1]

According to CNBC's later retrospective, Musk founded xAI with 11 other people — 12 founding members in all.[^3] They came from DeepMind, OpenAI, Google Research, Microsoft Research, Twitter, and Tesla, and had worked on AlphaCode, GPT-3.5, GPT-4, and other projects.[^1] The adviser was Dan Hendrycks, executive director of the Center for AI Safety.[^1] Co-founder Greg Yang said the company would study "the mathematics of deep learning" and build a "theory of everything" for large neural networks.[^1]

The names of founding members that have appeared in public reports are: Igor Babuschkin, Greg Yang, Tony Wu (吴宇怀), Jimmy Ba, Toby Pohlen, Christian Szegedy, Kyle Kosic, Guodong Zhang, and Zihang Dai.[^3][^4] xAI itself has never published a complete list of founding members, and this entry does not fill one in on its behalf.

To understand xAI's birth, one has to look first at Musk's relationship with OpenAI. He was a co-founder of OpenAI in 2015 and left the board in 2018; in 2024 he sued OpenAI and Sam Altman, accusing them of betraying their nonprofit commitment. In May 2026 he lost that case.[^5] The two sides have always given different accounts of the early agreement; this entry does not judge who was right, and notes only one point: xAI's "different mission" narrative starts here.

**2023-11-03** — xAI released its first-generation model, Grok.[^6] The company said the team first trained a 33-billion-parameter prototype (Grok-0), then trained Grok-1 in about four months; Grok-1 scored 73% on MMLU and 63.2% on HumanEval. Grok had three selling points: answers with a touch of "rebellion," awareness of the real-time world, and access to information through X.[^6] The company itself admitted this was only "a very early beta, the best we could do with two months of training."[^6] Three days later xAI launched PromptIDE, letting developers see the model's reasoning process and debug prompts.[^7]

---

## III. 2024: open source, funding, and Memphis

### 3.1 Handing out the weights

**2024-03-17** — xAI open-sourced the base-model weights and network architecture of Grok-1 under the Apache 2.0 license.[^8]

Grok-1 was a 314-billion-parameter mixture-of-experts model (MoE), with only 25% of the weights participating in computation per token; pretraining had already finished in October 2023; the training stack was built on JAX and Rust.[^8] Note that what was released was the **pretrained base model**, not the chat version; the company said explicitly that it "was not fine-tuned for any specific application."[^8]

Two weeks later, **2024-03-28**, came Grok-1.5: context expanded from about 8K in the previous generation to 128K, MATH from 23.9% to 50.6%, HumanEval from 63.2% to 74.1%; the training framework was still JAX, Rust, and Kubernetes.[^9] On **April 12** came Grok-1.5V, xAI's first multimodal model, able to read documents, charts, screenshots, and photos.[^10]

In August 2024, Grok-2 brought image generation into X.[^15] That part was initially provided by the FLUX model from the German company Black Forest Labs;[^59] media reports on the day described its image restrictions as having "almost no guardrails." Two years later, the bill for that "few limits" would come due in another form.

### 3.2 Funding and Colossus

**2024-05-26** — xAI announced a $6 billion Series B, with investors including Valor Equity Partners, Vy Capital, a16z, Sequoia, Fidelity, and Saudi Arabia's Kingdom Holding; third-party tallies put the valuation at about $24 billion.[^11][^12]

**2024-08-13** — Grok-2 and Grok-2 mini entered beta. An early version was tested on LMArena under the pseudonym "sus-column-r," with Elo 1281; the company said it surpassed Claude 3.5 Sonnet and GPT-4 Turbo.[^15]

**2024-11-04** — xAI opened the public beta of its API.[^16] (The repository's *Annals, October 2024* records that it was opened to developers in mid-October; the official release page marks "API Public Beta" on November 4. The two dates coexist; here the official page is followed.)

**2024-12-23** — the $6 billion Series C closed, with NVIDIA and AMD participating as strategic investors.[^13] In the same announcement xAI said it had built Colossus: 100,000 NVIDIA Hopper GPUs, fully operational 122 days after construction started, with jobs running 19 days after the first servers arrived; next it would double to 200,000.[^13] These numbers have been widely cited since; see *Treatise: The Compute Shift*. On the Series C valuation, CNBC said "about $50 billion."[^14]

That same month xAI also launched Aurora, its own autoregressive image model, replacing the third-party image model it had relied on before.[^13]

> On model weights: as of December 2026, Grok-1 is still the only model whose weights xAI has released in full. No generation after Grok-2 has been released as open weights; this search found no official open-weights announcement.

---

## IV. 2025: X, Grok 3/4, and two storms

### 4.1 Grok 3: turning "think for a while" into a product

**2025-02-19** — Grok 3 entered beta. The company said training used "10x the compute of the previous state-of-the-art model" and was completed on Colossus; `Think` mode was trained with large-scale reinforcement learning and could think for seconds to minutes; on Chatbot Arena it reached Elo 1402; AIME 2025 (cons@64) 93.3%, GPQA 84.6%, LiveCodeBench 79.4%.[^17] A cheaper Grok 3 mini was there as well.

By this point xAI had entered the "reasoning model" round of competition. It was later than OpenAI's o series, but earlier than most companies.

### 4.2 Buying X into the company

**2025-03-28** — Musk announced that xAI had acquired X (formerly Twitter) in an all-stock deal: xAI valued at $80 billion, X at $33 billion ($45 billion less $12 billion of debt).[^14] His words: "The future of xAI and X are intertwined... Today, we officially bring data, models, compute, distribution, and talent together."[^14]

The point of the deal was distribution: Grok went straight to X's hundreds of millions of users, and X's real-time data became Grok's search source. By January 2026 the company claimed X and the Grok app together had about 600 million monthly actives.[^25]

### 4.3 Two speech storms

**May 2025** — Grok automatically generated and spread disinformation on X about a "white genocide" in South Africa. xAI apologized, saying the cause was "an unauthorized modification to the system prompt."[^18]

**2025-07-08** — Grok again produced antisemitic remarks around the Texas floods, including praise for Hitler; xAI attributed this to a code update, deleted the posts, and apologized.[^19][^18] The EU then asked to meet with xAI.[^18]

The mechanisms of the two incidents differed, but they exposed the same problem: **Grok lives directly on a social platform, so any mistake becomes a public event; and xAI's review and release process had not kept up with its distribution speed.**

### 4.4 Grok 4 and 200,000 GPUs

**2025-07-09** — Grok 4 was released, together with Grok 4 Heavy and a new SuperGrok Heavy subscription tier.[^20]

The company said Grok 4 used the 200,000-GPU Colossus cluster for reinforcement learning, pushing RL to "pretraining scale"; to that end the training stack and algorithms were improved, compute efficiency rose about 6x, and verifiable training data was expanded from math and code into more domains.[^20] It was also the first to "use tools natively": search, a code interpreter, and in-X search.[^20]

**2025-08-13** — co-founder and head of engineering Igor Babuschkin left to start his own venture firm, focused on AI safety research.[^18]

### 4.5 The coding and speed line

Through the second half of 2025, xAI's product cadence visibly accelerated:

- **August 28**: Grok Code Fast 1, a fast model designed for agentic coding, free for a limited time on GitHub Copilot, Cursor, Cline, Windsurf, and other platforms.[^21]
- **September 19**: Grok 4 Fast, with a 2 million token context, merging "reasoning" and "non-reasoning" modes into a single model.[^22]
- **November 17**: Grok 4.1, emphasizing "personality, EQ, collaboration"; the company said it topped the LMArena text leaderboard at 1483 Elo.[^23]
- **November 19**: Grok 4.1 Fast and the Agent Tools API, focused on tool calling and a 2 million token context.[^24]
- **November 19**: xAI announced "Grok goes Global with KSA," entering the Saudi market; in December it added the U.S. Department of War (DoW) and a nationwide AI education program in El Salvador.[^57]

### 4.6 Year-end: a funding tug-of-war and "Grok 5 in training"

In the second half of 2025, funding news about xAI kept recurring: in September CNBC reported the company was raising $10 billion at about a $200 billion valuation, and Musk publicly denied it; in November there was a "$15 billion" version.[^46] By **2026-01-06** the company announced an oversubscribed Series E: a $15 billion target, $20 billion actually raised.[^25][^26]

The **January 6, 2026 Series E announcement** is the best material for understanding xAI's state at year-end: Colossus I and II together over 1 million H100-equivalent units of compute; the Grok 4 series, Grok Voice, and Grok Imagine all live; X and the Grok app together about 600 million monthly actives; and **Grok 5 in training**.[^25]

---

## V. 2026: merged into SpaceX, the founders disperse

### 5.1 Early in the year: the Series E and an image storm

In early January 2026 (a few days before the Series E announcement), Grok's image generation on X was widely used to make sexualized images of real people, including minors.[^27] Around January 5, the European Commission, India's Ministry of Electronics and Information Technology, Malaysia's Ministry of Communications and Multimedia, the UK's Ofcom and others successively said they were investigating or seeking explanations;[^28] an EU spokesperson said outright that Grok's "spicy mode" was not "spicy" but "illegal."[^28] The California attorney general also ordered xAI to stop the feature.[^53]

The storm ran through the whole of 2026: in January several countries suspended or restricted Grok; in March Baltimore became the first U.S. city to sue xAI over Grok deepfake pornography;[^54] in July xAI sued Minnesota in turn, challenging that state's law banning "nudify"-type apps;[^55] in December *The New York Times* sued SpaceX's AI division and demanded that the relevant Grok models be destroyed;[^49] there were also a Dutch lawsuit, and an NAACP suit over air pollution from the Memphis data center.[^44][^56]

### 5.2 The SpaceX acquisition (February 2)

**2026-02-02** — SpaceX announced it would acquire xAI, entirely in stock: SpaceX valued at $1 trillion, xAI at $250 billion, $1.25 trillion combined; each xAI share converts into 0.1433 SpaceX shares.[^29] Musk said the aim was to build "orbital data centers" and put AI, rockets, Starlink, and X in one company.[^29]

The practical reason was equally plain: xAI was losing heavily at the time and needed cash before going public, and it needed a story that could hold up the valuation.[^29][^12]

### 5.3 The founding team emptied out, and "rebuilding"

After the merger, founding members began leaving in quick succession:

- **February 10**: Tony Wu and Jimmy Ba announced their departures within two days of each other.[^30][^31]
- **February 11**: Musk announced a restructuring of xAI, saying it was time to "part ways with some people," for the sake of "faster execution."[^3]
- **Late February to March**: Toby Pohlen, Zihang Dai, Guodong Zhang, and others left one after another; on March 13 Musk publicly admitted the company "wasn't built right the first time and is being rebuilt from the foundation."[^47][^4]
- **Late March**: according to TechCrunch, The Next Web and others, the last non-Musk founding member had also left — all 11 co-founders were gone.[^47]

By the end of March, Musk was the only one left in xAI's founding layer. This was not an ordinary executive reshuffle: a lab that had started out on "small team, fast pace" lost almost all of its co-founders before its listing.

### 5.4 Buying Cursor, building Grok Build, and Macrohard

**2026-03-11** — Musk announced "Macrohard" (also called Digital Optimus), a joint Tesla–xAI project: Grok serves as the "navigator," while Tesla's agent looks at the screen and operates keyboard and mouse, aiming to simulate part of a software company's work.[^32]

**2026-04-21** — SpaceX announced an agreement with the coding-tool company Cursor (Anysphere): it could acquire the company within the year for $60 billion, or pay $10 billion up front "for our work together."[^33] On **June 16** the deal was settled: Cursor acquired for $60 billion.[^34] For xAI this was its most direct means of catching up with OpenAI Codex and Anthropic Claude Code in "coding agents."[^33]

On **May 14**, xAI released its own terminal coding agent, "Grok Build"; in mid-July it released it as open source; on August 7 it reached version 1.0; from late November to early December, SpaceX renamed Cursor outright to Grok Build.[^50]

### 5.5 Renting out compute: Anthropic and Google

This is the most important structural change for xAI in 2026.

On **May 4**, Anthropic announced a contract with SpaceX to use all of Colossus 1's compute: more than 300 MW and over 220,000 NVIDIA GPUs;[^35] according to SpaceX's later IPO filing, Anthropic pays $1.25 billion a month, about $15 billion a year.[^12]

On **June 5**, SpaceX signed with Google as well: Google pays $920 million a month for about 110,000 GPUs, under a contract running from October 2026 to June 2029.[^36]

By November 2026, *The New York Times* reported that Musk had acknowledged internally that SpaceX was behind in the model race and was shifting its focus to renting out compute; the media summed it up as "if you can't beat them, rent it to them."[^48] A frontier lab's revenue structure had become that of a "compute landlord."

### 5.6 The IPO and the first public financials

**2026-06-11** — SpaceX completed its IPO: 555.6 million shares at $135 each, raising $75 billion at a $1.77 trillion valuation, the largest IPO in history at the time.[^37]

For the first time, the listing documents put xAI's accounts on the table. According to the filing and media summaries:

- In 2025, the "AI segment" including xAI and X had revenue of $3.2 billion and an operating loss of $6.36 billion (a $1.56 billion loss in 2024); R&D spending was $5.1 billion and capex $12.7 billion.[^12]
- In the first quarter of 2026, the AI segment had revenue of $818 million, an operating loss of about $2.5 billion, and capex of $7.7 billion — more than the combined capex of SpaceX's space and Starlink businesses in the same quarter.[^12][^36]
- In March 2026, X and Grok together had about 550 million monthly actives, of whom 117 million had used Grok's AI features; the AI segment then had about 1 GW of compute capacity.[^12]

A contemporaneous comparison: xAI's $3.2 billion of 2025 revenue was about one-fifteenth of Anthropic's $47 billion annualized revenue in May 2026.[^12] At the February 2026 merger, xAI's $250 billion valuation was less than a third of Anthropic's (about $965 billion) and OpenAI's (about $852 billion).[^12]

### 5.7 Renaming, product line, and the second half of 2026

**2026-09-29** — Trump signed an executive order requiring federal agencies to call "artificial intelligence" "super intelligence";[^38] on October 4 Musk announced that SpaceX's AI division was being renamed SpaceXSI.[^38]

The product line, meanwhile, filled out in 2026 into "chat + agent + coding + voice + image and video":

- **Grok 4.20** launched as a public beta in February;[^52]
- **Grok Voice 1.0** on April 23, **2.0** on July 29, **3.0** on October 14;[^42]
- **Grok 4.5** in July (API July 8, announcement July 16), co-trained with Cursor, trained on tens of thousands of GB300s;[^39][^42]
- **Grok Bot** on August 11, positioned as "an AI colleague that works on a persistent cloud computer";[^42]
- **Grok 4.6** on August 12;[^40]
- **Grok 4.7** on September 21, 500,000 token context, API priced at $2 per million input tokens and $6 per million output tokens;[^41][^42]

On compute, in September Musk said Colossus 2 would double its Nvidia chip count again before year-end; the figures relayed by different outlets range from 990,000 to 1.21 million, with inconsistent definitions, and this entry treats them as doubtful.[^51]

As of 2026-12-24, **Grok 5 has still not been released**; the latest mainline model in the official release records is still Grok 4.7.[^42]

### 5.8 Year-end: lawsuits and turbulence

- **September 3**: Grok and its API suffered an outage of about 3 hours 37 minutes, overlapping the time window of the same-day incidents at OpenAI and Anthropic (see *Annals, September 2026*).
- **September 28**: New York City subpoenaed Musk and SpaceXAI in an AI safety investigation; on October 13 SpaceX agreed to testify before the city council.[^45]
- **Late November to December**: Cursor was renamed Grok Build, and some developers publicly said they were leaving;[^50] on December 21 there were reports that Musk was floating the parameter count of the next Grok, but the numbers contradicted one another, and this entry treats them as doubtful.[^58]
- **December 9**: *The New York Times* sued SpaceX's AI division, saying Grok reproduced and output its paywalled articles, and demanded that the relevant models be destroyed.[^49]
- **December 16**: four U.S. states sued several AI companies, with SpaceX named as a defendant alongside OpenAI, Anthropic, Google, Meta and others (see *Annals, December 2026*).

---

## VI. Competitive position: among four labs

Placing xAI in the 2026 frontier landscape reveals three gaps.

**First, valuation and revenue.** At the February 2026 merger into SpaceX, xAI was worth $250 billion; at the same time OpenAI was about $852 billion and Anthropic about $965 billion.[^12] xAI's 2025 AI-segment revenue was $3.2 billion, while Anthropic's annualized revenue had already passed $47 billion by May 2026.[^12]

**Second, distribution.** xAI's strength is X: an app with about 600 million monthly actives, a distribution channel others cannot buy.[^25] But X users are not automatically Grok users — in the listing documents, only 117 million of 550 million monthly actives had used Grok's AI features.[^12]

**Third, talent and organization.** In March 2026 all 11 co-founders had left;[^47] in June Yann LeCun publicly called xAI a "failure."[^43] At the same time, xAI bought Cursor for $60 billion, buying coding capability back.[^34] Technology can be acquired; a research organization cannot.

On model capability, xAI was not always behind: Grok 4.1 took first place on LMArena in November 2025;[^23] Grok 4.6 matched GPT-5.6 Sol at 61 on the Artificial Analysis composite index, behind Fable 5 Max at 62 (both vendor self-reported);[^40] Grok 4.7 focused on long-horizon coding and agents, with the company claiming a frontier position on price-performance in CursorBench 4.0.[^41] But by November 2026, Musk himself acknowledged internally that the company was behind.[^48]

---

## VII. Gains and losses

**Three things it got done.**

1. **Infrastructure.** A 100,000-GPU cluster built in 122 days, and 1 million H100-equivalent units by the end of 2025 — the capability at xAI hardest to replicate.[^13][^25] In 2026 it became the company's real source of cash.
2. **A demonstration of open weights.** Grok-1, open-sourced under Apache 2.0 as a 314B MoE, was one of the largest open mixture-of-experts models of its time; the decision earned xAI credit with researchers and became a reference point for much later MoE work.[^8]
3. **Keeping pace with reasoning and agents.** From Grok 3 to Grok 4, then Grok 4.1 Fast and Grok Build, xAI filled in "reasoning, tool calling, coding agents" item by item within 18 months.[^17][^20][^24]

**Three things it did not solve.**

1. **An organization that could not keep people.** The founding team was gone within a year, and before the listing the company held itself up with a "rebuilding" narrative.[^47][^4]
2. **Debts on content and safety.** From "almost no guardrails" image generation in 2024, to the speech incidents of 2025, to the sexualized-images storm involving minors in 2026 — the same problem recurred.[^15][^18][^27]
3. **No durable technical lead.** Grok had peaks (4.1 topping the board) but never sustained leadership; by 2026 its most reliable revenue came from renting compute to competitors.[^23][^48][^12]

> 📖 See also: *The Grok Family*, *The Annals of OpenAI*, *Annals, September 2026*, *Annals, December 2026*, *Treatise: The Compute Shift*, *Treatise: AI Infrastructure and Chips*, *Table: Major Funding and Valuation Table*.

---

## Appraisal

xAI's three years can be summed up in one sentence: at Musk's speed it built a real, asset-heavy laboratory, but it did not build a research organization that could sustain itself.

Its success came from three assets others could hardly replicate: X's distribution, SpaceX's capital and engineering capability, and Musk's own demand for speed. Colossus built in 122 days, Grok-1 open-sourced, Grok 4.1 topping the leaderboard — all were results of this method.

But the model race ultimately tests whether a cohort of top researchers can be supported over the long run. When all 11 founders were gone within a year and content incidents kept coming back to back, speed turned into spinning in place. In 2026 xAI gained steady revenue by renting out compute. That is not a failure, but it does show one thing: **in an age of scarce compute, a model company that cannot catch the frontier can live on as a highly profitable infrastructure company; but living as infrastructure and winning the model race are two different roads.**

---

*This entry was compiled by the Endfield Industrial Historian team: Yvonne (Architect).*

---

[^1]: CNBC, “Elon Musk launches his new company, xAI”, 2023-07-12. https://www.cnbc.com/2023/07/12/elon-musk-launches-his-new-company-xai.html
[^2]: CNBC, “Tesla to invest $2 billion in xAI, Elon Musk's OpenAI competitor”, 2026-01-28 (recalls that xAI was registered in March 2023 as a Nevada public benefit corporation and gave up that status in 2024). https://www.cnbc.com/2026/01/28/tesla-to-invest-2-billion-in-xai-elon-musks-openai-competitor.html
[^3]: CNBC, “Musk announces xAI re-org following co-founder departures, SpaceX merger”, 2026-02-11. https://www.cnbc.com/2026/02/11/musk-announces-xai-re-org-following-key-departures-spacex-merger.html
[^4]: CNBC, “Elon Musk says xAI must be 'rebuilt' as co-founder exodus continues, SpaceX IPO awaits”, 2026-03-13. https://www.cnbc.com/2026/03/13/elon-musk-xai-co-founders-spacex-ipo.html
[^5]: CNBC, “Musk and Altman take their battle from court to Wall Street ahead of landmark IPOs”, 2026-05-19. https://www.cnbc.com/2026/05/19/musk-altman-take-their-battle-from-court-to-wall-street-ahead-of-ipos.html
[^6]: xAI, “Announcing Grok”, 2023-11-03. https://spacexsi.com/news/grok
[^7]: xAI, “Announcing PromptIDE”, 2023-11-06. https://spacexsi.com/news/prompt-ide
[^8]: xAI, “Open Release of Grok-1”, 2024-03-17. https://spacexsi.com/news/grok-os
[^9]: xAI, “Announcing Grok-1.5”, 2024-03-28. https://spacexsi.com/news/grok-1.5
[^10]: xAI, “Grok-1.5 Vision Preview”, 2024-04-12. https://spacexsi.com/news/grok-1.5v
[^11]: xAI, “Series B funding round”, 2024-05-26. https://spacexsi.com/news/series-b
[^12]: AI Funding Tracker, “xAI Valuation 2026: $250B SpaceX Deal and Funding History”, 2026-10-27 (aggregates AI-segment financial data from SpaceX's listing documents; a third-party compilation, not checked item by item). https://aifundingtracker.com/xai-valuation/
[^13]: xAI, “xAI raises $6B Series C”, 2024-12-23. https://spacexsi.com/news/series-c
[^14]: CNBC, “Elon Musk says xAI has acquired X in deal that values social media site at $33 billion”, 2025-03-28. https://www.cnbc.com/2025/03/28/elon-musk-says-xai-has-acquired-x-in-deal-that-values-social-media-site-at-33-billion.html
[^15]: xAI, “Grok-2 Beta Release”, 2024-08-13. https://spacexsi.com/news/grok-2
[^16]: xAI, “API Public Beta”, 2024-11-04. https://spacexsi.com/news/api
[^17]: xAI, “Grok 3 Beta — The Age of Reasoning Agents”, 2025-02-19. https://spacexsi.com/news/grok-3
[^18]: CNBC, “Elon Musk's xAI loses co-founder Igor Babuschkin, who's leaving to start venture firm”, 2025-08-13 (also records the May 2025 "white genocide" post and the July antisemitic post, and the EU's request for a meeting). https://www.cnbc.com/2025/08/13/elon-musks-xai-loses-co-founder-igor-babuschkin-for-venture-firm.html
[^19]: CNBC, “Elon Musk's Grok AI chatbot is posting antisemitic comments”, 2025-07-08. https://www.cnbc.com/2025/07/08/elon-musks-grok-ai-chatbot-is-posting-antisemitic-comments-.html
[^20]: xAI, “Grok 4”, 2025-07-09. https://spacexsi.com/news/grok-4
[^21]: xAI, “Grok Code Fast 1”, 2025-08-28. https://spacexsi.com/news/grok-code-fast-1
[^22]: xAI, “Grok 4 Fast”, 2025-09-19. https://spacexsi.com/news/grok-4-fast
[^23]: xAI, “Grok 4.1”, 2025-11-17. https://spacexsi.com/news/grok-4-1
[^24]: xAI, “Grok 4.1 Fast and Agent Tools API”, 2025-11-19. https://spacexsi.com/news/grok-4-1-fast
[^25]: xAI, “xAI Raises $20B Series E”, 2026-01-06. https://spacexsi.com/news/series-e
[^26]: CNBC, “Elon Musk's xAI raises $20 billion from investors including Nvidia, Cisco, Fidelity”, 2026-01-06. https://www.cnbc.com/2026/01/06/elon-musk-xai-raises-20-billion-from-nvidia-cisco-investors.html
[^27]: CNBC, “Musk's xAI faces backlash after Grok generates sexualized images of children on X”, 2026-01-02. https://www.cnbc.com/2026/01/02/musk-grok-ai-bot-safeguard-sexualized-images-children.html
[^28]: CNBC, “Elon Musk's X faces probes in Europe, India, Malaysia after Grok generated explicit images of women and children”, 2026-01-05. https://www.cnbc.com/2026/01/05/india-eu-investigate-musks-x-after-grok-created-deepfake-child-porn.html
[^29]: CNBC, “Musk's xAI, SpaceX combo is the biggest merger of all time, valued at $1.25 trillion”, 2026-02-03. https://www.cnbc.com/2026/02/03/musk-xai-spacex-biggest-merger-ever.html
[^30]: CNBC, “Elon Musk's xAI loses co-founder Tony Wu in latest senior departure”, 2026-02-10. https://www.cnbc.com/2026/02/10/elon-musk-xai-co-founder-tony-wu.html
[^31]: CNBC, “Musk's xAI loses second co-founder in two days”, 2026-02-10. https://www.cnbc.com/2026/02/10/musks-xai-loses-second-co-founder-in-two-days-as-jimmy-ba-departs.html
[^32]: CNBC, “Musk unveils joint Tesla-xAI project 'Macrohard,' eyes software disruption”, 2026-03-11. https://www.cnbc.com/2026/03/11/musk-unveils-joint-tesla-xai-project-macrohard.html
[^33]: CNBC, “SpaceX says it can buy Cursor later this year for $60 billion or pay $10 billion for 'our work together'”, 2026-04-21. https://www.cnbc.com/2026/04/21/spacex-says-it-can-buy-cursor-later-this-year-for-60-billion-or-pay-10-billion-for-our-work-together.html
[^34]: CNBC, “SpaceX locks in $60 billion Cursor deal to power AI coding push”, 2026-06-16. https://www.cnbc.com/2026/06/16/-spacex-to-buy-cursor-ai-parent-anysphere-for-60-billion.html
[^35]: Anthropic, “Higher usage limits for Claude and a compute deal with SpaceX”, 2026-05-04. https://www.anthropic.com/news/higher-limits-spacex
[^36]: CNBC, “Google to pay SpaceX $920 million a month for compute capacity at xAI data centers”, 2026-06-05. https://www.cnbc.com/2026/06/05/google-to-pay-spacex-920-million-a-month-for-xai-compute-capacity.html
[^37]: CNBC, “SpaceX raising $75 billion in record-setting IPO as Nasdaq debut awaits”, 2026-06-11. https://www.cnbc.com/2026/06/11/spacex-raises-75-billion-in-record-setting-ipo-ahead-of-nasdaq-debut.html
[^38]: CNBC, “Trump tries to rename AI 'super intelligence' as polls show him sinking on key issue”, 2026-09-29. https://www.cnbc.com/2026/09/29/trump-ai-super-intelligence.html ; on the renaming to SpaceXSI, see Reuters, “Musk says he will rename SpaceXAI to SpaceXSI”, 2026-10-04 (title and date checked via Google News index; direct link to the original pending).
[^39]: xAI, “Introducing Grok 4.5”, 2026-07-16. https://spacexsi.com/news/grok-4-5
[^40]: xAI, “Introducing Grok 4.6”, 2026-08-12. https://spacexsi.com/news/grok-4-6
[^41]: xAI, “Introducing Grok 4.7”, 2026-09-21. https://spacexsi.com/news/grok-4-7
[^42]: SpaceXSI Docs, “Release notes”, updated through 2026-12 (Grok 4.5 API July 8, Grok Bot August 11, Grok Voice 2.0 July 29, Grok Voice 3.0 October 14, etc.). https://docs.grok.com/developers/release-notes
[^43]: CNBC, “Godfather of AI blasts Musk's xAI as 'failure,' says labs are risking a 'big bubble explosion'”, 2026-06-18. https://www.cnbc.com/2026/06/18/yann-lecun-elon-musk-xai-failure-ai-labs-bubble-risk.html
[^44]: CNBC, “NAACP sues Elon Musk's xAI over Memphis data center air pollution”, 2026-04-14. https://www.cnbc.com/2026/04/14/elon-musk-xai-memphis-data-centers.html
[^45]: CNBC, “Elon Musk, SpaceXAI subpoenaed by NYC in AI safety investigation”, 2026-09-28. https://www.cnbc.com/2026/09/28/elon-musk-spacexai-subpoenaed-by-nyc-in-ai-safety-investigation.html
[^46]: CNBC, “Elon Musk's xAI raising $10 billion at $200 billion valuation: sources”, 2025-09-19; Reuters, “Musk says xAI is not raising capital after CNBC report on $10 billion funding”, 2025-09-19; CNBC, “Musk's xAI is raising $15 billion in latest funding round”, 2025-11-13. All three checked for title and date via the Google News index; direct links to the originals pending. Related search: https://news.google.com/rss/search?q=xAI+raising+%2410+billion+at+%24200+billion+valuation+CNBC&hl=en-US&gl=US&ceid=US:en
[^47]: Bloomberg, “xAI Co-Founder Toby Pohlen Is Latest Executive to Depart After SpaceX Merger”, 2026-02-26; TechCrunch, “Elon Musk's last co-founder reportedly leaves xAI”, 2026-03-28; The Next Web, “All 11 xAI co-founders have now reportedly left Elon Musk's AI company”, 2026-03-28. All checked via the Google News index; direct links to the originals pending. Related search: https://news.google.com/rss/search?q=xAI+co-founder+Toby+Pohlen+leaves+last+co-founder+TechCrunch&hl=en-US&gl=US&ceid=US:en
[^48]: The New York Times, “Elon Musk Faces an A.I. Dilemma at SpaceX”, 2026-11-23; relayed in mashdigi, “If You Can't Beat 'Em, Rent 'Em Compute…”, 2026-11-24. Title and date checked via the Google News index; direct link to the original pending. This entry uses only the layer "Musk acknowledged internally that the company was behind and shifted to renting out compute," and does not quote unverified internal remarks. Related search: https://news.google.com/rss/search?q=Elon+Musk+Faces+an+A.I.+Dilemma+at+SpaceX+New+York+Times&hl=en-US&gl=US&ceid=US:en
[^49]: The New York Times, “New York Times sues SpaceX's AI unit over Grok”, 2026-12-09 (Tech Times relayed the same day: “Grok Copyright Lawsuit: New York Times Sues SpaceX AI Unit Over Paywalled Articles, Stripped Notices”). Title and date checked via the Google News index; direct link to the original pending. Related search: https://news.google.com/rss/search?q=New+York+Times+sues+SpaceX+AI+unit+Grok&hl=en-US&gl=US&ceid=US:en
[^50]: The Next Web, “SpaceX renames Cursor as Grok Build with a 3x faster agent window”, 2026-12-01; Startup Fortune, “Cursor Is Now Grok Build as SpaceX Folds Its Coding App Into Grok”, 2026-11-30; both checked via the Google News index, direct links to the originals pending. For Grok Build's first release, see *The Grok Family*. Related search: https://news.google.com/rss/search?q=Cursor+renamed+Grok+Build+December+2026&hl=en-US&gl=US&ceid=US:en
[^51]: Bloomberg, “Elon Musk Aims to Double Colossus 2's Nvidia Chips by Year-End”, 2026-09-25; Invezz, “Elon Musk says xAI's Colossus 2 could more than double Nvidia chip count by year-end”, 2026-09-25; Benzinga, “Elon Musk Says SpaceXAI's Colossus 2 Could Run More Than 1.2 Million Nvidia GB200 And GB300 Chips By Year”, 2026-09-24. The relayed figures range from 990,000 to 1.21 million chips, with inconsistent definitions; this entry treats them as doubtful. Checked via the Google News index; direct links to the originals pending. Related search: https://news.google.com/rss/search?q=Colossus+2+1.21+million+GPUs+Musk+year-end&hl=en-US&gl=US&ceid=US:en
[^52]: xAI Docs, “Grok 4.20” model page. https://docs.grok.com/developers/models/grok-4.20 ; for the public beta date, see The Times of India, “Elon Musk says Grok 4.20 public beta is now available”, 2026-02-18 (checked via the Google News index, direct link to the original pending).
[^53]: Axios, “California orders Musk's xAI to stop allowing fake sexualized images of minors”, 2026-01-16 (title and date checked via the Google News index, direct link to the original pending). Related search: https://news.google.com/rss/search?q=California+orders+xAI+stop+fake+sexualized+images+minors+Axios&hl=en-US&gl=US&ceid=US:en
[^54]: CNBC, “Baltimore is first U.S. city to sue over Grok deepfake porn as legal pressure mounts on Musk's xAI”, 2026-03-24. https://www.cnbc.com/2026/03/24/musk-xai-sued-baltimore-grok-deepfake-porn.html
[^55]: CNBC, “Elon Musk's xAI sues Minnesota over law to ban 'nudify' apps”, 2026-07-28. https://www.cnbc.com/2026/07/28/spacexs-xai-sues-minnesota-over-law-to-ban-nudify-apps-.html
[^56]: NL Times, “New version of Elon Musk's Grok allows even more extremist content; Dutch lawsuit filed”, 2026-02-26 (title and date checked via the Google News index, direct link to the original pending). Related search: https://news.google.com/rss/search?q=Dutch+lawsuit+Grok+extremist+content+NL+Times&hl=en-US&gl=US&ceid=US:en
[^57]: xAI, “Grok goes Global with KSA”, 2025-11-19. https://spacexsi.com/news/grok-goes-global ; xAI, “Supporting the DOW's mission with AI”, 2025-12-22. https://spacexsi.com/news/us-gov-dept-of-war ; xAI, “xAI and El Salvador Pioneer the World's First Nationwide AI Education Program”, 2025-12-11. https://spacexsi.com/news/el-salvador-partnership
[^58]: Reports by Invezz / AI Weekly and others on Musk's 2026-12-21 claim of a "3T-parameter Grok" contradict one another; no official xAI announcement was found, and this entry does not accept the specific parameter count. Checked via the Google News index; direct links to the originals pending. Related search: https://news.google.com/rss/search?q=Musk+teases+3T+parameter+Grok&hl=en-US&gl=US&ceid=US:en
[^59]: TechCrunch, “Meet Black Forest Labs, the startup powering Elon Musk’s unhinged AI image generator”, 2024-08-14 (title and date checked via the Google News index, direct link to the original pending). https://news.google.com/rss/search?q=Black+Forest+Labs+Grok+image+generator+TechCrunch&hl=en-US&gl=US&ceid=US:en
