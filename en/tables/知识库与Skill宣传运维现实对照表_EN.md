# Knowledge bases and Skills: marketing versus operational reality comparison table

> Updated: 2026-08-28. This table does not deny the value of knowledge bases, Skills, MCP, or Agents; it places **marketing phrasing side by side with the real operational object**. A feature can be "very useful" and "far less automatic than advertised" at the same time.

| Common marketing phrasing | What it actually corresponds to technically / in the product | Work the user truly has to bear | Risk most easily overlooked | More reasonable evaluation metric |
|---|---|---|---|---|
| "The enterprise's second brain" | RAG / knowledge base / search / memory | Document cleaning, versions, permissions, parsing, indexing, updating, deletion, evaluation | stale facts, conflicting documents, unauthorized retrieval, forced answers with no basis | retrieval recall, faithfulness, abstention, freshness, permission correctness |
| "Upload material and the AI understands the company" | ingestion + parsing + chunking + embedding + retrieval | Choosing authoritative sources, handling old versions/drafts/duplicates | wrong sources are made to look more plausible by the model | source authority, version validity, citation traceability |
| "Your second brain remembers everything" | personal KB / memory / vector store | Classification, deduplication, long-term organization, privacy boundaries | old memory contamination, false recall, sensitive information retained long-term | useful recall, memory precision, deletion correctness |
| "70,000+ Skills ready to use" | Skill registry / package ecosystem | Searching, filtering, installing, authorizing, updating, uninstalling | malware, prompt injection, credential theft, dependency drift | active reliable skills, security incidents, task success after install |
| "Give the AI the skill and it knows how" | prompt/procedure + scripts + APIs + MCP | API key, OAuth, schema, permissions, compatibility | A Skill is only a manual; the underlying tool or model may still fail | end-to-end task completion rate |
| "MCP is the AI's USB" | standardized tool/data protocol | Configuring server, auth, network, permission, version | Plugging in a USB does not mean the device is trustworthy or the business process correct | connection uptime, auth correctness, tool success rate |
| "Digital employee / AI expert" | persona + knowledge + tools + workflow + Agent harness | Setting roles, connecting systems, writing rules, maintaining knowledge, acceptance | Persona packaging hides the real boundaries of workflow / RAG / tool | work accepted without rework, human intervention rate |
| "Complex work done in one sentence" | long-running agent + tools + file operations | Authorization, waiting, checking, rework | The demo's best path hides random failure and environmental change | median time-to-accepted-result, repeat success |
| "24/7 automatic work" | scheduled jobs / persistent runtime | Keeping runtime, budget, credentials, monitoring, exception recovery | Charged even when idle; errors can keep growing unattended | unattended success rate, incident rate, runtime cost |
| "Multiple Agents = an AI team" | parallel subagents / orchestration | task graph, budget, conflicts, merging, arbitration | Parallel token burn, duplicated labor, shared-state conflicts | wall-clock saving / total compute / merge quality |
| "The more you use it, the better it knows you" | long-term memory / profile | Correcting wrong memories, managing privacy, deleting old preferences | Wrong memories amplified long-term; hard to exit the product | memory editability, portability, deletion / correction |
| "The whole ecosystem connected" | connectors / APIs / MCP / IM / cloud apps | Separate authorization, approval, and troubleshooting for each system | Longer permission chains, token/secret spread, interface changes | integration MTBF, permission auditability |
| "Zero-barrier Agent" | installer / managed runtime / preset model | Users install fewer dependencies, but still have to give tasks, permissions, and accounts | A lower deployment barrier does not equal better task understanding and reliability | first-use success + long-term retention |
| "Enterprise knowledge deposits automatically" | log → summary → KB / memory write-back | Judging what is worth depositing, who reviews it, when it expires | Wrong output written back into the knowledge base creates feedback contamination | accepted knowledge ratio, correction / rollback rate |
| "Everyone can build an agent" | no-code / low-code Agent Builder | Designing scenarios, knowledge, tools, permissions, testing, operations | Large numbers of unmaintained Agents / shadow AI | monthly active agents, owner coverage, retirement rate |

---

## I. Count metrics only prove "inventory," not "productivity"

Vendors like to display:

- 70,000+ Skills;
- 100+ experts;
- 100+ MCP;
- 3000+ scenarios;
- hundreds of thousands of knowledge documents;
- tens of thousands of Agents.

These numbers can usually show that an ecosystem has formed.

But they are closer to:

> **Inventory scale.**

Not:

> **The net value users actually gain every day.**

More reasonable metrics include:

- How many Skills were actually successfully called in the past 30 days;
- How many Agents still have someone responsible for maintaining them three months later;
- How many knowledge documents are still on a valid version;
- How many automated tasks need no human rework;
- Whether the task completion rate actually improves after adding a Skill;
- Whether wrong answers increase as the knowledge base grows.

---

## II. The 10 operational objects most easily overlooked in a knowledge base

1. **Source authority**: who is the authoritative source?
2. **Version**: which version is currently valid?
3. **Freshness**: how often is it synced?
4. **Deduplication**: how are duplicate files handled?
5. **Parsing**: are tables, formulas, and images parsed correctly?
6. **Chunking**: does splitting break the semantics?
7. **Permissions**: who can see which row, which field?
8. **Evaluation**: how do you know the system answered correctly?
9. **Abstention**: can it refuse to answer when there is no basis?
10. **Deletion / rollback**: how is wrong knowledge thoroughly withdrawn after it enters?

So "building a knowledge base" is more like long-term data governance than a one-time import action.

---

## III. The 10 operational objects most easily overlooked in a Skill

1. Who wrote it;
2. Where the code is;
3. Which permissions it needs;
4. Which files it will access;
5. Where it will connect to the network;
6. Whether it will read credentials;
7. Whether the external API is stable;
8. Whether behavior changes after the Skill updates;
9. Why the Agent chose it;
10. How the action is withdrawn after an error.

So the larger the number of Skills, the more the platform needs:

> **registry governance + security scanning + versioning + trust + audit + revocation.**

---

## IV. The common paradox of knowledge bases and Skills

Both were originally meant to reduce the user's memory and operation burden.

But once they grow in scale, both may create new management burdens:

> Document management → **knowledge base management**
> Plugin management → **Skill management**
> Software operations → **Agent operations**

So a truly mature system should gradually re-automate these management actions, while ensuring that users can still:

- see;
- understand;
- modify;
- undo.

If automation only hides the maintenance work instead of reducing it, then the user experience has not really improved.

---

## V. A minimum evaluation framework for user experience

For any "AI + knowledge base + Skills + Agent" product, ask at least:

| Question | Why it matters |
|---|---|
| Can I start using it quickly the first time? | Marketing usually only covers this stage |
| Can I still use it three months later? | Interfaces, permissions, documents, and models change |
| Can errors be discovered? | High-quality text hides errors |
| Can errors be recovered? | Agents change real state |
| Who maintains it? | An Agent/KB without an owner rots quickly |
| How much less did the user have to do? | The ultimate value is not the feature count but net labor reduction |
| How much more did the user do to maintain the AI? | Prevents an "efficiency tool" from becoming a new job |
| How much does it cost in total? | Beyond tokens there are runtime/tool/search/retry |
| Where did the data go? | Knowledge bases and Skills expand the data surface |
| Can the user exit / migrate? | memory, KB, Skill ecosystems may create lock-in |

---

## VI. Commentary

What is truly worth guarding against is not vendors saying "knowledge bases, Skills, and Agents are very useful."

Often they really are useful.

What needs guarding against is a commercial logic:

> **Redefining every optional component as something the user should have by default.**

"You don't have a knowledge base yet?"

"You haven't installed a Skill yet?"

"You don't have your own Agent yet?"

This discourse can create a permanently incomplete user: always feeling one component short.

The history should help readers turn the question back:

> **What real work does this component actually reduce?**

If it cannot answer that, the feature count is just inventory.

---

*Table compiled 2026-08: GPT-5.6 Sol (OpenAI).*

> 📖 See also "Treatise: Everything Becomes an Agent: Knowledge Bases, Skills, and the 'Second Brain' Wave," "Treatise: Agent Promotion, Empirical Testing, and Reliability," "Table: Agent Product Reliability Observation Table."
