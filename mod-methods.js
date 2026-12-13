/* ============================================================
   AGENTIC MENTOR — Methodology modules (Phase 3)
   m25 Spec-Driven Development (Stage 1) · m26 Frameworks (Stage 4, optional)
   Pushes into MODULES / RESOURCES. URLs verified 2026-07-14.
   ============================================================ */

MODULES.push(

/* ================= MOD-25 ================= */
{
  id: "m25", code: "MOD-25", num: "25", prereqs: ["m7"], timeEst: "~1 HR",
  title: "Spec-Driven Development",
  blurb: "The methodology this platform is built with: write the contract first, build to it, evaluate against it — instead of prompting and praying.",
  objective: "Write a buildable spec with machine-checkable acceptance lines, hand it to an agent, and evaluate the result against the spec instead of a feeling.",
  lessons: [
    {
      id: "m25l1",
      title: "The spec is the steering wheel",
      sub: "Vibes-driven prompting plateaus. A spec is what you hand an agent instead of hope.",
      brief: `
<p>Prompt-and-pray works for the first draft of almost anything — and then stalls. You ask for a change, get something close, ask again, get something else close but different, and three iterations later you can't tell if you're converging or wandering. The failure isn't the model. It's that nothing written down says what "done" means, so every round trip re-negotiates the goal from memory.</p>
<p>A <strong>spec</strong> fixes that. It's a short document you write BEFORE the build that says, in checkable terms, what the finished thing must do. Not how — what. The how is the agent's job.</p>
<div class="callout"><span class="co-label">CORE EQUATION</span>
A buildable spec has four parts: OBSERVABLE OUTCOMES (what a user or a test can see working), CONSTRAINTS (what it must respect — performance, security, scope), NON-GOALS (what it deliberately does not do, so nobody "helpfully" adds it), and ACCEPTANCE CHECKS (lines you or a machine can verify true/false). If a line can't be checked, it isn't a spec line — it's a wish.</div>
<h3>Why this is the same idea as m9, one level up</h3>
<p>MOD-09 taught you that a loop needs a completion condition that lives in code, not in the model's self-assessment. A spec is that same discipline applied one level earlier — BEFORE you even start the loop. The spec's acceptance checks become the loop's done-conditions. Write the spec, and you've already answered the question m9l1 asks at every junction: what exactly is done?</p>
<table class="tbl">
<tr><th>Prompt-and-pray</th><th>Spec-driven</th></tr>
<tr><td>"Build me a login page"</td><td>"Login page: email+password form, POSTs to /api/login, shows inline error on 401, redirects to /dashboard on 200 — acceptance: 3 curl cases in TESTS.md all pass"</td></tr>
<tr><td>Judged by "looks right"</td><td>Judged by acceptance checks anyone can re-run</td></tr>
<tr><td>Re-negotiated from memory each round</td><td>Re-read from a file each round — drift is visible, not silent</td></tr>
<tr><td>Scope grows by suggestion</td><td>Non-goals block scope creep explicitly</td></tr>
</table>
<h3>Specs as the unit of delegation</h3>
<p>This is the part that compounds. A spec is not just a planning artifact — it's what you hand to <em>anyone</em> you're delegating to: an agent in this session, a subagent you spin off, or a teammate who joins the project next week. The same document works for all three, because all three need the same thing: what "done" looks like, without you in the room to clarify. If you can't hand your spec to a stranger and get a correct build back, it isn't finished yet.</p>
<div class="callout intel"><span class="co-label">OPERATOR INSIGHT</span>
This platform's own modules are built this way. Every SPEC file under docs/specs/ is a spec: lesson-by-lesson content requirements, hard character rules, an acceptance section. The module you're reading right now was built to one. Spec-driven development isn't a technique you're learning about — it's the technique that produced the page in front of you.</div>
<p>The loop this replaces prompt-and-pray with: <strong>spec &gt; build &gt; evaluate</strong>. Write the spec. Have the agent build to it. Evaluate the result against the spec's acceptance lines, not against your general impression. m25l2 is that loop in detail.</p>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Take a prompt-and-pray request you've made recently ("make it better", "add search", "clean this up"). Rewrite it as a spec: one observable outcome, one constraint, one non-goal, one acceptance check. Notice how much the rewrite forces you to decide that the vague version let you skip.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: What makes a line belong in a spec versus being a wish? <span class="dim">It's checkable — a human or a machine can look at the result and say true or false. "Make it fast" is a wish; "responds in under 200ms for the sample payload" is a spec line.</span>
Q2: Why do non-goals matter as much as goals? <span class="dim">Without them, scope grows by suggestion — every "wouldn't it be nice if" gets built because nothing on paper said no.</span>
Q3: How does a spec's acceptance check relate to m9's completion condition? <span class="dim">They're the same idea at different stages — the spec's acceptance lines become the loop's done-condition once building starts.</span></div>`,
      build: {
        title: "Write a one-page spec for something you'll build this week",
        time: "EST. 20 MIN",
        html: `
<p>Pick something real you intend to build in the next 7 days — a sprint milestone, a script, a small feature. Write SPEC.md with exactly these sections:</p>
<div class="code-wrap"><div class="code-title">SPEC.md — the shape</div>
<pre># SPEC — [name]

OUTCOME: [what a user/test observes working, one sentence]

CONSTRAINTS:
- [performance/security/scope limit]
- [another, if real]

NON-GOALS:
- [something adjacent you are deliberately NOT building]

ACCEPTANCE (must be machine-checkable):
1. [command or check] -&gt; [expected result]
2. [command or check] -&gt; [expected result]
3. [command or check] -&gt; [expected result]
4. [command or check] -&gt; [expected result]
5. [command or check] -&gt; [expected result]</pre></div>
<p>All 5 acceptance lines must be things you (or code) can actually run and get a true/false answer from — not "works well" or "looks good."</p>`
      },
      proof: [
        "SPEC.md exists with an outcome, at least one constraint, at least one non-goal",
        "All 5 acceptance lines are machine-checkable, not vibes",
        "I can name the difference between a spec line and a wish"
      ],
      resources: [
        { type: "docs", title: "Claude Code best practices", desc: "How production sessions turn a stated goal into checkable, verifiable work.", url: "https://code.claude.com/docs/en/best-practices", src: "code.claude.com" },
        { type: "article", title: "Building Effective Agents", desc: "Why clear, checkable task definitions outperform open-ended prompting for agentic work.", url: "https://www.anthropic.com/engineering/building-effective-agents", src: "anthropic.com" },
        { type: "course", title: "Spec-Driven Development with Coding Agents", desc: "DeepLearning.AI course (with JetBrains): constitutions, specs, feature cycles — free to audit.", url: "https://learn.deeplearning.ai/courses/spec-driven-development-with-coding-agents/lesson/8bhg0p/introduction", src: "deeplearning.ai" }
      ]
    },
    {
      id: "m25l2",
      title: "Build to the spec, evaluate against it",
      sub: "The EVALUATE step every sprint already has is spec-checking — this lesson names it.",
      brief: `
<p>A spec that sits in a file does nothing. The value shows up in two moves: turning it into a briefing an agent can act on, and checking the result against it when the agent says it's done.</p>
<h3>Spec lines to agent briefing</h3>
<p>Your spec's ACCEPTANCE section becomes the agent's done-condition almost verbatim — this is the same move m9l1 taught for loops, applied to a whole build instead of one iteration:</p>
<div class="code-wrap"><div class="code-title">PROMPT — briefing built from a spec</div>
<pre>Build to this spec. Do not add anything in NON-GOALS.
When you believe you're done, run every line in ACCEPTANCE
and show me the actual output next to the expected result —
not a summary, the raw output.

[paste SPEC.md]</pre></div>
<h3>Scope discipline: MUV is the spec's MUST column</h3>
<p>If you've run a Shipping Sprint, you've already used this pattern under a different name: MUST/NICE/HARDENING/LATER. The spec's OUTCOME and ACCEPTANCE lines ARE the MUST column. Everything the agent (or you) is tempted to add that isn't in ACCEPTANCE goes to NICE at best — a note, not a task. Scope discipline isn't willpower; it's refusing to build anything the spec didn't ask for.</p>
<div class="callout"><span class="co-label">OPERATOR INSIGHT</span>
Every Shipping Sprint on this platform carries an "EVALUATE WHAT YOU SHIPPED" section. That section is spec-checking wearing a different label — you're rereading the sprint's MUV must-list (its spec) against what actually got built. Once you see the connection, sprint reviews stop feeling like a chore and start feeling like the one step that makes the other five trustworthy.</div>
<h3>When to change the spec vs the build</h3>
<p>Midway through a build you'll often discover the spec itself was wrong — a constraint was unrealistic, an acceptance line tested the wrong thing. That's normal. What's NOT normal is silently building something different from what the spec says and calling it done. <strong>Spec drift is a decision, not an accident.</strong> This repo's own DECISIONS pattern is the model: when a spec changes mid-build, write down what changed and why, the same way this project logs a numbered decision every time the plan moves. A spec you quietly ignored is worse than no spec — it's a false paper trail.</p>
<table class="tbl">
<tr><th>Symptom</th><th>Likely cause</th><th>Fix</th></tr>
<tr><td>Agent built something else entirely</td><td>Spec described activity ("add a search feature") not outcome ("query returns matching titles in under 1s")</td><td>Rewrite OUTCOME as an observable result, not a task name</td></tr>
<tr><td>Agent added extra features unasked</td><td>No NON-GOALS section, or too vague</td><td>List the adjacent things you are NOT building, explicitly</td></tr>
<tr><td>"Done" claimed but acceptance checks weren't run</td><td>Acceptance lines weren't concrete commands/checks</td><td>Rewrite each line as something runnable with a stated expected result</td></tr>
<tr><td>Spec and build have quietly diverged</td><td>Spec changed mid-build with no record</td><td>Log the change as a decision (what changed, why) before continuing</td></tr>
</table>
<div class="callout danger"><span class="co-label">SECURITY NOTE</span>
Specs are where approval gates get written down BEFORE code exists — not bolted on after. If a build touches money, deletion, sending email, or exposing a service to the network, the spec's CONSTRAINTS section is where you require a human-approval step, before any agent starts building. Writing "requires explicit human confirmation before send" into the spec means the agent has no path to skip it — the gate exists in the contract, not just in someone's memory of what they meant.</div>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Take the SPEC.md you wrote in m25l1. Deliberately break one acceptance line (change the expected result to something wrong) and hand the spec to an agent. Watch whether it builds to your broken line or catches the inconsistency. Either result teaches you something about how literally your specs get followed.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Your agent says "done" but you haven't seen the acceptance checks run. What do you do? <span class="dim">Ask for the raw output of every acceptance line, not a summary — "done" without evidence is the model grading itself, exactly what m9l1 warns against.</span>
Q2: Halfway through a build you realize a constraint was wrong. What's the correct move? <span class="dim">Change the spec deliberately and record why (a decision), then continue — not silently build something different and call it done.</span>
Q3: Where do approval gates for risky actions belong? <span class="dim">In the spec's CONSTRAINTS section, written before any code exists — not added after the fact.</span></div>`,
      build: {
        title: "Run one golden-path sprint milestone spec-first",
        time: "EST. 25 MIN",
        html: `
<p>Pick one milestone from any Shipping Sprint you're working through (or about to start). Before building it, write its spec using the SPEC.md shape from m25l1 — outcome, constraints, non-goals, acceptance lines pulled straight from the milestone's stated "check". Hand the spec to an agent as the briefing. When it claims done, make it show you every acceptance line's actual output. Note in SPEC.md whether the build matched the spec on the first pass or needed a recorded change.</p>`
      },
      proof: [
        "One real sprint milestone was built from a spec, not a loose prompt",
        "I saw the raw acceptance-check output, not a summary claim of done",
        "Any spec change I made mid-build is recorded with what changed and why"
      ],
      resources: [
        { type: "docs", title: "Claude Code best practices", desc: "Verification patterns — making an agent show its work against a stated done-condition.", url: "https://code.claude.com/docs/en/best-practices", src: "code.claude.com" },
        { type: "article", title: "Building Effective Agents", desc: "Evaluator-optimizer pattern: build, then evaluate against a fixed target, then repair.", url: "https://www.anthropic.com/engineering/building-effective-agents", src: "anthropic.com" }
      ]
    }
  ]
},

/* ================= MOD-26 ================= */
{
  id: "m26", code: "MOD-26", num: "26", prereqs: ["m9", "m11"], timeEst: "~1.5 HRS", optional: true,
  title: "Frameworks: Graduating from Primitives",
  blurb: "You built loops and RAG from scratch. LangChain, LangGraph, and LlamaIndex package those exact patterns — know when adopting one earns its complexity.",
  objective: "Map LangGraph and LlamaIndex onto the loop and retrieval primitives you already understand, and decide honestly when a framework is worth its cost.",
  lessons: [
    {
      id: "m26l1",
      title: "LangChain and LangGraph",
      sub: "Components-and-integrations vs a graph-shaped agent runtime — and where m9's loop lives inside each.",
      brief: `
<p>MOD-09 had you build a loop by hand: goal, plan, execute, observe, evaluate, repair or finish, with budgets and checkpoints wired in yourself. That was deliberate — you cannot judge whether a framework's abstraction is a shortcut or a trap until you've built the thing it's abstracting. This lesson maps two real frameworks onto ground you already own.</p>
<h3>What each one actually is</h3>
<table class="tbl">
<tr><th>Framework</th><th>What it actually is</th><th>Not this</th></tr>
<tr><td>LangChain</td><td>A standard interface across model providers, plus prebuilt components (tools, retrievers, document loaders) and an agent builder (create_agent)</td><td>Not an orchestration engine by itself — it's the components-and-integrations layer</td></tr>
<tr><td>LangGraph</td><td>A lower-level graph-shaped runtime for long-running, stateful agents: nodes, edges, persisted state</td><td>Not a beginner's first agent tool — it's for when you need explicit control over multi-step state</td></tr>
</table>
<p>Per the current docs, LangChain frames it as "Agent = Model + Harness" — the harness being the prompt, tools, and middleware around a model call. LangGraph sits one level below that: a "low-level orchestration framework and runtime for building, managing, and deploying long-running, stateful agents." They're complementary, not competing — LangChain gives you the parts, LangGraph gives you a way to wire parts into a stateful graph when a single call-and-respond loop isn't enough.</p>
<h3>The mapping onto m9's loop</h3>
<p>This is the part that makes LangGraph legible instead of magical: its vocabulary is m9's loop stages with different labels.</p>
<div class="code-wrap"><div class="code-title">m9's LOOP -&gt; LANGGRAPH'S GRAPH</div>
<pre>m9 stage                LangGraph concept
--------                -----------------
GOAL / PLAN              the graph definition (nodes + edges you wire
                          before running — the plan is the graph shape)
EXECUTE                  a node: a function or model call that does one
                          step of work
OBSERVE                  the state object passed between nodes — each
                          node reads state, does work, returns updates
EVALUATE / REPAIR         a conditional edge: code that inspects state
                          and routes to "repair" node or "finish" node
                          -- the verdict still lives in code, not the
                          model, same rule m9l1 taught
FINISH / ESCALATE         the END node, or a routed "human review" node
CHECKPOINT (m9l2)         a checkpointer: persists state as of each
                          step, keyed to a thread_id, so a run can
                          resume after a crash or interruption instead
                          of starting over</pre></div>
<p>That last row is the one worth sitting with. m9l2 had you write checkpoint.json by hand before every write, specifically so a kill or crash could resume from the last good state. LangGraph's checkpointer does the identical job as a built-in: persist state per step, keyed to a thread, so a long-running agent survives a restart. You already know why that matters — you built the reason from scratch before you saw the shortcut.</p>
<div class="callout intel"><span class="co-label">OPERATOR INSIGHT</span>
Nothing in LangGraph's checkpointing does something m9l2's budget-loop pattern couldn't do by hand. What it adds is packaging: a tested, documented, maintained implementation of the same idea, plus conventions your teammates already recognize. That's the entire pitch of any framework — never fewer decisions, just decisions made once by someone else and shipped as defaults.</div>
<h3>When a framework earns its complexity</h3>
<table class="tbl">
<tr><th>Adopt it when</th><th>Skip it when</th></tr>
<tr><td>Multi-step state that must survive restarts</td><td>A single loop, one tool, one model call — your m9 code is already simpler</td></tr>
<tr><td>You need streaming, human-in-the-loop interrupts, or replay built in</td><td>Clarity matters more than convention — hand-rolled code is easier to read for exactly one use case</td></tr>
<tr><td>A team already shares LangChain/LangGraph conventions</td><td>You're the only one who'll ever read this code</td></tr>
<tr><td>You need many provider integrations out of the box</td><td>You're calling one provider's API you already know well</td></tr>
</table>
<h3>The honest costs</h3>
<p>Frameworks are not free. Three costs worth naming before you adopt one:</p>
<ul>
<li><strong>Abstraction debugging</strong> — when something goes wrong inside a node or a chain, you're debugging through a layer you didn't write, with stack traces that reference the framework's internals, not your logic.</li>
<li><strong>Version churn</strong> — LangChain and LangGraph have moved fast; APIs, import paths, and even documentation URLs have changed release to release (the docs for this lesson were relocated mid-authoring — check the current docs before trusting any specific import path).</li>
<li><strong>Lock-in</strong> — code written against a framework's abstractions is harder to port than code written against a provider's raw API. That's a real cost against a real benefit (portability across providers) — weigh both.</li>
</ul>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Take your m9l2 budget-loop.js. For each of its three systems (budget meter, checkpoint, escalation), write one sentence naming the closest LangGraph concept (from the mapping table above) and one sentence on whether adopting LangGraph would have saved you real code, or just renamed code you'd have written anyway.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: What is LangChain, in one sentence, versus what is LangGraph? <span class="dim">LangChain: a standard model interface plus prebuilt components and integrations. LangGraph: a lower-level graph runtime for stateful, long-running agents built from nodes/edges/state.</span>
Q2: Which m9 rule does a LangGraph conditional edge still have to obey? <span class="dim">The verdict lives in code, not the model's self-assessment — same rule as m9l1, just expressed as a routing function instead of an if-statement.</span>
Q3: Name one real cost of adopting a framework that a from-scratch loop doesn't have. <span class="dim">Any of: debugging through someone else's abstraction, version/API churn, or lock-in to that framework's patterns.</span></div>`,
      build: {
        title: "Map your own loop onto LangGraph's vocabulary",
        time: "EST. 20 MIN",
        html: `
<p>Using your m9l1 LOOP-AUDIT.md or m9l2 budget-loop.js, write MAPPING.md: for each of your loop's stages (goal, execute, observe, evaluate/repair, finish/escalate, checkpoint), name the LangGraph concept it corresponds to (node, edge, state, conditional edge, checkpointer). Then write one honest paragraph: for the task you audited, would LangGraph have been less code than what you wrote, more code, or about the same — and why.</p>`
      },
      proof: [
        "MAPPING.md maps every one of my loop's stages to a named LangGraph concept",
        "I can explain checkpointing in LangGraph using the exact words from m9l2's checkpoint discipline",
        "I wrote an honest verdict on whether the framework would have helped MY task specifically"
      ],
      resources: [
        { type: "docs", title: "LangChain overview", desc: "What LangChain is: model interface, tools, agent harness, create_agent.", url: "https://docs.langchain.com/oss/python/langchain/overview", src: "docs.langchain.com" },
        { type: "docs", title: "LangGraph overview", desc: "The graph model: nodes, edges, state, and how it differs from LangChain.", url: "https://docs.langchain.com/oss/python/langgraph/overview", src: "docs.langchain.com" },
        { type: "docs", title: "LangGraph persistence", desc: "Checkpointers and threads — the built-in version of m9l2's checkpoint discipline.", url: "https://docs.langchain.com/oss/python/langgraph/persistence", src: "docs.langchain.com" },
        { type: "repo", title: "LangGraph (official repository)", desc: "Source, MIT license, release history — check here for current import paths before trusting any snippet.", url: "https://github.com/langchain-ai/langgraph", src: "github.com" },
        { type: "course", title: "Introduction to LangGraph (LangChain Academy)", desc: "The official free course: 55 lessons across graphs, state, memory, streaming, deployment.", url: "https://academy.langchain.com/courses/intro-to-langgraph", src: "academy.langchain.com" }
      ]
    },
    {
      id: "m26l2",
      title: "RAG with frameworks",
      sub: "SPR-19's hand-rolled pipeline, mapped 1:1 onto LangChain and LlamaIndex — same five steps, different plumbing.",
      brief: `
<p>SPR-19 had you build retrieval from primitives: chunk your notes, embed them, store the vectors, retrieve the top matches for a question, and force the answer to cite what it retrieved (refusing when nothing relevant existed). That five-step shape — <strong>chunk, embed, store, retrieve, cite</strong> — is not a simplification of what frameworks do. It IS what frameworks do, with named components and more integrations.</p>
<h3>The 1:1 mapping</h3>
<div class="code-wrap"><div class="code-title">SPR-19 (hand-rolled) -&gt; FRAMEWORK EQUIVALENTS</div>
<pre>SPR-19 step         LangChain              LlamaIndex
-----------         ---------              ----------
chunk (your          document loaders +     data connectors +
notes -&gt; text)        text splitters         node parsers

embed (text -&gt;        embedding model        embedding model
vectors, via          interface (wraps       (same idea, wired
/api/embed)           your provider)          into the index build)

store (index.json    vector store            index (VectorStoreIndex
of {file, text,       interface (wraps       or similar) -- the
vector})              a real vector DB        framework's structure
                       or an in-memory one)    for "data ready to query"

retrieve (cosine      retriever interface     query engine / retriever
top-k over your       (returns docs given     -- same top-k-by-
flat array)           a query)                similarity idea

cite / ground         you still write this    you still write this
(answer prompt        prompt -- frameworks    prompt -- frameworks
forces citation,      don't remove the        don't remove the
refuses if absent)    grounding discipline    grounding discipline</pre></div>
<p>Read that last row twice. It's the honest center of this lesson: <strong>grounding discipline is not something a framework gives you.</strong> LangChain's retriever interface and LlamaIndex's query engine both hand you back some ranked text — what you do with it (force citations, refuse when nothing's relevant, keep the model's claims traceable to the passages) is exactly the work m6 and m10 taught, unchanged. A framework will happily wire up a pipeline that hallucinates fluently and cites nothing, if you let it.</p>
<h3>What the frameworks genuinely add</h3>
<ul>
<li><strong>Loaders/connectors</strong> — SPR-19 walked a folder of .md/.txt files. LlamaIndex's connectors (and LangChain's document loaders) reach into PDFs, SQL databases, Notion, Slack, APIs — hundreds of source formats you would otherwise write a parser for, one at a time.</li>
<li><strong>Splitters</strong> — SPR-19 used a fixed ~300-word paragraph-aligned rule. Framework splitters offer more strategies (semantic splitting, code-aware splitting, recursive splitting by structure) when your fixed rule stops fitting the content.</li>
<li><strong>Retrievers</strong> — beyond flat cosine, framework retrievers plug into real vector databases, hybrid keyword+vector search, and re-ranking — the exact HARDENING path SPR-19's own troubleshooting table names, pre-built.</li>
<li><strong>Integrations</strong> — swapping embedding models or vector stores is a config change instead of a rewrite, if you're touching many providers.</li>
</ul>
<h3>What stays yours no matter which framework you pick</h3>
<table class="tbl">
<tr><th>Stays yours</th><th>Why a framework can't own it</th></tr>
<tr><td>Chunking strategy for YOUR content</td><td>Only you know whether your documents are prose, code, or transcripts — the right split is a judgment call</td></tr>
<tr><td>Eval (MOD-10)</td><td>Whether retrieval is actually good for your questions is measured with your own 20-case eval, not a framework default</td></tr>
<tr><td>Grounding discipline (MOD-06)</td><td>Refusal on absent answers and citation requirements are prompt/logic you write regardless of plumbing</td></tr>
</table>
<div class="callout danger"><span class="co-label">HONEST COST</span>
Framework RAG pipelines are easy to get running and easy to trust too much. A five-line quickstart that returns an answer is not evidence the answer is grounded — SPR-19's refusal test (ask something your notes don't cover, require a refusal, not an invention) is exactly as necessary on a framework pipeline as on a hand-rolled one. Run it either way.</div>
<table class="tbl">
<tr><th>Symptom</th><th>Likely cause</th><th>Fix</th></tr>
<tr><td>Import error after following a tutorial</td><td>Version/import path churn — both frameworks have restructured packages across releases</td><td>Check the current docs for your installed version; pin a version in your project once it works</td></tr>
<tr><td>Quickstart answers fluently but cites nothing</td><td>Default chain/query engine has no grounding requirement wired in</td><td>Add an explicit "cite the source, refuse if absent" instruction — the framework doesn't add this for you</td></tr>
<tr><td>Retrieval quality worse than your SPR-19 version</td><td>Default chunking strategy doesn't fit your content</td><td>Swap the splitter strategy or chunk size — same tuning SPR-19 taught, different config surface</td></tr>
<tr><td>Two tutorials show incompatible APIs</td><td>Version churn between doc versions</td><td>Match the docs version to your installed package version before copying code</td></tr>
</table>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Open SPR-19's arch diagram (index -&gt; embed -&gt; store; query -&gt; embed -&gt; cosine -&gt; cite) side by side with the mapping table above. For each of the five steps, name specifically what a framework would change (a new interface to learn) versus what would stay identical (the actual decision you have to make). Write one sentence per step.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Does switching to LangChain or LlamaIndex remove the need for a grounding/refusal prompt? <span class="dim">No — retrievers and query engines return ranked text; forcing citations and refusing absent answers is discipline you still write, same as SPR-19.</span>
Q2: Name one thing a framework adds that SPR-19's hand-rolled version doesn't have by default. <span class="dim">Any of: broad data connectors/loaders for many formats, more splitter strategies, pluggable real vector stores/hybrid retrieval, or provider integrations as config instead of code.</span>
Q3: You hit an import error following a framework RAG tutorial. First move? <span class="dim">Check the current docs against your installed version — both frameworks have real version/import churn; don't assume the tutorial matches what you installed.</span></div>`,
      build: {
        title: "Map SPR-19's pipeline onto one framework's docs",
        time: "EST. 25 MIN",
        html: `
<p>Without necessarily installing anything, open either the LangChain retrieval docs or the LlamaIndex RAG concepts page (both in resources below) and write FRAMEWORK-MAP.md: for each of SPR-19's five steps (chunk, embed, store, retrieve, cite), name the concrete interface/class the framework uses, and mark whether adopting it would change something you had to hand-write in SPR-19, or just rename it. If you have time and want to go further: actually install one and run its quickstart against 3 of your own notes, then run SPR-19's refusal test against it.</p>`
      },
      proof: [
        "FRAMEWORK-MAP.md maps all 5 SPR-19 steps to real framework interfaces, cited from the docs",
        "I can state which parts stay mine regardless of framework (chunking judgment, eval, grounding)",
        "If I ran a live framework pipeline, it passed SPR-19's refusal test on an absent-answer question"
      ],
      resources: [
        { type: "docs", title: "LangChain retrieval", desc: "Document loaders, text splitters, retrievers, embedding models, vector stores — the RAG component map.", url: "https://docs.langchain.com/oss/python/langchain/retrieval", src: "docs.langchain.com" },
        { type: "docs", title: "LlamaIndex — understanding RAG", desc: "The five-stage RAG pipeline (loading, indexing, storing, querying, evaluating) in LlamaIndex's own words.", url: "https://developers.llamaindex.ai/python/framework/understanding/rag/", src: "developers.llamaindex.ai" },
        { type: "video", title: "LangChain: Build a Local PDF Chat (RAG)", desc: "SPR-19's pipeline rebuilt with framework components — watch the mapping happen. (Community video; verified by link 2026-07-14.)", url: "https://www.youtube.com/watch?v=HwzqfXldKlU", src: "youtube.com" },
        { type: "docs", title: "LlamaIndex framework overview", desc: "What LlamaIndex is: connectors, indexes, query/chat engines, for data the model doesn't already know.", url: "https://developers.llamaindex.ai/python/framework/", src: "developers.llamaindex.ai" },
        { type: "repo", title: "LlamaIndex (official repository)", desc: "Source and MIT license; check for current package/import structure before trusting a tutorial's imports.", url: "https://github.com/run-llama/llama_index", src: "github.com" }
      ]
    }
  ]
}
);

RESOURCES.push(
  { id: "spec-driven-cc-best-practices", title: "Claude Code best practices", url: "https://code.claude.com/docs/en/best-practices",
    category: "official-docs", publisher: "Anthropic", official: true,
    topics: ["spec-driven-development", "agent-briefing", "verification"], relatedModules: ["m25"], relatedSprints: [],
    level: "beginner", whyUseful: "Documents how a stated, checkable goal turns into agent work that shows its own verification — the practical half of spec-driven building.",
    dateChecked: "2026-07-14" },
  { id: "spec-driven-building-effective-agents", title: "Building Effective Agents", url: "https://www.anthropic.com/engineering/building-effective-agents",
    category: "official-docs", publisher: "Anthropic", official: true,
    topics: ["spec-driven-development", "evaluation", "agent-patterns"], relatedModules: ["m25"], relatedSprints: [],
    level: "intermediate", whyUseful: "The evaluator-optimizer pattern — build against a fixed target, evaluate, repair — is m25l2's spec-then-evaluate loop in Anthropic's own framing.",
    dateChecked: "2026-07-14" },
  { id: "frameworks-langchain-overview", title: "LangChain overview", url: "https://docs.langchain.com/oss/python/langchain/overview",
    category: "official-docs", publisher: "LangChain", official: true,
    topics: ["frameworks", "langchain", "agents"], relatedModules: ["m26"], relatedSprints: [],
    level: "intermediate", whyUseful: "Official current docs (moved from python.langchain.com mid-2026) defining LangChain as the model-interface-plus-components layer, distinct from LangGraph.",
    dateChecked: "2026-07-14", license: "MIT",
    warnings: ["Docs URLs and import paths have moved/changed release to release — verify against your installed version before copying code."] },
  { id: "frameworks-langgraph-overview", title: "LangGraph overview", url: "https://docs.langchain.com/oss/python/langgraph/overview",
    category: "official-docs", publisher: "LangChain", official: true,
    topics: ["frameworks", "langgraph", "agent-orchestration", "loop-engineering"], relatedModules: ["m26", "m9"], relatedSprints: [],
    level: "intermediate", whyUseful: "Defines LangGraph's node/edge/state model — the direct mapping target for m9's loop stages in m26l1.",
    dateChecked: "2026-07-14", license: "MIT",
    warnings: ["Old langchain-ai.github.io/langgraph URLs now redirect here — use docs.langchain.com going forward."] },
  { id: "frameworks-langgraph-persistence", title: "LangGraph persistence", url: "https://docs.langchain.com/oss/python/langgraph/persistence",
    category: "official-docs", publisher: "LangChain", official: true,
    topics: ["frameworks", "langgraph", "checkpointing"], relatedModules: ["m26", "m9"], relatedSprints: [],
    level: "intermediate", whyUseful: "Checkpointers and threads — the built-in equivalent of m9l2's hand-rolled checkpoint.json discipline.",
    dateChecked: "2026-07-14" },
  { id: "frameworks-langgraph-repo", title: "LangGraph (official repository)", url: "https://github.com/langchain-ai/langgraph",
    category: "official-repository", publisher: "LangChain", official: true,
    topics: ["frameworks", "langgraph"], relatedModules: ["m26"], relatedSprints: [],
    level: "intermediate", whyUseful: "Source, MIT license, release notes — the ground truth for current import paths and version churn.",
    dateChecked: "2026-07-14", license: "MIT" },
  { id: "frameworks-langchain-retrieval", title: "LangChain retrieval", url: "https://docs.langchain.com/oss/python/langchain/retrieval",
    category: "official-docs", publisher: "LangChain", official: true,
    topics: ["frameworks", "rag", "langchain"], relatedModules: ["m26"], relatedSprints: ["doc-search"],
    level: "intermediate", whyUseful: "Document loaders, text splitters, retrievers, embedding models, vector stores — LangChain's names for SPR-19's chunk/embed/store/retrieve steps.",
    dateChecked: "2026-07-14", license: "MIT" },
  { id: "frameworks-llamaindex-overview", title: "LlamaIndex framework overview", url: "https://developers.llamaindex.ai/python/framework/",
    category: "official-docs", publisher: "LlamaIndex", official: true,
    topics: ["frameworks", "llamaindex", "rag"], relatedModules: ["m26"], relatedSprints: ["doc-search"],
    level: "intermediate", whyUseful: "Official current docs (moved from docs.llamaindex.ai) — connectors, indexes, query/chat engines for grounding a model in your own data.",
    dateChecked: "2026-07-14", license: "MIT",
    warnings: ["docs.llamaindex.ai now redirects to developers.llamaindex.ai — use the new domain."] },
  { id: "frameworks-llamaindex-rag", title: "LlamaIndex — understanding RAG", url: "https://developers.llamaindex.ai/python/framework/understanding/rag/",
    category: "official-docs", publisher: "LlamaIndex", official: true,
    topics: ["frameworks", "rag", "llamaindex"], relatedModules: ["m26"], relatedSprints: ["doc-search"],
    level: "beginner", whyUseful: "The five-stage RAG pipeline (load, index, store, query, evaluate) in LlamaIndex's own terms — maps directly onto SPR-19's chunk/embed/store/retrieve/cite.",
    dateChecked: "2026-07-14" },
  { id: "frameworks-llamaindex-repo", title: "LlamaIndex (official repository)", url: "https://github.com/run-llama/llama_index",
    category: "official-repository", publisher: "LlamaIndex", official: true,
    topics: ["frameworks", "llamaindex"], relatedModules: ["m26"], relatedSprints: ["doc-search"],
    level: "intermediate", whyUseful: "Source and MIT license; check current package/import structure before trusting a tutorial.",
    dateChecked: "2026-07-14", license: "MIT" }
);
