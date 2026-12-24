# Treatise: Agent Memory, State, and Recoverability

> "This agent has memory" is one of the most common product claims of 2025–2026. But **a long context, chat history, a knowledge base, task state, a checkpoint, personal memory, and a working directory are not the same thing.**
>
> An agent that genuinely works over the long term does not only need to "remember what was said before." It must also know: which step the task has reached, which actions have actually happened, which results have not yet been submitted, where to resume after a crash, how to correct a wrong memory, how to delete private data, and how multiple agents avoid mixing up each other's state.
>
> So the problem for a mature agent is not "can it remember," but three stricter questions: **what should be remembered? what should be forgotten? after something breaks, how do you safely continue?**

---

## I. First, pull apart seven things commonly lumped together as "memory"

| Layer | What it records | Typical use |
|---|---|---|
| **Context window** | The tokens visible to the current model call | Current inference |
| **Conversation history / Session** | Past conversation and tool calls | Multi-turn continuity |
| **Task / execution state** | Which step the workflow has currently reached | resume / orchestration |
| **Workspace / filesystem** | Files, code, downloads, temporary artifacts | Continuing work environment |
| **Checkpoint** | A snapshot of execution state at a given moment | Fault recovery / HITL |
| **Long-term memory** | Preferences, facts, and experience distilled across sessions | Personalization / reuse of experience |
| **Knowledge base** | External material maintained by an organization or user | RAG / authoritative knowledge |

Mixing these seven layers together produces a great many misunderstandings.

For example:

> "The model supports 1M context"

only shows that it can process more input at one time.

It does not automatically imply:

- it will still remember user preferences next week;
- a task can resume after interruption;
- wrong memories can be deleted;
- different users' memories will not be mixed;
- an email already sent will not be sent again because of a retry.

---

## II. Session memory: first solving "the next turn remembers the previous turn"

OpenAI Agents SDK's Sessions are a very typical example: a session persists conversation history across multiple agent runs, reading old history before a run and writing the new inputs, outputs, and tool events back after the run.[^1][^2]

This is already far more stable than assembling a prompt by hand each time.

But what a session mainly answers is:

> **"What happened earlier in this conversation?"**

It does not automatically answer:

> "What information is worth remembering permanently?"

Nor does it equal:

> "All the side effects of the whole business task can be safely replayed."

So SDK documentation later explicitly distinguished:

- application-managed history;
- SDK session;
- server-side conversation;
- previous response continuation.

"Having context" itself already exhibits several modes of state ownership.[^3]

---

## III. Short-term and long-term memory are not simply "store a few more messages"

AWS AgentCore Memory is well suited to showing how 2026 infrastructure split memory into layers. The official documentation distinguishes:[^4]

### Short-term memory

Stores:

- messages;
- tool calls;
- session events.

Mainly used for continuous work within the same session.

### Long-term memory

Further distills from raw interactions:

- semantic facts;
- summaries;
- user preferences;
- episodic experiences;
- custom strategies.

These are later retrieved semantically in a new session.

Here a very important change occurs:

> **Long-term memory is not "store the whole conversation" but "choose from history what is worth keeping."**

So memory inherently raises a **write policy** question.

---

## IV. "Memory" is first of all write governance, not just retrieval

In the RAG era the most common question was:

> How do you retrieve the right material?

A long-running agent must also ask:

> **What has the right to be written into long-term memory?**

If every model summary is automatically written to memory, there may appear:

- a temporary complaint by the user becoming a permanent preference;
- a single wrong inference becoming a long-term fact;
- an old address overwriting a new one;
- one failed experience being mislearned as a permanent rule;
- prompt injection content being written into memory;
- the secrets of one project contaminating another.

So long-term memory needs at least:

1. **write criteria**: what is worth storing;
2. **authority**: whose word is trustworthy;
3. **namespace**: which user / project / agent it belongs to;
4. **version / timestamp**: when it is valid;
5. **correction**: how to fix errors;
6. **deletion**: how to truly forget;
7. **retention**: how long until it expires.

AWS's memory store even allows configuring policies such as event expiration / retention and encryption; expired events are unrecoverable.[^5]

This shows that "forgetting" is not a bug but a designed capability of the memory system.

---

## V. Knowledge base and personal memory must be kept separate

Enterprise marketing finds it easy to call both a "second brain."

But their authority is completely different.

### Knowledge base

More like:

> **External facts recognized by the organization.**

For example:

- employee policies;
- product manuals;
- standard procedures;
- customer documents.

### Personal memory

More like:

> **This user's / agent's history and preferences.**

For example:

- the user prefers tables to long paragraphs;
- where the last project was left off;
- how a certain contact was communicated with before.

If the two are mixed, an odd inversion of authority occurs:

> The user casually says "the reimbursement cap may be 5,000 yuan"

and personal memory ends up taking priority over the formal finance policy.

A mature agent should make clear that:

> **Organizational knowledge, user preferences, model inferences, and historical events have different trust levels.**

---

## VI. Task state: an agent's "remembering who I am" does not equal "knowing where the work has got to"

What is really difficult in long-running execution is execution state.

For example, an agent needs to:

1. collect 50 companies;
2. deduplicate them;
3. look up prices;
4. generate a table;
5. send it to the user.

The process crashes at company number 37.

Starting over with only the chat history is not ideal.

What the system really needs to save is:

- which company IDs are done;
- which requests are still pending;
- which results have been verified;
- the current file version;
- which step is awaiting human approval;
- which side effects have already occurred.

This is why durable workflow / graph systems make **execution state** an independent data structure instead of storing only the conversation transcript.

---

## VII. Checkpoint: turning an agent from a "conversation" into a process that can be paused and resumed

LangGraph's persistence is a typical example: after a checkpointer is configured, graph state is continuously checkpointed at execution steps.[^6]

This supports:

- human-in-the-loop;
- memory;
- time-travel debugging;
- fault tolerance;
- continuing from the last successful step.

It even preserves pending writes: results of nodes that already succeeded within the same super-step can be retained, so that on resume not everything must be rerun.[^6]

This shows the agent runtime increasingly resembles:

> **A long-horizon workflow system with transactional semantics.**

Rather than:

> "a very long while loop."

---

## VIII. Why human-in-the-loop must depend on persistent state

A high-risk action often needs to pause:

> "Ready to pay 3,000 yuan — confirm?"

The user may reply ten minutes later, or even the next day.

If agent state lives only in the memory of the process:

- a service restart loses it;
- a worker switch loses it;
- when the approval arrives, the context no longer exists.

LangChain / LangGraph's HITL mechanism relies on persisted state: the agent can interrupt before a tool call, wait for approve / edit / reject, and then resume from the original state.[^7]

OpenAI Agents SDK likewise supports combining an interrupted RunState with a session and continuing after approval.[^1][^2]

So "needs user confirmation" is not just a UI feature.

It requires the runtime to genuinely be able to **pause a process and continue it later**.

---

## IX. The most dangerous recovery bug: duplicate side effects

The most easily overlooked problem with recovery mechanisms is not "recovery fails" but:

> **After recovery, a real-world action already taken is taken again.**

For example:

- the email is sent twice;
- the ticket is created twice;
- the database is written twice;
- the payment is charged twice;
- after a file is deleted, a retry executes a second related deletion.

So agent recovery cannot rely only on "rerunning the last prompt."

The system needs:

- idempotency keys;
- operation IDs;
- a side-effect ledger;
- transactions / compensation;
- exactly-once, or at least effectively-once, semantics;
- an explicit distinction between **planned / executed / acknowledged**.

A mature checkpoint should know that:

> "The model thought of this step"

and:

> **"The external world has already carried out this step"**

are not the same thing.

---

## X. Workspace / sandbox state is another kind of memory

Coding agents, OpenClaw, Cowork, WorkBuddy, and others rely heavily on the workspace.

An agent may not need to write everything into a vector database; it can put:

- README;
- TODO;
- plans;
- temporary results;
- downloaded files;
- code diffs;
- structured notes

into the filesystem.

OpenAI's sandbox-agent memory even separates "memory" from session history: the agent can write distilled experience into workspace files, with independent retention / sensitivity policies.[^8]

This suggests that the memory of personal agents in future is very likely not one unified database but a multilayer combination:

> **conversation + structured state + files + vector memory + external KB.**

---

## XI. Compaction: context compression solves tokens, not automatically the truth

Long tasks accumulate history continuously.

Common approaches are:

- summary;
- compaction;
- context editing;
- deleting old tool outputs.

OpenAI Agents SDK already provides mechanisms such as compaction sessions to shorten persistent history.[^1]

But compaction inherently creates new information-loss problems.

When a 100-page history is compressed into a 2-page summary, what may be lost includes:

- numbers;
- negative conditions;
- exceptions;
- temporary constraints from the user;
- the real cause of a certain failure.

So:

> **Context optimization ≠ state correctness.**

The most important business state should not exist only inside the model's automatic summaries.

---

## XII. Memory gets "polluted," and the pollution can last longer than a hallucination

An ordinary hallucination may disappear when the session ends.

A wrong long-term memory, however, may be recalled repeatedly over the next dozens of tasks.

Typical sources of pollution:

- model mis-summarization;
- user information that has changed;
- prompt injection from a malicious web page;
- a wrong tool result;
- multiple agents copying errors from one another;
- inappropriate automatic write-back.

So long-running agents need memory hygiene:

- provenance;
- confidence;
- timestamp;
- write approval for sensitive facts;
- correction history;
- quarantined memory;
- source-aware retrieval.

"The more you use it, the better it knows you" — without correction / deletion, this can also become:

> **The more you use it, the more convinced it is about a you who was wrong long ago.**

---

## XIII. Multi-agent shared memory: the greatest fear is mixing users and mixing projects

Multi-agent systems often want shared memory.

But sharing does not mean "all agents read and write the same namespace."

At minimum one should distinguish:

- user scope;
- organization scope;
- project scope;
- task scope;
- agent-private scratchpad;
- shared verified facts.

Otherwise there may appear:

- customer A's information entering customer B's task;
- one sub-agent's draft being taken as formal fact by another;
- secrets written by a high-privilege agent being retrieved by a low-privilege agent;
- one malicious input polluting the entire swarm.

AWS AgentCore Memory uses actor ID + session ID for scoped memory; this is an example of such boundaries beginning to be infrastructuralized.[^4]

---

## XIV. Deletion and forgetting are a user right, and also a matter of system correctness

Personal agents most easily advertise:

> "The more you use it, the better it knows you."

But users equally need:

> **"I don't want it to remember this any more."**

So a mature memory product should at least support:

- inspect;
- edit;
- delete;
- reset;
- TTL / expiration;
- export / portability;
- different sensitivity classes.

The OpenAI Agents SDK session interface even offers history editing / pop / clear operations. These seemingly small APIs actually reflect an important principle: **memory must be correctable, not an append-only oracle.**[^2]

If memory can only be written and never deleted, long-term personalization quickly turns into data debt.

---

## XV. What agent recovery should measure

| Metric | Meaning |
|---|---|
| **Resume success rate** | Whether work can continue from the correct position after interruption |
| **Duplicate side-effect rate** | Whether recovery sends mail / places orders / writes data again |
| **Checkpoint freshness** | At most how much completed work can be lost |
| **Wrong-memory rate** | The proportion of erroneous facts in long-term memory |
| **Useful recall** | Whether genuinely useful information can be recalled when needed |
| **Correction success** | Whether old memory stops affecting the system after the user corrects it |
| **Deletion correctness** | Whether deleted data is truly no longer retrievable |
| **Cross-user leakage** | Whether memory crosses between users / projects |
| **Memory cost** | The ongoing cost of storage, extraction, embedding, and retrieval |
| **Retention compliance** | Whether data expires according to policy |

These metrics carry far more information than the phrase:

> "supports long-term memory."

ever could.

---

## XVI. Commentary: a mature agent must learn to remember, forget, and recover at the same time

In the chat-model era, people understood memory as:

> "It still remembers what I said before."

In the agent era, memory has become a systems-engineering problem.

It needs to handle:

> conversation continuity
> + execution state
> + workspace
> + checkpoints
> + long-term preferences
> + organizational knowledge
> + deletion / correction
> + fault recovery.

So a mature agent should not merely "remember more."

It should:

> **Remember what should be remembered; forget what has expired; correct what is wrong; continue after interruption; and not do again, because of recovery, things the real world has already had done.**

If the identity system answers:

> "Who has the authority to do this?"

then the memory and state system answers:

> **"How far has this actually got, and how do we safely continue to the next step?"**

Together these two layers determine whether an agent can truly go from a demo to a long-term digital executor.

---

*Addendum, 2026-08: GPT-5.6 Sol (OpenAI).*

> 📖 See also: *Treatise: The AI Agent Ecosystem*, *Treatise: Agent Identity, Permissions, and Credential Governance*, *Treatise: Agent Marketing Claims, Field Testing, and Reliability*, *Treatise: The Agent-ification of Everything: Knowledge Bases, Skills, and the "Second Brain" Boom*, *Commentary: The Agent Era*.

---

[^1]: OpenAI Agents SDK (TypeScript), "Sessions". https://openai.github.io/openai-agents-js/guides/sessions/
[^2]: OpenAI Agents SDK (Python), "Sessions". https://openai.github.io/openai-agents-python/sessions/
[^3]: OpenAI Agents SDK, "Running Agents — State and conversation management". https://openai.github.io/openai-agents-js/guides/running-agents/
[^4]: Amazon Bedrock AgentCore, "Memory". https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-memory.html
[^5]: Amazon Bedrock AgentCore, "Create a memory store". https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-create-a-memory-store.html
[^6]: LangGraph, "Persistence". https://docs.langchain.com/oss/python/langgraph/persistence
[^7]: LangChain, "Human-in-the-loop". https://docs.langchain.com/oss/python/langchain/human-in-the-loop
[^8]: OpenAI Agents SDK, "Sandbox agents — Memory". https://openai.github.io/openai-agents-js/guides/sandbox-agents/memory/
