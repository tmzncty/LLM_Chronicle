# The Biography of Noam Shazeer

> **Narrative cutoff: November 12, 2026.** A researcher's papers, a product company's own account, changes of employment, and independent reporting each have different scopes of evidence. This piece records the work and choices of a living researcher, Noam Shazeer (诺姆·沙泽尔); it does not redistribute the credit of old teams according to later fame, nor presume a final outcome for a career change.

## I. From sparse experts to the Transformer: how research changed the meaning of scale

Shazeer long worked on algorithms and systems in Google's machine learning team. In early 2017, he published a paper on sparsely gated mixture-of-experts networks with Azalia Mirhoseini, Krzysztof Maziarz, Andy Davis, Quoc Le, Geoffrey Hinton, Jeff Dean and others. The question the paper set out to answer was: can the parameter capacity of a model increase without having to activate all parameters for each sample processed? A gating network selects only a subset of "experts," thereby rearranging the relation between network capacity and per-step computation. This is not grounds for saying all later MoE models came from Shazeer alone, but a piece of research with clear collaborators and an experimental setting.[^1]

In June 2017, the *Attention Is All You Need* paper was signed by eight authors: Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan Gomez, Łukasz Kaiser, and Illia Polosukhin. Its design freed sequence modeling in machine translation from recurrent structures, and became an important foundation for the later Transformer models. Although Shazeer was a participant, he cannot stand in for the other seven authors as the "sole inventor"; to understand how this paper was completed, one should examine at the same time the research organization, the experimental tasks, and the later work of the co-authors.[^2]

## II. 2019: attention to the bottleneck of online decoding

In November 2019, Shazeer published as sole author *Fast Transformer Decoding: One Write-Head is All You Need*. Its multi-query attention (MQA) scheme lets different query heads share the key and value, thereby easing the memory-bandwidth pressure of autoregressive generation.[^3]

This research object differs from "training the model bigger." In the scenario where a user waits for the model to generate a reply word by word, execution cost, memory reads and writes, and latency all have practical meaning. Shazeer had earlier studied how not to have all parameters working every time, and now studied how not to have decoding slowed by memory access. The two studies cannot be described directly as a path planned long in advance, yet a similar problem-awareness can be seen: **parameter scale cannot substitute for usability in operation**.

## III. Founding Character.AI with Daniel de Freitas

After leaving Google, Shazeer and Daniel de Freitas co-founded Character.AI. In December 2022, as founders they published an article reviewing their earlier conversational research at Google and introducing a product where users can create character personas themselves and talk with them. The article says the product beta opened in September of that year and discloses usage figures for the early period after launch. The last two items are information provided by the company and cannot be used directly to conclude long-term retention, experience quality, or safety.[^4]

This venture changed the object of the research: papers can compare decoding efficiency and model metrics separately, whereas a character conversation product aimed at ordinary users must also handle interaction experience, user expectations, and content safety. Conversation is no longer merely a test case in a paper but becomes a continuously occurring usage behavior. How the team handled the commercial and social questions that arose should be sought in concrete product rules and verifiable events, rather than attributing everything to Shazeer's personal technical pursuit.

## IV. 2024: technology licensing and return to Google

On 2024-08-02, Character.AI announced a **non-exclusive technology licensing** arrangement with Google; Shazeer, de Freitas, and some researchers joined Google, while Character.AI kept other teams running, with Dominic Perella as interim CEO. Reuters reporting on the same day likewise distinguished the transaction from the personnel changes.[^5]

In a biography this is easily miswritten as "Google acquired Character.AI, the startup failed, the researchers returned"; yet **technology licensing, hiring personnel, and acquiring a company are different legal and organizational acts**. The transaction proves that the two sides reallocated the use of technology and talent; it cannot by itself infer the founders' full motives, nor declare that the original company's story is over.

## V. From Gemini to OpenAI again: announcing a destination without prejudging the future

Google's official article announcing Gemini 3.5 in May 2026 lists Shazeer as a vice president of Google DeepMind and a co-signer. This is enough to show his public position and participation in the release at the time, but not enough to attribute the whole generation model's algorithms, training data, and results to him alone. The evolution of Google's Gemini should be cross-checked against team papers, the company's annals, and other product-release material.[^6]

On **June 17, 2026 (US local date; some reposted pages give June 18)**, Shazeer publicly stated on X that he would leave Google and join OpenAI. He thanked Google colleagues and called it a difficult decision. Reuters reported the matter independently the same day, while stating that the specific effective date of departure and the start date were not yet clear. As for his specific research tasks at OpenAI, the media have reported, but in the absence of an explicit appointment document this biography records only **the publicly announced intention to move** as fact, and does not reduce "announced joining" to "already started work on a certain date."[^7][^8]

This turn interrupts the narrative that was earlier easily written as a happy story of "leave Google — found a startup — return to Google." The return was not an ending; the institution and the research direction are still changing.

| Date | Event | Cross-reference |
|---|---|---|
| 2017-01 | Co-published the sparsely gated mixture-of-experts paper | [*The Biography of MoE*](MoE_EN.md) |
| 2017-06 | One of the eight authors of the Transformer paper | [*The Biography of Transformer*](Transformer_EN.md), [*The Biography of Attention*](Attention_EN.md) |
| 2019-11 | Published the multi-query attention paper | [*Treatise: Inference Optimization*](../../treatises/推理优化_EN.md) |
| 2022-09—12 | Character.AI beta opens; the founders publicly introduce the product | [*Treatise: The Evolution of AI Productization*](../../treatises/AI产品化演进_EN.md) |
| 2024-08 | Returned to Google with de Freitas; Character.AI reached a non-exclusive license | [*The Annals of Google*](../companies/Google_EN.md) |
| 2026-05 | Co-signed the Gemini 3.5 announcement as a Google DeepMind vice president | [*The Gemini Family*](../families/Gemini_EN.md) |
| 2026-06-17 (US local) | Publicly announced leaving Google to join OpenAI; effective and start dates pending verification | [*The Annals of OpenAI*](../companies/OpenAI_EN.md), [*The Annals of Google*](../companies/Google_EN.md) |

**Discrepancies and limits:** papers can establish authors, public experiments, and design claims, but cannot mechanically infer each person's actual share of the work; usage figures in a company founder's article are self-reported and were not independently verified in this text; the 2024 agreement is not a fact of acquisition; the June 2026 job change is a public announcement and no start date may be fabricated from it. Webpages cited throughout **have no archived HTML snapshot yet (snapshot pending)**.

## Commentary

Shazeer's trajectory of research and posts connects network capacity, attention structure, inference efficiency, and a conversational service facing the general public. These works seem to fall separately under algorithms, engineering, and business, yet keep meeting the same constraint: how does a capability that holds in an experiment become a system people can keep using? The founding of Character.AI and the technology license that followed brought this question into organizational and product choices. The 2026 move from Google to OpenAI further reminds the reader that a story of "return" does not automatically end. The founder's decision is not the decision of all the company's people, and one co-author's contribution is not the origin of a whole generation of models. His later work is still continuing; this biography records only what can be verified so far.

---

*First checked on 2026-11-12 against public papers, company self-accounts, and contemporaneous reporting; a living figure, to be revised as sources continue.*

[^1]: Noam Shazeer et al., "Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer", 2017-01. https://arxiv.org/abs/1701.06538
[^2]: Ashish Vaswani et al., "Attention Is All You Need", 2017-06. https://arxiv.org/abs/1706.03762
[^3]: Noam Shazeer, "Fast Transformer Decoding: One Write-Head is All You Need", 2019-11. https://arxiv.org/abs/1911.02150
[^4]: Noam Shazeer, Daniel de Freitas and Character.AI, "Introducing Character", 2022-12-05. https://blog.character.ai/introducing-character/
[^5]: Reuters, "Google hires top talent from startup Character.AI, signs licensing deal", 2024-08-02. https://www.reuters.com/technology/artificial-intelligence/google-hires-characterai-cofounders-licenses-its-models-information-reports-2024-08-02/
[^6]: Google, "Gemini 3.5: frontier intelligence with action", 2026-05-19. https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5/
[^7]: Noam Shazeer, public job-change statement on X, 2026-06-17 (US local); a readable text transcript exists. https://threadreaderapp.com/thread/2067400851438932297.html
[^8]: Reuters, "Google's Gemini co-lead Noam Shazeer to join OpenAI", 2026-06-17 (US local). https://www.reuters.com/technology/googles-gemini-co-lead-noam-shazeer-join-openai-2026-06-18/
