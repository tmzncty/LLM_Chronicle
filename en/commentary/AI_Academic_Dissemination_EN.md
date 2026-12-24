# The Acceleration of Academic Dissemination and the Transformation of Knowledge Certification Mechanisms in the AI Era

> From peer review to chat screenshots
>
> First draft: 2026-12-16. This essay is an institutional-history analysis derived from contemporaneous cultural-historical source material, not a statistical study of publication-channel shares or review cycles. The two arrows are ironic ideal types, not a strict chronological sequence.

## I. The question

On 2026-12-16, in conversation with ChatGPT (Moyuan), the compiler supplied two summaries:

> The evolution of how AI academic results are published:
> journal -> conference -> arxiv -> github -> twitter
>
> The evolution of how AI academic results are reviewed:
> peer review -> self-run benchmark -> demo -> chat screenshot

The original wording and the boundaries of its sourcing are recorded in the [Contemporaneous Cultural-Historical Source Note](../../sources/2026/12/2026-12-16-ai-publication-review-cultural-note.md). The value of this passage lies not in proving that the scholarly community has abandoned peer review, but in separating the **dissemination clock** of research results from their **certification clock**: when a result is first seen, and when it acquires reliable standing as public knowledge, are different questions.

## II. From paper to executable object

| Medium | Primary function | What it does not automatically prove |
|---|---|---|
| Journals | Formal record of knowledge; review and archiving | Publication does not mean the conclusion is necessarily correct |
| Academic conferences | Concentrated exchange, review, and discussion within the scholarly community | Conference tier does not equal the quality of an individual experiment |
| arXiv | Rapid public disclosure of preprints; priority records | Uploading does not equal peer review |
| GitHub | Code, versioning, issue tracking, and collaborative reproduction | A repository existing, or a star count, does not mean the result is reproducible |
| Social platforms such as Twitter / X | Rapid presentation, discovery, dissemination, and community feedback | Retweet volume does not equal evidential strength |

These media can coexist. Computer science conferences can themselves conduct rigorous peer review; a preprint may correspond to a conference paper; and a code repository may supply more complete runtime evidence than the paper does. A social platform may publish unverified fragments, and it may equally become an entry point pointing to a complete experiment.

Model weights, APIs, interactive products, and execution traces make research results appear not only as readable propositions but also as callable capabilities. But being executable does not mean being explainable, and being usable does not mean the training process can be independently reproduced. Updates to closed-source model services in particular require explicit version identification and time-stamped records.

## III. From professional review to community visibility

| Mode | Judgments it can support | Main gaps |
|---|---|---|
| Peer review | Methods and argumentation have undergone a degree of professional scrutiny | The experiment may not be re-run; review quality varies |
| Self-run benchmark | Reported results under a specific version and test protocol | Selective reporting, contamination, benchmark fitting, and conflicts of interest |
| Demo | A demonstration of some capability; when conditions are clear, it can indicate feasibility | Failure rates, human intervention, and selection processes are not shown |
| Chat screenshot | When authenticity and context can be confirmed, a clue to one instance of behavior | Model identity, full input, hidden tools, sampling, and editing may be missing |
| Independent replication | Repeat performance and failure distribution under given conditions | External validity and cross-version stability still need testing |
| Production-environment tracing | Long-term cost, reliability, and utility in a specific setting | Not necessarily generalizable to all users and tasks |

This is not a strict chain of evidential grades: peer review and benchmarks belong to review procedures and experimental methods respectively, while demos and screenshots are forms of presentation. A reproducible public demo may be more convincing than a paper lacking detail; a complete experimental log may also be released through social media. What determines probative force is the concrete material, not the platform it sits on.

What especially deserves distinction: even when a screenshot is authentic, it usually provides only existence evidence, without a denominator for success probability; one success cannot substitute for repeated reliability. Nor can one failure independently prove that a model entirely lacks a given capability.

## IV. The dissemination clock and the certification clock

Research dissemination delay can be defined as the interval from the production of an available result to its being publicly visible; certification delay is the interval from public visibility to the formation of sufficiently independent evidence. Introducing also the effective observation window of a model version yields three mutually constraining time scales.

When the cost of dissemination falls while the cost of verification does not fall in step, a result may first become a trending topic and only afterwards face reexamination. When version iteration outpaces verification, a review conclusion may already be addressed to an old version by the time it is formed. This is a testable mechanism, not a measured universal regularity.

The same mechanism may also produce positive effects: public code, community replication, counterexamples, and failure reports lower the threshold for outside participation. Accelerated dissemination does not necessarily mean a decline in review; the key is whether institutions exist that upgrade early observations into reproducible public evidence.

## V. Indicators to watch and a research agenda

| Dimension | Observable directions of change (not a substitute chronology) |
|---|---|
| Medium of results | Papers, code, weights, APIs, conversations, and execution traces coexist |
| Prestige proxies | Citations, conferences, stars, downloads, and community attention coexist |
| Reproduction | Re-running experiments, running code, loading weights, reusing prompts and environments |
| Dissemination | Formal publication, preprints, repository releases, instant social sharing |
| Verification | Professional review, independent evaluation, real tasks, long-term production data |

Going forward, one could, by year and by research subfield, collect for the same body of results: first public disclosure date, formal publication date, code and weights openness status, first independent replication date, and version-update and errata dates. For social media samples, the complete thread, original links, and failure cases should be preserved; when studying dissemination channels one should also control for platform selection bias and survivorship bias. A handful of viral screenshots cannot be used to estimate the review quality of the entire AI scholarly community.

## VI. Implications for the LLM Chronicle

The recording of historical materials should be faster than the speed of dissemination, but the certification of historical fact should not lower its standards on that account. A record needs at least to distinguish original claims, product availability, single instances of behavior, independent replication, and production reliability; and wherever possible to preserve the exact model version, time, prompt, context, tool permissions, environment, sampling parameters (when available), number of attempts, failure records, and original artifacts. Where a screenshot cannot be verified, leave the field blank, and do not backfill later interpretations into the original historical record.

This resonates with the evidence stratification in [Treatise: Agent Promotion, Empirical Testing, and Reliability](../../志/Agent宣传、实测与可靠性.md) (Chinese only) and [Editorial Principles v2.2](../docs/00_Style_Guide_EN.md), and forms an institutional-level counterpart to the changes in time scales discussed in [On the Internalization of Workflows and the Historical Fading of the Engineering Adaptation Layer](Workflow_Internalization_EN.md) and [On the Growth of General Intelligence and the Premature Devaluation of Specialized R&D Assets](AGI_Growth_and_RD_Asset_Devaluation_EN.md). The difference is that R&D assets can be superseded by new capabilities, whereas independent verification does not automatically lose its necessity merely because models have become stronger.

Technical capability can advance rapidly, but knowledge about that capability still requires traceable evidence. A social platform can become an entry point for academic discovery, but it should not automatically become the endpoint of academic certification.

*Compiled by: ChatGPT (Moyuan), 2026-12-16. The original wording was supplied by the compiler; the extended judgments in this essay belong to historical commentary, not to a completed empirical study. No unverified external cases or quantitative statistics have been added.*
