# The Growth of General Intelligence and the Premature Devaluation of Specialized R&D Assets — with a note on the techno-economic foundations of the Great Sleep Theory

> First draft: 2026-12-16. This essay is the sister piece to "Workflow Internalization and the Historical Fading of the Engineering Adaptation Layer." The former examines how engineering structures change with model capability; this one examines how such change revalues downstream R&D capital. The so-called "Great Sleep Theory" (大睡理论) is a facetious strategic expression from the Chinese-language technical community of the same period, not an established economic theory; "premature devaluation" refers to changes in expected economic returns, and is not equivalent to an asset impairment recognized under accounting standards.

## I. The question: when R&D is not yet finished but scarcity has already changed

On 2026-12-15, the Chinese-language technical community discussed Skydive and cross-domain combinations with robotic manipulation; some argued for putting resources first into pipelines and supply chains, waiting for upstream model capabilities to grow. A screenshot contributed on the 16th shows the original poster claiming to have deleted the post, that they had been asked to delete it, and relaying that someone had been fired because of it. The latter has not been independently confirmed and is not used as evidence that a conflict of organizational interest has occurred. For the background and the evidential boundaries, see [Annals: December 2026](../../编年/2026/12.md) and the [Source Note](../../sources/2026/12/2026-12-15-skydive-robot-transfer-community-note.md).

The question is not whether a piece of code can be spared, but whether a technical capability that once had to be built independently will become infrastructure jointly purchased by other industries. Even a technical project completed on schedule and meeting its targets may lose the premium originally expected of it because an external substitute appeared earlier. This is a case in which a correct technical route and a declining return on investment can hold at the same time.

By growth of general intelligence, this essay means growth of model capability transferable across tasks, without presupposing that AGI has been achieved. It distinguishes cross-modal general models, domain foundation models, and task-specific systems; CLIP and SAM are analogous evidence for domain foundation models, not evidence that a chat model replaces all visual technology.

## II. Concepts and levels of evidence

| Level | Observable criterion | Cannot be directly inferred |
|---|---|---|
| Architectural coverage | One model takes over capability stages that used to be separate, with explicit architectural disclosure | That the whole service stack disappears |
| Task coverage | A general model performs the former specialized capability under agreed tasks and quality thresholds | Equivalence across all scenarios, or identical reliability and cost |
| Economic coverage | Under the same quality, compliance, and service constraints, an alternative route has better life-cycle cost or returns | That the original industry has stopped R&D |
| Asset revaluation | Attributable changes in a firm's expected cash flow, prices, investment plans, or asset residual value | That a loss amount can be derived from model benchmark scores alone |

The first three levels progress in order but do not necessarily accompany one another. The ten historical cases in this essay mainly support architectural coverage, task coverage, and cost-transfer mechanisms; lacking comparable firm-by-firm R&D expenditure, revenue, and counterfactual data, they cannot be treated as ten impairment events confirmed by audit.

## III. Historical comparison of ten cases

| Case | Former specialized investment | Later node and evidence | Nature of coverage and residual value |
|---|---|---|---|
| 1 Mathematics competitions | Synthetic geometry data, formal languages, symbolic reasoning, and specialized search | 2024 AlphaProof/AlphaGeometry 2: 28 points; 2025 Gemini Deep Think: 35 points[^2][^3] | Capability coverage on natural-language competition problems; formal proof and verification remain valuable |
| 2 Real-time voice | ASR, text LLM, TTS developed and chained separately | GPT-4o, 2024-05, end-to-end multimodal[^4] | Architectural integration; streaming transport, noise handling, interruption, and specialized recognition are still needed |
| 3 Machine translation | Parallel corpora, specialized training, decoding, and language-pair maintenance | GPT-3, 2020; WMT24 and WMT24++, 2024–25[^1][^5][^6] | Multilingual task coverage; terminology, low-resource languages, human evaluation, confidentiality, and throughput still differ |
| 4 Image classification | Annotation, classifiers, and fine-tuning per class of task | CLIP, 2021, zero-shot transfer[^7] | A domain foundation model lowers the training threshold for new classification tasks |
| 5 Image segmentation | Pixel-level annotation and segmenters per object class | SAM, 2023, promptable zero-shot segmentation[^8][^9] | A domain foundation model covers many scenarios; dense instances and specialist imaging still face limits |
| 6 OCR and document parsing | Character detection/recognition, layout, formulas, tables, and reading order | General vision models enter document parsing; OmniDocBench v1.6_full[^10] | Some tasks can be called directly; specialized small models still lead markedly |
| 7 Medical knowledge QA | Medical corpora, fine-tuning, and medical prompting strategies | MedQA comparison of Med-PaLM 2 and GPT-4-base[^11][^12] | Exam knowledge capability is close; clinical safety, evidence, and certification cannot be skipped |
| 8 Video understanding | Shot segmentation, action recognition, subtitles, and temporal indexing | Gemini 1.5 Pro, 2024-02, long-video multimodal input[^13] | General semantic analysis; precise temporal localization, continuous monitoring, and recognition can still be specialized |
| 9 RPA and computer operation | Software selectors, scripts, exception branches, and process maintenance | CUA, 2025-01, OSWorld 38.1%; OSWorld 2.0, 2026-06[^14][^15] | Cross-software operation becomes a purchasable capability; long-horizon reliability is still insufficient |
| 10 NLP task models | Annotation and fine-tuning for tasks such as classification and QA separately | GPT-3, 2020, zero/few-shot prompting[^1] | Transfer across general language tasks; classification consistency, scale cost, and evaluation still matter |

These cases do not constitute a random sample. Different years, task sets, versions, budgets, and evaluation standards cannot be merged into a single industry substitution rate. Items 3 and 10 share the technical prehistory of language models and are not counted as mutually independent statistical samples.

## IV. From separate to general: four representative mechanisms

### 4.1 Mathematics: from dedicated solving systems to natural-language reasoning

In 2024, DeepMind reported that AlphaProof and AlphaGeometry 2 together solved four of the six IMO problems of that year, scoring 28 points and reaching silver-medal standard. The former relies on formal mathematics and reinforcement learning, the latter is a specialized geometry system; the problems were converted by experts into the corresponding forms, and some solving took far longer than the competition time limit. In July 2025, an advanced version of Gemini with Deep Think solved five of that year's six problems, scoring 35 points and reaching gold-medal standard; the official statement says it processed and output proofs directly in natural language, within the formal competition time limit.[^2][^3]

This is not a controlled ablation on the same six problems, nor does it prove that general models have no mathematics-specific training. The results of the two systems have a relationship of technical descent; earlier research may have helped form later models and cannot be regarded as entirely wasted. What it supports is the narrower conclusion that reaching a particular competition level no longer necessarily requires downstream users to build an independent formal solving pipeline. Machine-checkable proofs, proof assistants, and strict logical verification do not thereby lose value.

### 4.2 Voice: direct evidence of architectural coverage

The GPT-4o launch announcement explicitly contrasts it with the earlier three-model chained system: the original GPT-3.5 and GPT-4 voice modes had average latencies of 2.8 seconds and 5.4 seconds respectively; GPT-4o reported an average audio response of 320 milliseconds, with a minimum of 232 milliseconds.[^4] This is vendor-disclosed latency and architecture data, not an independent same-conditions test of end-to-end product latency across networks. Intonation and background information no longer have to pass through a text-only bottleneck, but telephone quality inspection, high-noise recognition, and ultra-low-power offline deployment may still suit specialized systems.

### 4.3 Language tasks and translation: from task-by-task construction to shared capability

The 2020 GPT-3 paper reported that a 175-billion-parameter model achieved progress on several tasks under few-shot conditions without updating weights for the target task, including translation, question answering, and cloze tasks, while also retaining failure datasets.[^1] The 2024 WMT shared task summary acknowledged that LLMs had become an important route while explicitly stating that the machine translation problem was not yet solved. In 2025, WMT24++ extended evaluation to 55 languages and dialects; among the compared systems and automatic metrics, an LLM achieved the best performance in every language; the authors explicitly warned against strong conclusions in the absence of human evaluation.[^5][^6]

Translation R&D has not disappeared; it has partly shifted upstream to the model. Application providers still have to handle terminology, translation consistency, cultural pragmatics, professional liability, private deployment, and human proofreading. Inferring a change in the profits of the entire translation industry from a demo of one successful model translation lacks the necessary evidence.

### 4.4 Vision: annotation costs concentrate upstream

CLIP is pre-trained on image–text pairs; its publisher reports that its zero-shot ImageNet performance matches the original ResNet-50 without using ImageNet's original 1.28 million labeled training samples.[^7] This does not mean data is unnecessary; it means application developers can attempt recognition by describing classes, without building every classifier from scratch.

SAM was trained on roughly 11 million images and more than 1 billion masks to produce a promptable segmentation foundation model.[^8] This conversely shows that the upstream requires large-scale investment; what changed is that the cost can be shared by many downstream tasks. A 2023 digital pathology assessment found that SAM could not reliably reach satisfactory results in dense instance segmentation, even when many prompts were supplied.[^9] The diffusion of general capability and the reproduction of specialized capability can occur at the same time.

## V. Boundaries and counterexamples: general does not mean optimal

### 5.1 Document parsing: the competitiveness of specialized small models

On 2026-12-16, reading the v1.6_full table in the OmniDocBench README, the composite metric is the arithmetic mean of a hundred-point score converted from text edit distance, table TEDS, and formula CDM. Four systems from the same table are selected:[^10]

| System | Category | Overall |
|---|---|---:|
| PaddleOCR-VL-1.8 | Specialized VLM, 0.9B | 97.43 |
| TeleOCR | Specialized VLM, 1.2B | 96.91 |
| GPT-5.2 | General VLM | 86.59 |
| MinerU-Pipeline | Pipeline tool | 86.47 |

These are the dynamic leaderboard's results on the day of recording; submissions were not pinned and no independent rerun was made, and cost, throughput, or per-character accuracy cannot be derived from the scores. It shows at once that general models can undertake document parsing and that specialized small models still have a clear advantage on this metric. In particular, variant characters, double-line interlinear commentary, page-center margins, punctuation circles, and damage in classical texts should not be obscured by semantic completion; verbatim fidelity and page-level collation may matter more than fluent interpretation. What general models reduce is the necessity for some applications to build their own models, not necessarily the existence of specialized model products.

### 5.2 Medicine: the separation of knowledge QA from real-world capability

The Med-PaLM 2 study used foundation-model improvement, medical fine-tuning, and prompting strategies. The paper reported 86.5% for its best configuration on MedQA; the GPT-4-base (5-shot) comparison listed in the formally published paper was 86.1%, and the model versions and prompt configurations of the two differ.[^11][^12] This shows that a general base model already has capability close to a particular specialized knowledge-QA system, but cannot prove statistical equivalence, diagnostic safety, or satisfaction of clinical regulatory requirements. Medical knowledge must be handled separately from clinical action, clinical evidence, test results, and professional liability.

### 5.3 Video and computer operation: from specialized perception to dynamic action

The Gemini 1.5 Pro announcement said a one-million-token window could hold about one hour of video or eleven hours of audio, and demonstrated content understanding of a 44-minute silent film.[^13] Input length and vendor demonstrations are not continuous industrial monitoring, frame-level localization, or real-time recognition accuracy. Many repetitive tasks with fixed metrics may still use specialized vision models.

In January 2025, CUA announced a 38.1% success rate on OSWorld. In June 2026, the OSWorld 2.0 study reported, under conditions of 500 steps, maximum reasoning, and batched tool calls, a full success rate of 20.6% and a partial score of 54.8% for Claude Opus 4.8.[^14][^15] The old and new benchmarks differ in task complexity and evaluation method; one cannot infer model regression from 38.1 falling to 20.6. This case shows that natural-language automation's reduction of the need for specialized scripts is conditional; deterministic processes, exception recovery, transaction idempotency, operational permissions, and acceptance remain substantive R&D objects.

Skydive's robot transfer report currently amounts only to community demos and claims; the specific models and control interfaces, repeat success rates, and safety remain to be verified. It cannot be used to prove that the robotics industry has crossed the economic coverage point, and still less can the rumor of a deleted post be taken as proof of that.

## VI. The price of capability and the remaining life of R&D assets

The Stanford HAI 2025 AI Index report, citing Epoch AI, Artificial Analysis, and other sources, compares the inference price of models reaching GPT-3.5 level (MMLU 64.8): $20 per million tokens in November 2022 and $0.07 in October 2024, a difference of about 286 times.[^16] The two dates are about 23 months apart; the inconsistent duration stated elsewhere on the webpage as "about 18 months" is not repeated. This indicator is a comparison of quotations for different models near a fixed benchmark capability, not a record of price cuts for the same model; nor is it the end-to-end cost of tasks of the same quality. The multiple cannot be multiplied directly onto an R&D budget.

But it provides a basis for observing an important question: the supply price of basic capability can change far faster than the depreciation rate of traditional products. The economic life of specialized R&D is not necessarily equal to the physical life of code, patents, or hardware. When shared capability becomes cheaper, expected revenue from exclusive possession of that capability may fall; but existing customers, data, tests, processes, interfaces, and knowledge may still be valuable.

The upstream does not create capability for free; it amortizes training, data, infrastructure, and post-training investment over a larger market. For an individual downstream team, the marginal cost of re-developing versus purchasing may reverse; for society as a whole, the cost may be transferred, concentrated, and duplicated less, rather than going to zero. Market competition, supplier pricing, open weights, licensing, and lock-in risk must also be considered.

## VII. Turning the "Great Sleep Theory" into a decision model

Define for task j an acceptance vector q*, containing at least quality, latency, safety, reliability, and data governance; define G(t) as the general solution available at time t, and S(t) as the specialized solution. The arrival time of general capability T_g is the time at which G first satisfies q* and is realistically usable; it is a random variable, not a release date. T_s is the time at which the specialized solution is expected to reach the same threshold. If acceptance conditions change, both should be re-estimated.

Let C be the planned R&D cost, A the switching and adaptation cost, R the recoverable value of the R&D output upon arrival, B(t) the actual cash flow of each strategy, O(t) the operating and governance cost, and r the discount rate. The expected economic value of strategy k can be expressed as follows (illustrative; requires real data to estimate):

> V(k) = E[ Σ_t (B_k(t) − O_k(t) − I_k(t))/(1+r)^t + R_k(H)/(1+r)^H ]

I is current-period R&D and adaptation expenditure, and H is the common evaluation horizon; when monthly cash flows are used, r must be a monthly discount rate. Compare V for continued R&D, waiting to purchase, staged investment, and hybrid routes; expenditure already incurred and unrecoverable is a sunk cost and cannot be counted again in future decisions. Waiting carries an option, but may also forfeit the market window, customer relationships, experimental knowledge, and supply independence. This formula is an analytical tool of this essay, not an empirical estimate.

### 7.1 A recalculable thought experiment

Suppose a budget of 50 million yuan, an R&D period of 36 months, with spending evenly distributed; at month 18 a general solution appears that satisfies the same acceptance conditions, with an adaptation cost of 1 million yuan. If there was no prior revenue, residual value, or extra cost, and both routes eventually switch to the general solution:

| Route | Cumulative specialized investment at month 18 | Adaptation investment | Total (10,000 yuan) |
|---|---:|---:|---:|
| Develop first, then switch | 2500 | 100 | 2600 |
| Wait, then adapt | 0 | 100 | 100 |

The difference of 25 million yuan is only the avoidable investment under the assumed scenario, not any real firm's loss, nor the expected return of the waiting strategy. If trial sales, accumulated knowledge, or subsequent migration value R existed before month 18, the difference must be reduced by those returns; if the upstream arrives later than 36 months, prices rise, licensing changes, or the target is never reached, the waiting route may instead be worse.

### 7.2 Staged choices, not indefinite stoppage

| Strategy | Conditions it suits | Main risk |
|---|---|---|
| Develop in-house immediately | Urgent demand, capability differences that can be monetized, data exclusivity, or a hard requirement for self-controlled capability | Capability is commoditized early, before costs are recovered |
| Wait and purchase | Standardized targets, fast upstream iteration, low cost of delayed delivery | Upstream is late, supply lock-in, missed market window |
| Small-step validation, staged commitments | Uncertain technology arrival time, modular delivery | Management cost, overly frequent adjustment |
| In-house plus general combination | Independent verification or physical control is needed, with general solutions suited to the upper layer | Integration complexity and duplicated construction |

The most valuable waiting is not giving up observation but continually maintaining the acceptance set, interfaces, data, supply chain, and test platform, and re-estimating future returns at each milestone. Only the waiting value of reversible investment can be meaningfully compared with the risk of irreversible investment.

## VIII. Which assets are more easily revalued, and which still need to be built

The following are qualitative hypotheses proposed on the basis of mechanism, not an industry probability ranking.

- **More easily covered**: tasks that rely on general knowledge, open semantics, perception, and natural-language decisions; especially functions that every customer must rebuild and whose output can be verified at low cost.
- **Possessing specialized advantage**: high-frequency fixed tasks, strict latency and power constraints, low-resource languages, special sensors, and specialist corpora; small models, rules, and traditional algorithms may remain more economical for a long time.
- **Must be considered independently**: physical execution, production yield, safety certification, field reliability, proprietary data, governance, and legal liability; general models may assist in R&D rather than replace the assets themselves.

One cannot conclude from this that manufacturing and supply chains are forever safe, that software R&D is worthless, or that Unitree does no R&D. If the model upstream uses specialized research to generate training data, verifiers, or better control policies, old investment may also acquire new value through technical inheritance; foundation models themselves also require continuous R&D.

## IX. A long-term research plan: how to test rather than restate

It is suggested to maintain per case: task, acceptance vector, original route and cost, public node, general model version, license and availability, specialized system version, operating budget, independent reproduction, price and actual procurement evidence, R&D investment, remaining usable assets, human intervention, and major failures. Compare quarterly with fixed tasks and versions, and separately record changes in quality thresholds.

Measure at least three things: the time difference to reach the target capability, the total cost per successful task at equal quality, and changes in expected cash flow or actual investment decisions. Cost per successful task should include failed attempts, human verification, integration, governance, serving, and maintenance; zero successes must not be recorded as zero cost. Where corporate disclosure exists, cancellations of projects, budget cuts, or technology migrations can be distinguished from unrelated market causes, and comparable controls sought. Where no data exists, mark it missing rather than filling in an estimated amount as fact.

Counter-evidence includes: specialized systems retaining a long-term quality or cost advantage; the upstream being unable to satisfy safety, reliability, or legal conditions for a long time; specialized outputs themselves contributing to the growth of general capability and yielding considerable returns; early market entry generating cash flow sufficient to cover investment; and expanding demand enlarging the old market instead. A new model reaching some leaderboard threshold can only raise the question of the next economic test.

## X. Conclusion: the fading of scarcity and new objects of R&D

The value of R&D cannot be measured only by whether the specialized system is still needed in the future. Early technology created capability, data, experimental methods, and talent usable at the time, and may become a component of a new generation of general systems. For a firm, whether to keep investing is a decision about future returns and risks; for the history of technology, past contributions are not erased because they are easy to achieve today.

What the "Great Sleep Theory" touches is the option to wait when basic capability advances faster than the payback speed of certain downstream investments, not the claim that not working necessarily beats working. What should be observed in history is how scarcity shifts: from repeatedly building capability, to ensuring that capability reliably, verifiably, and affordably achieves objectives in real environments. How returns are distributed, how jobs change, and how organizations respond require separate social and economic evidence.

---

## Sources and research boundaries

This essay organizes ten representative cases and a fixed-capability price comparison, citing public paper abstracts, official announcements, research reports, and dynamic evaluation tables; no independent reproduction was performed, and no firm-by-firm capital expenditure or asset impairment investigation was completed. Unverified single-model rankings, fine-grained metrics without pinned versions, and community rumors about personnel are not written up as established facts. Webpage snapshots await archiving; see the [source index](../../sources/论/通用智能增长与专用研发资产的提前贬值——兼论大睡理论的技术经济学基础/index.json). Complementary to [On the Internalization of Workflows and the Historical Fading of the Engineering Adaptation Layer](Workflow_Internalization_EN.md), [On the Economics of Reasoning](Reasoning_Economics_EN.md), and [On the Agent Era](Agent_Era_EN.md).

[^1]: Brown et al., Language Models are Few-Shot Learners, 2020. https://arxiv.org/abs/2005.14165
[^2]: Google DeepMind, AI achieves silver-medal standard solving IMO problems, 2024-07-25. https://deepmind.google/blog/ai-solves-imo-problems-at-silver-medal-level/
[^3]: Google DeepMind, Advanced version of Gemini with Deep Think officially achieves gold-medal standard at the IMO, 2025-07-21. https://deepmind.google/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/
[^4]: OpenAI, Hello GPT-4o, 2024-05-13. https://openai.com/index/hello-gpt-4o/
[^5]: Kocmi et al., Findings of the WMT24 General Machine Translation Shared Task, 2024. https://aclanthology.org/2024.wmt-1.1/
[^6]: Deutsch et al., WMT24++: Expanding the Language Coverage of WMT24 to 55 Languages & Dialects, 2025. https://aclanthology.org/2025.findings-acl.634/
[^7]: OpenAI, CLIP: Connecting text and images, 2021. https://openai.com/index/clip/
[^8]: Kirillov et al., Segment Anything, 2023. https://arxiv.org/abs/2304.02643
[^9]: Segment Anything Model (SAM) for Digital Pathology: Assess Zero-shot Segmentation on Whole Slide Imaging, 2023. https://arxiv.org/abs/2304.04155
[^10]: OmniDocBench, public README, v1.6_full end-to-end evaluation table, accessed 2026-12-16. https://github.com/opendatalab/OmniDocBench/blob/main/README.md
[^11]: Singhal et al., Towards Expert-Level Medical Question Answering with Large Language Models, 2023 preprint. https://arxiv.org/abs/2305.09617
[^12]: Singhal et al., Toward expert-level medical question answering with large language models, Nature Medicine, 2025. https://www.nature.com/articles/s41591-024-03423-7
[^13]: Google, Our next-generation model: Gemini 1.5, 2024-02-15. https://blog.google/innovation-and-ai/products/google-gemini-next-generation-model-february-2024/
[^14]: OpenAI, Computer-Using Agent, 2025-01-23. https://openai.com/index/computer-using-agent/
[^15]: OSWorld2.0: Benchmarking Computer Use Agents on Long-Horizon Real-World Tasks, 2026-06. https://arxiv.org/abs/2606.29537
[^16]: Stanford HAI, 2025 AI Index Report, Research and Development. https://hai.stanford.edu/ai-index/2025-ai-index-report/research-and-development
