# Workflow Internalization and the Historical Fading of the Engineering Adaptation Layer

> First draft: 2026-12-16. Starting from thirteen classes of cases from 2022–2026, this essay examines how growing model capability changes the division of labor among human orchestration, specialized modules, and general-purpose runtimes. "Workflow Internalization" is an analytical term proposed in this essay, not an established academic term. This essay does not presuppose that all engineering will eventually disappear, nor does it treat a product's one-click experience as evidence of an end-to-end neural architecture.

## I. The question: from adapting to machines to machines adapting to people

On 2026-12-16, a Chinese-language technical group held a discussion around xQc, Skydive, GPT-6.3 Astra, and the "Great Sleep Theory" (大睡理论). Participants proposed that "engineering is the art of compromise," and held that when more general capabilities appear, the old frameworks of compromise may have completed their historical mission. Others pointed out that old prompts may have side effects on new models and should be continually reexamined. These are community judgments of the moment, not industry-level statistical conclusions. For the original evidential grades of the usage experiences, technical speculations, and future predictions involved, see the [Anonymized Source Note](../../sources/2026/12/2026-12-16-adaptation-agent-post-labor-community-note.md) and [Annals: December 2026](../../编年/2026/12.md) (Chinese only).

In the history of human–computer interaction, the progression from punched paper tape, assembly, high-level languages, and graphical interfaces to natural-language interfaces can be seen as a process in which part of the adaptation cost shifts from the user to the system. But the older layers have not all disappeared: assembly, compilers, graphics systems, and operating systems each still have their uses. Changes brought by large language models should likewise be understood through this layered history rather than as a simple history of replacement.

This essay defines the engineering adaptation layer as: the transformations, stitching, fixed policies, and coordination mechanisms that developers add in order to compensate for the model's deficiencies at the time in perception, reasoning, control, context, or execution. The object of study is the degree to which a specific task, under specific quality constraints, depends on these mechanisms — not the number of workflows itself.

## II. Three different kinds of internalization

| Type | Criterion | What cannot be inferred from it |
|---|---|---|
| A: Capability internalization | The model directly receives the input that previously entered the original intermediate modules, and produces a result that previously required multiple modules cooperating | That all tasks, languages, and scenarios are reliable; that all underlying computational modules disappear |
| B: Decision internalization | The model itself selects steps, tools, feedback, and context strategies by task, rather than the developer fixing each one | That external tools, execution loops, environments, authorization, and verification disappear |
| C: Interface simplification | A workflow previously borne by users or application developers becomes a general function of a product or API | That the backend implementation necessarily consists of only one model; that complexity has vanished from the whole system |

The three can occur simultaneously. Strong evidence for A should come from architecture disclosure or controlled ablation; for B, one should compare the same model under different harnesses; C can be confirmed from product and API documentation, but the internal implementation may still be opaque. The old workflows below are representative paths, not the only implementation every project must pass through.

## III. Thirteen historical cases

| # | Task | Former typical workflow | Later node | Type and evidence | Still must be retained or verified |
|---|---|---|---|---|---|
| 1 | Real-time voice conversation | ASR → text LLM → TTS | GPT-4o, 2024-05-13 | A, vendor explicitly contrasts architectures[^1] | Audio transport, echo handling, interruption, latency, and safety |
| 2 | Complex reasoning | CoT examples, human decomposition, multi-round generation | o1, 2024-09-12 | A/B, training method and usage guide[^2][^3][^4] | External calculators, search, formal verification |
| 3 | Document understanding | OCR, layout analysis, reading order, semantic parsing | Donut precursor; GPT-5.4 guide, 2026-03 | A/C, paper and vendor guide[^5][^6] | Verbatim collation, source coordinates, rechecking of dense pages |
| 4 | Long-document analysis | Chunking, vectorization, retrieval, reranking, stitching | Gemini 1.5, 2024-02-15 | A/C, long-context specifications and technical report[^7][^8] | Very large knowledge bases, access permissions, dynamic updates, cost |
| 5 | Structured output | Prompts, regex, parsing, validation, retries | Structured Outputs, 2024-08-06 | C, training and constrained decoding combined[^9] | Business semantics, refusals, truncation, exception handling |
| 6 | Automated research | Search, webpage extraction, fixed multi-round summarization | Deep Research, 2025-02 | B/C, product and training descriptions[^10] | Browser, Python, source checking, fact verification |
| 7 | Text layout in images | Overlaying text after image generation, retouching | GPT-4o native image generation, 2025-03-25 | A/C, native architecture disclosure and product examples[^11][^12] | Precise typefaces, long text, vector and print control |
| 8 | Character consistency | LoRA, IP-Adapter, ControlNet, repeated redrawing | Nano Banana, 2025-08-26 | C (candidate for capability internalization), product examples[^13][^14][^15] | Fine-grained pose, batch reproducibility, custom model training |
| 9 | Natural-language image editing | Masks, inpainting, sampling parameters, post-processing | Nano Banana, 2025-08-26 | C (candidate for capability internalization), conversational editing interface[^15] | Pixel precision, layers, determinism, and protection of unmodified regions |
| 10 | Video audio–visual sync | Silent video, dubbing, lip sync, sound effects and alignment | Veo 3 (2025-05-20); Veo 3.1 (10-15) | A/C, native audio capability announcement[^16][^17] | Multi-shot editing, precise mixing, dialogue stability |
| 11 | Video content editing | Segmentation, frame-by-frame processing, temporal consistency repair | Gemini Omni Flash, 2026-05-19 | C (candidate for capability internalization), multimodal editing description[^18] | Long-form consistency, precise local edits, rights to source material |
| 12 | Long-horizon autonomous execution | External loops, continually re-sending context, fixed task decomposition | GPT-6.3 Astra Persistent Mode, 2026-12-11 | B/C, product and API beta documentation[^19][^20] | Persistent state, budget, cancellation, recovery, and audit |
| 13 | General Agent scheduling | Fixed policies, dedicated tool sets, unified timeouts, automatic context compaction | Freehand, 2026-12-01 UTC | B, the authors' controlled comparison[^21][^22][^23] | Sandbox, permissions, resource ceilings, acceptance, and reruns |

The nodes in this table are not productivity experiments under identical conditions, and one cannot derive an industry substitution rate from the number of rows; items 8 and 9 are two functions of the same product, and item 10 is a media-generation model rather than a general language model. They are included in the comparison because their interaction and capability integration share a common mechanism, not because they share one underlying architecture.

## IV. The strongest architectural evidence: real-time voice

ChatGPT's voice mode in 2023 used a three-stage chain of speech recognition, language model, and speech synthesis. OpenAI's GPT-4o announcement of 2024-05-13 explicitly contrasts with this architecture, stating that the new model is trained end-to-end on text, vision, and audio, with a single neural network handling inputs and outputs across modalities. The old pipeline's text intermediary may discard information such as intonation, multiple voices, and background sound; the new path can reduce this explicit information bottleneck.[^1]

This differs from simply wrapping three services inside one button. Here there is direct vendor evidence of an architectural contrast. However, a real-time product still requires network transport, audio devices, and interaction control, and the model's capability at launch does not mean every interface was fully opened on the same day. End-to-end training must not be misread as the absence of any external software.

## V. Reasoning and long context: from manually supplying methods to the model organizing them itself

Wei et al.'s CoT research in 2022 showed that prompts containing reasoning examples can improve large models' performance on some complex tasks. In 2024, o1 learned through reinforcement learning to reason at length before answering; subsequent official guidance advised against mechanically demanding that reasoning models think step by step.[^2][^3][^4] This constitutes a concrete historical reversal: prompting tricks once used to compensate for model deficiencies may become superfluous on newer models. But task constraints, examples, tools, and independent verification do not thereby cease to be valid; nor does internal reasoning mean that tree-of-thought, voting, and search methods have been absorbed item by item into the weights.

The 2020 RAG paper already combined parametric memory with external retrieval.[^24] In early short-context LLM applications, developers commonly split long texts into fragments and selected material through indexing and retrieval. In February 2024, Gemini 1.5 Pro announced a 128k standard context and a 1M private-test window, and in March the technical report described a research retrieval experiment up to 10M tokens.[^7][^8] This gave tasks over a bounded corpus that could fit in context the chance to analyze the full text directly. The 10M retrieval experiment is not equivalent to the commercial specification of the time, and still less does it prove that complex cross-document reasoning is equally effective at that length. A knowledge base's access control, freshness, evidence localization, and economics may still make RAG preferable to full-text input.

Structured output is an important counterexample: OpenAI Structured Outputs in 2024 did not rely on model training alone but also employed dynamic constrained decoding.[^9] What disappeared is the need for application developers themselves to handle masses of format errors; the constraint computation remains in the service layer. Conforming to a schema does not guarantee that field facts are accurate, and still less that business rules are satisfied.

## VI. Perception and media: from specialized pipelines to natural-language interfaces

### Documents

Donut (preprint 2021, published 2022) already explored end-to-end visual document understanding without relying on external OCR.[^5] The official guide for GPT-5.4 in 2026 states that complex scans, tables, charts, and the like that previously required a combination of OCR, layout analysis, and specialized parsers can in many cases be understood in a single model call.[^6] The former is a pioneer of specialized models; the latter shows that the same class of capability has entered the application scope of general models. No controlled comparison of the two was made on the same classical-text dataset, so this is not used to claim that general models replace all OCR. Variant characters, interlinear commentary, page-center margins, punctuation circles, and damage in classical texts must retain page-level evidence and human or independent collation mechanisms.

### Images

ControlNet (2023-02) provides spatial conditional control, IP-Adapter (2023-08) provides image-prompt adaptation, and LoRA, masks, and inpainting also became components of common workflows at the time.[^13][^14] GPT-4o native image generation in March 2025 combined text rendering, context, and image transformation; in August, Nano Banana brought reference-image character consistency and conversational editing to ordinary users.[^11][^12][^15]

Here there are both native capabilities explicitly disclosed by the vendor and interface simplifications that can only be confirmed from product functions. One cannot infer backwards that Nano Banana contains no separate internal components; nor can one consider a single example equivalent to strict pose conditions, the same person appearing consistently across hundreds of frames, or pixel-level repair requirements. Node-based tools such as ComfyUI can still play a role in repeated production, local control, and local deployment.

### Video

Veo 3 had already announced in May 2025 the capability to generate sound, dialogue, and ambient audio alongside video; in October, Veo 3.1 extended audio to more Flow features.[^16][^17] The node of native audio–visual synthesis should therefore be moved earlier to May, not first attributed to 3.1. In May 2026, Gemini Omni Flash in Flow further combined multimodal references with natural-language editing.[^18] These features shorten the explicit process of producing a single clip, but do not prove that feature-length production, shot management, multi-track mixing, and frame-by-frame control can be entirely eliminated. Public product examples and vendor evaluations also cannot replace independent measurement of quality, cost, and stability.

## VII. From workflow orchestration to action decisions: Deep Research and Persistent Mode

The official description of Deep Research in February 2025 shows that the model, having undergone reinforcement learning on browsing and reasoning tasks, can adjust research steps according to retrieval results, return to earlier stages, and use Python.[^10] This means developers need not pre-write a fixed search–summarize DAG for each research run; but webpage retrieval, computation, citation, and report delivery are still supported by the complete system. What this proves is that part of the research decisions have been delegated to the model, not that a factual database has been written into the model.

On 2026-12-11, GPT-6.3 Astra introduced Persistent Mode, with persistent reasoning in the Responses API in beta, allowing a single task a deadline budget of up to 24 hours.[^19][^20] This moves part of the execution persistence formerly controlled by an external loop into the model and its service interface. An upper bound on the time budget is not a guarantee of completion time, nor proof of long-term state recovery, background scheduling, or the absence of any need for human acceptance. See [Treatise: Agent Memory State and Recoverability](../treatises/Agent记忆状态与可恢复性_EN.md).

## VIII. Freehand: a testable experiment on the reversal of the adaptation layer's utility

Freehand was first submitted on 2026-12-01 18:59 UTC and revised to v2 on December 9. It hands more of the choice of policy, tool construction, command timeouts, and context organization to the model, while retaining a roughly 200-word runtime description, Bash, model-manageable context, and resource metering.[^21][^22][^23]

Both the v2 abstract and the project page report: across 11 comparisons spanning three frontier model families and five domains, an average lead of 5.1 percentage points over the original vendor harnesses and an average cost reduction of 45%; in controlled reruns, other harnesses averaged 17%–62% longer. In the Terminal-Bench 4 comparison, the original vendor harnesses led by 5.1–6.7 percentage points for three weaker models, while three frontier models using Freehand led by 2.5–7.6 percentage points (the project page states that each bar is the average of five rounds). All of these are reported by the authors and have not been independently reproduced by this book; the cost baselines of the early material and the revised version must be kept separate, and figures from different versions must not be merged.[^21][^22]

| Object of constraint | When capability is insufficient | When capability is sufficient |
|---|---|---|
| Fixed policies and processes | May reduce search space and error rates | May constrain better dynamic policies |
| Dedicated tool sets | Lower operational difficulty | May introduce duplicate calls or limit combinations |
| Fixed context compaction | Controls length and cost | May prematurely discard task-relevant evidence |
| Permissions, audit, and sandbox | Necessary institutional boundaries | Still require enforcement independent of the model's own wishes |

Freehand does not provide its own sandbox or action approval, and the project explicitly warns that untrusted code must be executed in an isolated environment.[^23] It is therefore not a harness-less or governance-less model, but a re-division of labor between strategic decisions and the necessary execution facilities. This study supports a conditional claim that "the old adaptation layer may reverse into a burden"; it does not prove that every application should remove policy assistance.

## IX. The connection to "The Bitter Lesson" and its limits

Richard Sutton's "The Bitter Lesson" (2019-03-13) summarizes the lesson of the history of AI: leveraging growing computational resources to achieve long-term progress through search and learning, and reflecting on an over-reliance on human-embedded domain knowledge.[^25] Workflow internalization is connected to this idea, but is not a direct mathematical corollary of it. General learning can reduce human policy design, and constrained decoding, retrieval, compilers, and formal verification may also advance together with models rather than being replaced by them.

This essay proposes the following mechanism to be tested:

1. While model capability is still insufficient, specialized modules and human orchestration provide compensation.
2. As the model's training, context, reasoning, and tool-use capabilities grow, part of that compensation can be performed autonomously by the model.
3. If the old fixed policies are still designed for the old model, they may introduce extra cost or limit adaptability.
4. The system re-stratifies as capability changes: policy assistance weakens, while execution and verification facilities persist or strengthen.

This mechanism does not necessarily move in one direction: rising quality thresholds, the introduction of new tasks, model generation changes, or shifts in safety costs may all re-increase the demand for external engineering. A strong model does not mean the model must perform all computation itself.

## X. How to turn the "Great Sleep Theory" into a falsifiable research proposition

Rather than predicting that some framework will inevitably disappear, it is better to record concrete adaptation costs and continually make comparisons under identical conditions. For each case it is suggested to maintain the following fields: task, original system architecture, model and version, workflow version, date, allowed tools and permissions, input material, acceptance criteria, success rate, retries, human intervention, total latency, total cost, residual errors, evidence source, and availability status.

Compare at least three groups: old model + old workflow, new model + old workflow, new model + simplified workflow. Where necessary, add old model + simplified workflow to form a two-by-two comparison. Use the same task set, multiple runs, fixed permissions, and fixed quality thresholds to distinguish the model-upgrade effect from the framework-change effect.

Cost per successful task can be defined as the total cost of all attempts and human acceptance divided by the number of tasks that pass acceptance; zero successes should be marked as not computable rather than as zero cost. Severe errors, permission violations, recovery capability, and data protection must also be listed separately, and major risks must not be offset by an average score.

If the new model plus the old workflow still yields a stable gain, or if reliability, budget, or control precision deteriorates markedly after simplification, that is counter-evidence limiting the "internalization" hypothesis. Only if the simplified workflow is superior under the same quality and governance boundaries does it support the fading of the adaptation layer for that task. As for whether to continue R&D, wait for upstream capability, or pursue both in parallel, one must compare the option value of waiting, current returns, opportunity cost, R&D migration risk, and actual delivery obligations; "the Great Sleep" cannot substitute for concrete investment and engineering judgment.

## XI. The value of engineering and the place of people

What deserves to fade in history is the labor of having to accommodate machine defects, not the value of human understanding of the world, creation of works, and aesthetic judgment. Process design, model selection, and operational craft in engineering once brought real gains and do not lose their historical significance of the time merely because later technology became widespread. Treating skill scarcity as a qualification for use is a target of community criticism, but one cannot generalize from this to the psychology of practitioners or declare that employment will inevitably disappear.

Capability internalization and decision internalization must also be separated from the attribution of responsibility: who sets goals, authorizes actions, bears consequences, decides acceptance, and distributes the fruits of production belongs to institutional and social choices, not to a natural corollary of the model capability curve.

Engineering has not ended; its object is changing. From specifying each step for the model in advance, to providing the model with a reliable action environment, verifiable feedback, and authorization boundaries that cannot be crossed, is one possible long-term direction of evolution. A problem that today needs a dedicated project may tomorrow need only one interface; but the simplicity of the interface does not mean the material and institutional conditions behind it no longer matter.

---

## Sources and research boundaries

Sister essay: [On the Growth of General Intelligence and the Premature Devaluation of Specialized R&D Assets — with a note on the techno-economic foundations of the Great Sleep Theory](AGI_Growth_and_RD_Asset_Devaluation_EN.md), which uses ten cases and a research-and-development decision model to examine capability coverage and the repricing of R&D capital.

The main text draws on public papers, project pages, official releases, and developer guides, combined with anonymized community source material of 2026-12-16. No independent benchmark reproduction was performed, nor was a representative industry sample established; the cases serve mainly to display mechanisms, and there may be selection bias toward successful cases. Webpage snapshots are still pending archiving (snapshot pending); see the [source index](../../sources/论/工作流内化与工程适配层的历史消退/index.json). This essay is complementary to [On the Agent Era](Agent_Era_EN.md), [On the Economics of Reasoning](Reasoning_Economics_EN.md), and [Treatise: Community Culture](../treatises/社区文化_EN.md). Later updates should preserve the original forecast time points and the original evidential grades.

[^1]: OpenAI, Hello GPT-4o, 2024-05-13. https://openai.com/index/hello-gpt-4o/
[^2]: Wei et al., Chain-of-Thought Prompting Elicits Reasoning in Large Language Models, 2022. https://arxiv.org/abs/2201.11903
[^3]: OpenAI, Learning to reason with LLMs, 2024-09-12. https://openai.com/index/learning-to-reason-with-llms/
[^4]: OpenAI API, Reasoning best practices. https://developers.openai.com/api/docs/guides/reasoning-best-practices
[^5]: Kim et al., OCR-free Document Understanding Transformer, arXiv 2021 / ECCV 2022. https://arxiv.org/abs/2111.15664
[^6]: OpenAI Cookbook, Getting the Most out of GPT-5.4 for Vision and Document Understanding, 2026. https://developers.openai.com/cookbook/examples/multimodal/document_and_multimodal_understanding_tips
[^7]: Google, Introducing Gemini 1.5, 2024-02-15. https://blog.google/innovation-and-ai/products/google-gemini-next-generation-model-february-2024/
[^8]: Gemini Team, Gemini 1.5 technical report, 2024. https://arxiv.org/abs/2403.05530
[^9]: OpenAI, Introducing Structured Outputs in the API, 2024-08-06. https://openai.com/index/introducing-structured-outputs-in-the-api/
[^10]: OpenAI, Introducing deep research, 2025-02. https://openai.com/index/introducing-deep-research/
[^11]: OpenAI, Introducing 4o Image Generation, 2025-03-25. https://openai.com/index/introducing-4o-image-generation/
[^12]: OpenAI, Addendum to GPT-4o System Card: 4o image generation. https://openai.com/index/gpt-4o-image-generation-system-card-addendum/
[^13]: Zhang et al., Adding Conditional Control to Text-to-Image Diffusion Models, 2023. https://arxiv.org/abs/2302.05543
[^14]: Ye et al., IP-Adapter: Text Compatible Image Prompt Adapter for Text-to-Image Diffusion Models, 2023. https://arxiv.org/abs/2308.06721
[^15]: Google, Nano Banana image editing upgrade, 2025-08-26. https://blog.google/products-and-platforms/products/gemini/updated-image-editing-model/
[^16]: Google, Fuel your creativity with new generative media models and tools, 2025-05-20. https://blog.google/innovation-and-ai/products/generative-media-models-io-2025/
[^17]: Google, Bringing new Veo 3.1 updates into Flow to edit AI video, 2025-10-15. https://blog.google/innovation-and-ai/products/veo-updates-flow/
[^18]: Google, Introducing Gemini Omni for Google Flow and Flow Music, 2026-05-19. https://blog.google/innovation-and-ai/models-and-research/google-labs/flow-updates/
[^19]: OpenAI, Introducing GPT-6.3 Astra, 2026-12-11. https://openai.com/index/introducing-gpt-6-3-astra/
[^20]: OpenAI API, Persistent reasoning. https://developers.openai.com/api/docs/guides/persistent-reasoning?site_locale=en
[^21]: Zeng et al., Freehand: The Bitter Lesson Comes to Agent Harnesses, arXiv:2612.02442v2, 2026-12-09. https://arxiv.org/abs/2612.02442
[^22]: Freehand project page, December 2026. https://microsoft.github.io/FreeHand/
[^23]: Microsoft, FreeHand official repository and README. https://github.com/microsoft/FreeHand
[^24]: Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, 2020. https://arxiv.org/abs/2005.11401
[^25]: Richard Sutton, The Bitter Lesson, 2019-03-13. https://bitterlesson.ai/
