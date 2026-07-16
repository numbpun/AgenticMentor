/* ============================================================
   AGENTIC MENTOR — Local Models & Ollama (Phase 2)
   Pushes into MODULES / SPRINTS / LESSON_SPRINTS / RESOURCES.
   Facts verified against docs.ollama.com + repo 2026-07-11.
   ============================================================ */

MODULES.push(

/* ================= MOD-17 ================= */
{
  id: "m17", code: "MOD-17", num: "17", prereqs: ["m7"], timeEst: "~1.5 HRS",
  title: "Local Models & Ollama Fundamentals",
  blurb: "Run models on your own hardware: what local buys you (privacy, offline, $0/token), what it costs you (quality, RAM), and how to get one running today.",
  objective: "Understand the local-vs-cloud tradeoff honestly, know what YOUR hardware can run, and have a model answering on your machine.",
  lessons: [
    {
      id: "m17l1",
      title: "Why run models locally",
      sub: "Privacy, offline, latency, zero marginal cost — priced in quality and RAM.",
      brief: `
<p>Everything so far has called a frontier model over the network. A <strong>local model</strong> runs on your own silicon. Four real reasons to want that:</p>
<table class="tbl">
<tr><th>Reason</th><th>When it bites</th></tr>
<tr><td>PRIVACY</td><td>Medical notes, contracts, journals, client data — content that shouldn't leave the machine, ever</td></tr>
<tr><td>OFFLINE</td><td>Plane, field work, flaky wifi, demos that must not depend on someone's uptime</td></tr>
<tr><td>COST</td><td>High-volume, low-stakes calls (classify 10,000 emails) where per-token pricing (MOD-05) murders the budget. Local = $0 marginal</td></tr>
<tr><td>LATENCY/CONTROL</td><td>No network round-trip, no rate limits, no deprecations, no provider reading your prompts</td></tr>
</table>
<div class="callout"><span class="co-label">CORE EQUATION</span>
Inference = model weights (a multi-GB file) + a runtime that streams tokens through them. Your RAM must hold the weights; your compute sets tokens/sec. That's the whole physics — everything else is packaging.</div>
<h3>The honest other side</h3>
<div class="callout danger"><span class="co-label">WHAT LOCAL DOESN'T BUY</span>
A 4–8B model on your laptop is NOT Claude. Expect a real quality gap on hard reasoning, long documents, and tool-use reliability. Cloud stays right when: the task is hard, correctness is expensive, context is huge, or you need best-in-class tool calling. The skill this stage teaches is <strong>routing</strong> — local for the private/cheap/simple, cloud for the hard — not ideology.</div>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Take three tasks you did with a cloud model this week. For each, mark: private data? high volume? hard reasoning? Then call it: local, cloud, or hybrid. You'll route like this weekly from now on.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Classifying 50k support emails by topic — local or cloud? <span class="dim">Local: high volume, low stakes per item, cost dominates.</span>
Q2: Drafting a legal response where errors are expensive? <span class="dim">Cloud (or human+cloud): quality dominates, volume is tiny.</span>
Q3: What physically limits which model you can run? <span class="dim">RAM/VRAM to hold the weights; compute sets speed.</span></div>`,
      build: {
        title: "Price one real workload both ways",
        time: "EST. 15 MIN",
        html: `
<p>Pick a repetitive AI task you'd actually run (summarize N docs, classify N tickets). Using MOD-05's math, estimate the monthly cloud cost at your volume. Write LOCAL-CASE.md: task, volume, cloud $/month, what data leaves the machine, verdict. If the verdict is "local," Stage 2's sprints build it.</p>`
      },
      proof: [
        "LOCAL-CASE.md exists with real volume and cost numbers",
        "I can name the four local advantages AND the honest quality caveat",
        "I know which of my tasks route local vs cloud, and why"
      ],
      resources: [
        { type: "repo", title: "Ollama", desc: "The local-model runtime this stage uses. MIT, very actively maintained.", url: "https://github.com/ollama/ollama", src: "github.com" },
        { type: "docs", title: "Ollama model library", desc: "Browse what's runnable: sizes, quantizations, capabilities per model.", url: "https://ollama.com/library", src: "ollama.com" }
      ]
    },
    {
      id: "m17l2",
      title: "The hardware reality",
      sub: "Model size vs your RAM is the only negotiation that matters.",
      brief: `
<p>Weights dominate everything. Rules of thumb (quantized models, see below):</p>
<table class="tbl">
<tr><th>Model size</th><th>RAM/VRAM needed (Q4)</th><th>What it's good for</th></tr>
<tr><td>1–3B</td><td>~2–3 GB</td><td>Classification, extraction, autocomplete, small chores</td></tr>
<tr><td>7–9B</td><td>~5–7 GB</td><td>Solid general chat, summarization, light code — the laptop sweet spot</td></tr>
<tr><td>13–14B</td><td>~9–11 GB</td><td>Noticeably better reasoning; needs 16GB+ machines</td></tr>
<tr><td>30B+</td><td>~20 GB+</td><td>Approaching-cloud quality; desktop/GPU/server territory</td></tr>
</table>
<h3>The vocabulary that matters</h3>
<ul>
<li><strong>Quantization:</strong> compressing weights to fewer bits. Q4 ≈ quarter-size with modest quality loss; Q8 ≈ half-size, near-full quality. It's why a "7B" model fits in 5GB instead of 28GB.</li>
<li><strong>Context window:</strong> local models often run with smaller effective contexts than cloud — and context eats EXTRA RAM beyond the weights. Long-document work is where small setups choke first.</li>
<li><strong>Tokens/sec:</strong> your speed metric. Reading speed is ~20 tok/s; below ~10 feels sluggish for chat but is fine for batch jobs.</li>
<li><strong>Licenses:</strong> open-<em>weights</em> ≠ do-anything. Check each model's license on its library page before commercial use.</li>
</ul>
<h3>Your pathway</h3>
<table class="tbl">
<tr><th>Hardware</th><th>Realistic ceiling</th><th>Notes</th></tr>
<tr><td>Apple Silicon 16GB+</td><td>7–14B comfortably</td><td>Unified memory is the budget champion; Metal acceleration is automatic</td></tr>
<tr><td>Apple Silicon 8GB</td><td>1–3B, small 7B Q4 (tight)</td><td>Close other apps; expect swapping on 7B</td></tr>
<tr><td>CPU-only PC 16GB</td><td>7B Q4, slowly</td><td>Works; batch jobs fine, chat feels slow</td></tr>
<tr><td>Consumer NVIDIA (8–12GB VRAM)</td><td>7–13B fast</td><td>CUDA picked up automatically; VRAM is the ceiling</td></tr>
<tr><td>Low-RAM (under 8GB)</td><td>1–3B only</td><td>Still genuinely useful for classify/extract — SPR-17 has a path for you</td></tr>
<tr><td>Remote machine / VPS</td><td>whatever ITS RAM allows</td><td>Serve over a private network — SPR-25 builds exactly this</td></tr>
<tr><td>Nothing suitable</td><td>cloud fallback</td><td>Do the stage with a cheap cloud model; the routing skills transfer</td></tr>
</table>
<div class="callout danger"><span class="co-label">DO NOT</span>
Don't pull a 30B model onto an 8GB laptop "to see what happens" — you'll get swapping, a frozen machine, and a wrong conclusion about local AI. Match model to hardware from the table, always.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: 7B model at Q4 — roughly how much RAM? <span class="dim">~5GB for weights, plus context overhead.</span>
Q2: Q4 vs Q8 — the tradeoff? <span class="dim">Q4: half the size of Q8, modest quality loss. Q8: near-lossless, bigger.</span>
Q3: Your machine has 8GB total. Ceiling? <span class="dim">1–3B comfortably; a small 7B Q4 only if you're patient.</span></div>`,
      build: {
        title: "Spec your machine, pick your models",
        time: "EST. 10 MIN",
        html: `
<p>Find your RAM (and VRAM if NVIDIA). Write HARDWARE.md: total RAM, GPU y/n, your pathway row from the table, and the 2 models you'll use this stage — one tiny (1–3B) and one at your ceiling. Check both models' pages on ollama.com/library for size and license.</p>`
      },
      proof: [
        "HARDWARE.md states my RAM, pathway, and two chosen models",
        "I checked both models' sizes and licenses on the library page",
        "I did NOT pick a model beyond my ceiling"
      ],
      resources: [
        { type: "docs", title: "Ollama model library", desc: "Every model's sizes, quantizations, and license — your shopping catalog.", url: "https://ollama.com/library", src: "ollama.com" },
        { type: "repo", title: "Ollama", desc: "README hardware notes per platform.", url: "https://github.com/ollama/ollama", src: "github.com" }
      ]
    },
    {
      id: "m17l3",
      title: "Install and run",
      sub: "Fifteen minutes to a model answering on YOUR machine.",
      brief: `
<p>Ollama is the standard local runtime: one install, a model registry, a CLI, and a REST API on <span class="dim">localhost:11434</span>. Install from ollama.com (macOS/Windows installers, Linux shell script, Docker, or Homebrew).</p>
<div class="code-wrap"><div class="code-title">TERMINAL — the core loop</div>
<pre>ollama pull [model]        # download weights (your HARDWARE.md pick)
ollama run  [model]        # interactive chat; /bye to exit
ollama ps                  # what's loaded + RAM in use
ollama list                # everything downloaded
ollama rm   [model]        # reclaim disk</pre></div>
<p>The API is the part your apps will use (stable and backwards-compatible by policy):</p>
<div class="code-wrap"><div class="code-title">TERMINAL — first API call</div>
<pre>curl http://localhost:11434/api/generate -d '{
  "model": "[model]",
  "prompt": "Reply with exactly: LOCAL SYSTEMS NOMINAL",
  "stream": false
}'</pre></div>
<p>Expected: JSON with a <span class="dim">response</span> field containing your sentinel, plus timing fields — <span class="dim">eval_count</span> over <span class="dim">eval_duration</span> is your tokens/sec, measured, not vibes.</p>
<table class="tbl">
<tr><th>Symptom</th><th>Likely cause</th><th>Fix</th></tr>
<tr><td>curl: connection refused</td><td>Server not running</td><td>Start the app / run ollama serve; re-check port 11434</td></tr>
<tr><td>Model crawls or machine freezes</td><td>Model beyond your RAM ceiling</td><td>ollama ps to see usage; drop to a smaller model/quant (m17l2 table)</td></tr>
<tr><td>Port 11434 already in use</td><td>Another instance running</td><td>Find and stop it; don't run two servers</td></tr>
<tr><td>Pull is huge/slow</td><td>Weights are GBs by nature</td><td>Normal once per model; check disk space first</td></tr>
</table>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Measure, don't guess: run the same short prompt through your tiny model and your ceiling model. Record tokens/sec (from the API timing fields) and RAM (ollama ps) for both. Two numbers per model — that's your machine's actual local-AI envelope, in writing.</div>
<div class="callout danger"><span class="co-label">SECURITY NOTE</span>
Ollama binds to localhost by default — keep it that way. Never expose 11434 to the internet; it has no authentication. Remote access done right is a private tailnet (SPR-25).</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Where do your apps talk to Ollama? <span class="dim">REST API at http://localhost:11434/api/…</span>
Q2: How do you get real tokens/sec? <span class="dim">eval_count / eval_duration from the API response (or the CLI's verbose stats).</span>
Q3: Why never expose 11434 publicly? <span class="dim">No auth — anyone could run prompts on your hardware (and reach anything the model can).</span></div>`,
      build: {
        title: "Install → pull → chat → API → measure",
        time: "EST. 25 MIN",
        html: `
<p>1. Install Ollama; 2. <span class="dim">ollama pull</span> your tiny model; 3. chat interactively — ask something about a topic you know well and judge the quality honestly; 4. make the curl call above and find the timing fields; 5. run the drill (two models, tokens/sec + RAM each) and append the numbers to HARDWARE.md.</p>`
      },
      proof: [
        "A local model answered me interactively on my machine",
        "The curl API call returned my sentinel string with timing fields",
        "HARDWARE.md now has measured tokens/sec + RAM for two models"
      ],
      resources: [
        { type: "docs", title: "Ollama API introduction", desc: "Endpoints, port, stability policy — the API your sprints build on.", url: "https://docs.ollama.com/api/introduction", src: "docs.ollama.com" },
        { type: "repo", title: "Ollama", desc: "Install methods for every platform.", url: "https://github.com/ollama/ollama", src: "github.com" },
        { type: "video", title: "Learn Ollama in 15 Minutes", desc: "Watch the install-pull-run loop before you do it. (Community video; verified by link 2026-07-14.)", url: "https://www.youtube.com/watch?v=UtSSMs6ObqY", src: "youtube.com" }
      ]
    }
  ]
},

/* ================= MOD-18 ================= */
{
  id: "m18", code: "MOD-18", num: "18", prereqs: ["m17"], timeEst: "~1.5 HRS",
  title: "Choosing & Using Local Models",
  blurb: "Right model for the task, structured output you can parse, embeddings, custom configs — and the hybrid routing pattern that uses cloud only when it's earned.",
  objective: "Programmatically drive local models: pick per task, force parseable output, embed text, and route local-vs-cloud like an engineer.",
  lessons: [
    {
      id: "m18l1",
      title: "Picking the model for the task",
      sub: "One big generalist is a cloud habit. Local thinking is a toolbox of specialists.",
      brief: `
<p>Cloud trained you to send everything to one frontier model. Locally, that habit wastes your RAM and your time. Match the tool to the job:</p>
<table class="tbl">
<tr><th>Task type</th><th>What to reach for</th><th>Why</th></tr>
<tr><td>Classification / extraction</td><td>Smallest instruct model that passes YOUR test (often 1–3B)</td><td>Narrow task, huge volume — speed wins</td></tr>
<tr><td>General chat / summarization</td><td>7–9B instruct</td><td>The laptop quality/speed sweet spot</td></tr>
<tr><td>Code</td><td>A code-tuned model at your ceiling</td><td>Code models beat same-size generalists at code, decisively</td></tr>
<tr><td>Embeddings</td><td>A dedicated embedding model (tiny, fast)</td><td>Purpose-built; generative models are the wrong tool</td></tr>
<tr><td>Vision</td><td>A multimodal model IF you need it</td><td>Capability flag on the library page — most models can't see</td></tr>
</table>
<p>Also check per model on its library page: <strong>tool-calling support</strong> (many small models are unreliable at it — test before trusting) and <strong>license</strong>.</p>
<div class="callout intel"><span class="co-label">OPERATOR INSIGHT</span>
"Which model is best?" is unanswerable. "Which model passes my 10-case test fastest on my hardware?" is an afternoon's work. The informal version: same prompt, two models, ten real inputs, count wins. The rigorous version is MOD-10 — and SPR-18 automates the routing decision you're making by hand here.</div>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Run the informal bake-off now: one real task, ten inputs, your tiny model vs your ceiling model. Score each output pass/fail against a one-line rubric you write FIRST. Record the score and the tokens/sec. Surprise outcomes are common — that's the point.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: 20k product reviews to tag by sentiment — 8B generalist or 2B instruct? <span class="dim">Try the 2B first: narrow task, volume dominates; promote only if it fails your test.</span>
Q2: Why a dedicated embedding model? <span class="dim">Purpose-built quality and speed; generative models aren't optimized to produce embeddings.</span></div>`,
      build: {
        title: "The ten-case bake-off",
        time: "EST. 25 MIN",
        html: `
<p>Do the drill for real, in writing: BAKEOFF.md with your rubric line, the 10 inputs, per-model pass counts and tokens/sec, and a one-line verdict ("2B wins: 9/10 at 4x speed"). This file is the seed of SPR-18's routing table.</p>`
      },
      proof: [
        "I wrote the rubric BEFORE running any model",
        "BAKEOFF.md has pass counts + speed for two models on ten real inputs",
        "My verdict names a winner FOR THIS TASK, not in general"
      ],
      resources: [
        { type: "docs", title: "Ollama model library", desc: "Capability flags (tools/vision/embedding) and licenses per model.", url: "https://ollama.com/library", src: "ollama.com" },
        { type: "article", title: "Building Effective Agents", desc: "Simplest-thing-that-works applies to model choice too.", url: "https://www.anthropic.com/engineering/building-effective-agents", src: "anthropic.com" }
      ]
    },
    {
      id: "m18l2",
      title: "The local model API, properly",
      sub: "Structured output, embeddings, and custom configs — the difference between a demo and a component.",
      brief: `
<p>Three API skills turn a local model into something your code can depend on:</p>
<h3>1. Structured output (the JSON contract)</h3>
<div class="code-wrap"><div class="code-title">TERMINAL — /api/chat with a format constraint</div>
<pre>curl http://localhost:11434/api/chat -d '{
  "model": "[model]",
  "messages": [{"role":"user","content":
    "Extract: Meet Sam Tue 3pm re: budget"}],
  "format": {"type":"object","properties":{
    "who":{"type":"string"},"when":{"type":"string"},
    "topic":{"type":"string"}}},
  "stream": false
}'</pre></div>
<p>The <span class="dim">format</span> field accepts a JSON schema and constrains generation to match. Still parse defensively (SPR-01's lesson): schema-constrained ≠ semantically correct. Small models will happily produce valid-JSON nonsense.</p>
<h3>2. Embeddings</h3>
<p>Pull a dedicated embedding model, then <span class="dim">/api/embed</span> with your text returns a vector. Cosine similarity between vectors = semantic closeness — the primitive behind SPR-19's local search and MOD-11's retrieval.</p>
<h3>3. Custom configuration (Modelfile)</h3>
<div class="code-wrap"><div class="code-title">Modelfile — a personalized variant</div>
<pre>FROM [base-model]
SYSTEM You are a terse classifier. Reply with exactly one word.
PARAMETER temperature 0.1</pre></div>
<p>Then <span class="dim">ollama create my-classifier -f Modelfile</span> — a named model with your system prompt and sampling baked in. Your router (SPR-18) dispatches to these by name. Clients: official <span class="dim">ollama-python</span> and <span class="dim">ollama-js</span> libraries wrap all of this if you'd rather not hand-roll HTTP.</p>
<table class="tbl">
<tr><th>Symptom</th><th>Likely cause</th><th>Fix</th></tr>
<tr><td>format field ignored / broken JSON</td><td>Older Ollama version or model quirk</td><td>Update Ollama; retry; keep the defensive parse regardless</td></tr>
<tr><td>Valid JSON, wrong content</td><td>Model too small for the extraction</td><td>Tighten the system prompt with one example; else move up a size</td></tr>
<tr><td>Embeddings all similar</td><td>Wrong model (generative, not embedding)</td><td>Use a dedicated embedding model via /api/embed</td></tr>
</table>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Break it on purpose: ask your smallest model for structured output on a deliberately ambiguous sentence ("meet them whenever re: the thing"). Watch what fills the schema. Now you know why every field needs a null-allowed design and a validator.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: format-constrained output — safe to JSON.parse and trust? <span class="dim">Parse yes, trust no: validate semantics; constrained generation can be confidently wrong.</span>
Q2: What does a Modelfile buy over prompting each call? <span class="dim">A named, reusable variant with system prompt + parameters baked in — routable by name.</span></div>`,
      build: {
        title: "Three calls: schema, embed, custom model",
        time: "EST. 25 MIN",
        html: `
<p>1. Run the format-constrained extraction above on 3 real sentences from your notes. 2. Pull an embedding model and embed two related + one unrelated sentence; eyeball that related vectors are closer (dot product in any scratch script). 3. Create one Modelfile variant for a chore you repeat, and invoke it by name.</p>`
      },
      proof: [
        "A schema-constrained call returned parseable JSON on real input",
        "I computed similarity on three embeddings and the related pair won",
        "A custom named model exists and answers in its configured persona"
      ],
      resources: [
        { type: "docs", title: "Ollama API docs", desc: "generate/chat/embed endpoints, format field, streaming.", url: "https://docs.ollama.com/api/introduction", src: "docs.ollama.com" },
        { type: "repo", title: "ollama-python", desc: "Official Python client — the sprints' default wrapper.", url: "https://github.com/ollama/ollama-python", src: "github.com" },
        { type: "repo", title: "ollama-js", desc: "Official JavaScript client, if your stack is Node.", url: "https://github.com/ollama/ollama-js", src: "github.com" }
      ]
    },
    {
      id: "m18l3",
      title: "Local-first, hybrid always",
      sub: "The cascade: cheap local first, cloud only when earned. Privacy is a boundary, not a mood.",
      brief: `
<p>Real systems are hybrids. The pattern that makes them principled:</p>
<div class="code-wrap"><div class="code-title">ARCHITECTURE — the cascade</div>
<pre>request
   v
[1] local small model attempts        (free, private, fast)
   v  confidence/validation check
[2] local ceiling model retries       (free, slower)
   v  still failing?
[3] cloud model                       (paid, best) -- ONLY if the
                                       data is ALLOWED to leave</pre></div>
<p>Two independent decisions, never conflated:</p>
<ul>
<li><strong>Quality routing:</strong> escalate on failure signals — validation errors, low-confidence markers, empty extractions. Measured, not guessed (your BAKEOFF.md numbers).</li>
<li><strong>Privacy boundary:</strong> some data may NEVER reach step 3, regardless of quality. That's a hard allowlist in code — the model that decides doesn't get a vote.</li>
</ul>
<div class="callout danger"><span class="co-label">PRIVACY IS STRUCTURAL</span>
"The cloud fallback checks if data is sensitive" is a design bug — the check itself would send data to be judged. Classify sources BEFORE routing: private folders route local-only by configuration. MOD-12's permission thinking, applied to model choice.</div>
<p>Wiring an app to Ollama is one base URL: any code that speaks the API works against localhost:11434 today, your tailnet server (SPR-25) tomorrow. Keep the base URL a config value from day one.</p>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Config-swap exercise: take any script from this module and move the model name + base URL into a config file/env vars. Run it against two different models purely by config change. That indirection IS the hybrid architecture, minus the ceremony.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Where does the privacy decision live? <span class="dim">In configuration before routing — a source-level allowlist, never a model judgment.</span>
Q2: What triggers escalation up the cascade? <span class="dim">Objective failure signals: validation errors, low confidence, empty results.</span>
Q3: Why keep the Ollama base URL configurable? <span class="dim">Same code serves localhost today and a private remote server (SPR-25) later.</span></div>`,
      build: {
        title: "Write your routing policy",
        time: "EST. 15 MIN",
        html: `
<p>ROUTING.md for your real workloads: three tiers (local-only data / local-first tasks / cloud-allowed tasks), the escalation signal you'll use, and the base-URL config plan. SPR-18 turns this file into running code; SPR-19 applies it to search.</p>`
      },
      proof: [
        "ROUTING.md names which of my data is local-ONLY, as a hard rule",
        "Escalation triggers are objective signals, not vibes",
        "My scripts read model + base URL from config, not hardcode"
      ],
      resources: [
        { type: "docs", title: "Ollama API docs", desc: "The API contract your config-driven clients target.", url: "https://docs.ollama.com/api/introduction", src: "docs.ollama.com" },
        { type: "repo", title: "Ollama", desc: "Server configuration (host binding, env vars) for the remote step later.", url: "https://github.com/ollama/ollama", src: "github.com" }
      ]
    }
  ]
}
);

/* ============================================================
   STAGE 2 + STAGE 4 SPRINTS
   ============================================================ */
SPRINTS.push(

/* ================= SPR-17 ================= */
{
  id: "local-utility", code: "SPR-17",
  title: "Local AI Utility",
  desc: "A private document summarizer + extractor that runs entirely on your machine. No key, no cloud, no data leaving.",
  ships: "A CLI + minimal local web UI that summarizes and extracts structure from YOUR documents through Ollama — with defensive parsing, test inputs, per-run latency numbers, and an optional cloud comparison.",
  why: "This is the local-AI value proposition made concrete: a tool you can point at private documents precisely BECAUSE nothing leaves the machine. It's also your template for every local utility after it.",
  demo: "You run: node cli.js contract.txt — and get a summary plus {parties, dates, obligations} JSON in about two seconds, offline, from a document you'd never paste into a web app.",
  timeTotal: "2.5 HRS",
  mock: false,
  prereqs: ["m17"],
  compound: `
<div class="callout"><span class="co-label">GOLDEN PATH · YOUR LAST ARTIFACT</span>
Bring your own corpus: point this utility's first real run at the copy, README, and notes from your SPR-01 tool and SPR-15 page. Summarizing documents YOU wrote is the fastest way to judge output quality — you know what a good summary of your own work looks like. Fresh start works too; the test-data files carry you.</div>`,
  meta: { difficulty: "INTERMEDIATE", cost: "FREE", stack: "LOCAL", os: "MAC/WIN/LINUX", hw: "8GB+ RAM (1–3B path included)" },
  time: [
    ["0:00–0:10", "UNDERSTAND", "Pick document type + extraction schema. Choose model from your HARDWARE.md."],
    ["0:10–0:25", "ARCHITECT", "One core module (summarize + extract), two frontends (CLI, tiny web UI). Config-driven model."],
    ["0:25–0:45", "SETUP", "Scaffold; wire Ollama client; sentinel round-trip works."],
    ["0:45–1:40", "CORE BUILD", "Real summarize + schema extraction; defensive parse; latency instrumentation."],
    ["1:40–2:05", "TEST", "3 real docs, 1 empty, 1 garbage, 1 too-long. Fix the prompt, not the rubric."],
    ["2:05–2:20", "SHIP", "README + install-as-command. Optional: cloud comparison run."],
    ["2:20–2:30", "EXTEND", "V2 notes; route ideas into SPR-18/19."]
  ],
  muv: {
    must: ["Summarize + schema-extract any local text file through Ollama", "Defensive parsing: malformed model output → clear error, never a crash", "Latency printed per run (model load vs generation)", "Ships with 3 test inputs and an expected-output note", "Works fully offline once the model is pulled"],
    nice: ["Tiny local web UI (drag-drop, one page)", "Model picker flag (--model) using your Modelfile variants", "Batch mode over a folder"],
    hardening: ["PDF/docx ingestion", "Chunking for docs beyond the context window", "A proper eval set (MOD-10)"],
    later: ["Optional cloud-comparison flag (needs API key; prints both outputs + cost)", "Feed extractions into your memory vault (SPR-06)", "Route by task via SPR-18"]
  },
  arch: `
<div class="code-wrap"><div class="code-title">ARCHITECTURE — one core, two faces</div>
<pre>cli.js  /  ui (localhost page)
        v
core.js: read file -> prompt(s) -> ollama /api/chat
   |       summarize: plain prompt
   |       extract:   format(JSON schema) + validator
   v
Ollama (localhost:11434, model from config.json)
   RESULT: { summary, extraction | error, ms }</pre></div>
<p><strong>Default stack: Node, no dependencies</strong> (fetch is built in; matches this curriculum's zero-dep habit). Python + ollama-python is the equal-weight alternative — pick it if your world is Python; nothing else changes. <strong>Why schema extraction AND summary?</strong> Summary proves fluency; extraction proves programmability — the two things every local utility needs. <strong>Trust boundary: none.</strong> Everything is your machine — that's the feature.</p>`,
  starter: `
<div class="code-wrap"><div class="code-title">PROMPT — scaffold (paste into Claude Code)</div>
<pre>Create local-utility/:
- config.json: { "model": "MODEL_FROM_MY_HARDWARE_MD",
  "baseUrl": "http://localhost:11434" }
- core.js: exports summarize(text) and extract(text, schema) —
  both call baseUrl/api/chat (stream:false), extract passes the
  schema as the "format" field. Validate extraction against the
  schema keys; on invalid JSON or missing keys return
  { error: "extraction-failed", raw }. Time every call, return ms.
- cli.js: node cli.js FILE [--json] — prints summary, extraction,
  and "MODEL x | LOAD yms | GEN zms"
- test-data/: meeting.txt (realistic), empty.txt, garbage.txt
  (random bytes as text)
- README.md: pull command for the model, usage, expected output
No npm packages. Node 18+. DONE WHEN: node cli.js test-data/meeting.txt
prints a summary and valid JSON.</pre></div>`,
  milestones: [
    { name: "Sentinel round-trip", html: `<p>Before real work: hardcode a prompt asking for exactly "LOCAL UTILITY ONLINE" and run cli.js. Proves config, server, and client wiring in one shot.</p>`, check: "CLI prints the sentinel + a real latency number" },
    { name: "Summary on a real doc", html: `<p>Run against test-data/meeting.txt, then against a REAL document of yours. Tune the summary prompt until you'd actually use the output (length, tone, structure). This is product work, not plumbing.</p>`, check: "A real document of mine produces a summary I'd keep" },
    { name: "Schema extraction + validation", html: `<p>Define your schema (e.g. decisions/actions/dates for meetings). Wire the format field + validator. Run on the meeting file: valid JSON with sane content.</p>`, check: "Extraction returns schema-valid JSON on the happy path" },
    { name: "Defensive path proven", html: `<p>Run garbage.txt and empty.txt. Required behavior: clear one-line errors ("no extractable content"), zero stack traces. If the model hallucinates structure from garbage — tighten the prompt: if the text contains no relevant content, return an empty-marker object.</p>`, check: "Garbage and empty inputs produce clean errors, never crashes or invented content" },
    { name: "Latency honesty", html: `<p>Print model-load vs generation time separately (first call after idle loads weights — it's slow; steady-state is the real number). Add both to the README so users know what to expect on your hardware class.</p>`, check: "README states measured cold and warm latency for my hardware" },
    { name: "Usable after the sprint", html: `<p>Make it a command: npm link / an alias / a bin entry. Then the optional cloud comparison: a --cloud flag (clearly labeled, needs a key) that runs the same input through a cheap cloud model and prints both, with the honest quality note.</p>`, check: "I can run this from any directory on any file; README complete" }
  ],
  tests: `
<table class="tbl">
<tr><th>Case</th><th>Input</th><th>Expected</th></tr>
<tr><td>Happy path</td><td>Real meeting notes</td><td>Useful summary + schema-valid extraction + latency line</td></tr>
<tr><td>Invalid input</td><td>garbage.txt</td><td>"no extractable content" style error, no crash</td></tr>
<tr><td>Empty input</td><td>empty.txt</td><td>Clean empty-state message</td></tr>
<tr><td>Dependency failure</td><td>Ollama stopped</td><td>"Is Ollama running? (localhost:11434)" — actionable, not a stack trace</td></tr>
<tr><td>Model-output failure</td><td>Force a tiny model + ambiguous text</td><td>Validator catches bad JSON → error object with raw output attached</td></tr>
<tr><td>Recovery</td><td>Restart Ollama, rerun</td><td>Works; cold-start latency visibly higher, then settles</td></tr>
</table>
<p><strong>Known limitation:</strong> documents beyond the context window get truncated silently by the model — state it in the README; chunking is HARDENING.</p>`,
  troubleshoot: `
<table class="tbl">
<tr><th>Symptom</th><th>Likely cause</th><th>Inspect</th><th>Fix</th></tr>
<tr><td>ECONNREFUSED</td><td>Ollama not running</td><td>curl localhost:11434</td><td>Start Ollama; check the port isn't taken</td></tr>
<tr><td>First run takes 30s+</td><td>Cold model load</td><td>ollama ps before/after</td><td>Normal; report warm numbers; keep the model warm for demos</td></tr>
<tr><td>Extraction JSON is nonsense</td><td>Model below the task</td><td>The raw output your validator saved</td><td>Add one worked example to the prompt; else the next model size up</td></tr>
<tr><td>Machine swaps/freezes</td><td>Model over your RAM ceiling</td><td>ollama ps RAM column</td><td>Smaller quant/model per m17l2 table — do not push through</td></tr>
<tr><td>Long doc gives shallow summary</td><td>Silent context truncation</td><td>Doc length vs model context</td><td>Trim input for now; chunking is a HARDENING item, not today</td></tr>
</table>`,
  spec: [
    "Precondition: Ollama is running locally (curl http://localhost:11434 returns a response) and the configured model is pulled",
    "node cli.js test-data/meeting.txt prints a summary plus schema-valid JSON extraction",
    "With Ollama stopped, the same command prints an actionable connection error ('Is Ollama running? (localhost:11434)'), not a stack trace",
    "node cli.js test-data/garbage.txt and node cli.js test-data/empty.txt both print a clear one-line error with zero stack traces and no invented content",
    "Every run prints a latency line distinguishing model load time from generation time",
    "The tool runs from any directory as an installed command (not just from inside the project folder)",
    "A full run succeeds with networking disabled, demonstrating the offline claim"
  ],
  evaluate: `
<p>This tool's whole pitch is private-by-architecture; the checks below prove both the happy path and the defensive path, since local models fail more often than cloud ones and the validator is the actual product.</p>
<div class="code-wrap"><div class="code-title">CHECK 1 — Ollama precondition</div>
<pre>curl http://localhost:11434</pre></div>
<p>Passes on any response (even a short text banner) confirming the server is up, with your configured model already pulled (ollama list shows it). This is a precondition for checks 2, 4, and 5 — if it fails, start Ollama and pull the model before continuing.</p>
<div class="code-wrap"><div class="code-title">CHECK 2 — happy path</div>
<pre>node cli.js test-data/meeting.txt</pre></div>
<p>Passes when the output includes a readable summary and a JSON block whose keys match your schema. Fails on a crash, empty output, or JSON missing required keys.</p>
<div class="code-wrap"><div class="code-title">CHECK 3 — no-Ollama failure behavior</div>
<pre>Stop Ollama, then: node cli.js test-data/meeting.txt</pre></div>
<p>Passes when the error names the problem and the fix ("Is Ollama running? (localhost:11434)"). Fails on a raw stack trace, an ECONNREFUSED dump, or a silent hang.</p>
<div class="code-wrap"><div class="code-title">CHECK 4 — defensive parsing</div>
<pre>node cli.js test-data/garbage.txt
node cli.js test-data/empty.txt</pre></div>
<p>Passes when both print a clean one-liner like "no extractable content" with no stack trace and no fabricated summary. Fails if either crashes or the model's hallucinated structure gets printed as if it were real extraction.</p>
<div class="code-wrap"><div class="code-title">CHECK 5 — latency honesty</div>
<pre>Run the happy-path command twice in a row, read the printed line</pre></div>
<p>Passes when the line separates load ms from generation ms (e.g. "MODEL x | LOAD yms | GEN zms") and the first run's load time is visibly higher than the second's. Fails if only a single combined number is shown, or no timing is printed at all.</p>
<div class="code-wrap"><div class="code-title">CHECK 6 — installed as a command</div>
<pre>cd ~ &amp;&amp; local-utility test-data/meeting.txt   (or your chosen alias/bin name)</pre></div>
<p>Passes when the command runs successfully from outside the project directory. Fails if it only works from inside the project folder.</p>
<div class="code-wrap"><div class="code-title">CHECK 7 — offline proof</div>
<pre>Disable wifi, then run the happy-path command again</pre></div>
<p>Passes on a normal successful run with networking off, since Ollama runs on localhost. Fails if the tool errors or hangs waiting on any network call.</p>
<p>All seven green: MARK AS VERIFIED. Any red: check the troubleshoot table for this sprint — it covers ECONNREFUSED, slow cold starts, nonsense extraction JSON, and RAM thrashing with the matching fix for each.</p>`,
  ship: `
<p>Ship = installed as a command + README with: model pull instructions, measured latencies, the three test cases, and the privacy line ("nothing leaves this machine"). Then use it on a real document you'd never upload anywhere — that run is the whole point of local.</p>`,
  understand: `
<p>You built the canonical local-AI component: <strong>config-driven model access + schema-constrained output + defensive validation + honest latency</strong>. The validator matters more than the model: local models fail more often than cloud ones, so the discipline that catches failure IS the product quality. And note what the base-URL config bought you — this exact tool runs against SPR-25's remote gateway by changing one string.</p>`,
  improve: ["Add --model to switch between your Modelfile variants per document type", "Batch mode + a folder watch = your private document pipeline", "Wire the optional cloud comparison and record the honest quality/cost delta", "Chunking for long docs (HARDENING graduate work)"],
  pattern: "Local utility = config-driven model + schema output + validator + measured latency. Private by architecture.",
  resources: [
    { type: "docs", title: "Ollama API introduction", desc: "The chat endpoint + format field this build stands on.", url: "https://docs.ollama.com/api/introduction", src: "docs.ollama.com", official: true, checked: "2026-07-11" },
    { type: "docs", title: "Ollama model library", desc: "Pick the default + per-hardware alternates.", url: "https://ollama.com/library", src: "ollama.com", official: true, checked: "2026-07-11" },
    { type: "repo", title: "ollama-python", desc: "Official client if you take the Python path.", url: "https://github.com/ollama/ollama-python", src: "github.com", official: true, checked: "2026-07-11" },
    { type: "video", title: "Ollama Tutorial for Beginners (2026)", desc: "Hands-on local-model setup companion. Title per search metadata.", url: "https://www.youtube.com/watch?v=fU38n-CH7ds", src: "youtube.com", official: false, checked: "2026-07-14" }
  ]
},

/* ================= SPR-18 ================= */
{
  id: "model-router", code: "SPR-18",
  title: "Local Model Router",
  desc: "One entry point, several small specialists: classify the task, dispatch to the right model, measure everything.",
  ships: "A router (single file + config) that takes any request, classifies it (classify/generate/code/embed), dispatches to the right local model, and logs per-request model, latency, and outcome — with a routing table YOU tune from measurements.",
  why: "The 'one big model' habit is a cloud subsidy. On your own silicon, a 1B classifier + 8B generalist + code model beats one mid-size generalist on both speed and quality — but only if something routes. This sprint builds that something, and teaches the measurement habit behind every serious AI system.",
  demo: "echo 'tag this email as urgent/normal' | node route.js → routed to the 1B in 300ms. echo 'write a python scraper' | node route.js → routed to the code model. route.js --stats prints requests per route, avg latency, escalations.",
  timeTotal: "2.5 HRS",
  mock: false,
  prereqs: ["m18"],
  meta: { difficulty: "INTERMEDIATE", cost: "FREE", stack: "LOCAL", os: "MAC/WIN/LINUX", hw: "8GB+ RAM" },
  time: [
    ["0:00–0:15", "UNDERSTAND", "Define your 4 routes + which pulled models serve them (HARDWARE.md ceiling respected)."],
    ["0:15–0:30", "ARCHITECT", "Routing table as config; classifier = tiny model with fixed labels; escalation rule."],
    ["0:30–0:50", "SETUP", "Scaffold; all target models pulled; sentinel through each."],
    ["0:50–1:40", "CORE BUILD", "Classifier prompt; dispatch; per-request logging; escalation on validation failure."],
    ["1:40–2:10", "TEST", "12-case suite across routes; misclassification handling; a model missing."],
    ["2:10–2:30", "SHIP", "Tune the table from your logs; README with measured numbers."]
  ],
  muv: {
    must: ["Four routes (classify/generate/code/embed) with a config-file routing table", "Task classification by a TINY local model constrained to fixed labels", "Dispatch + response through the routed model", "Per-request log line: route, model, ms, ok/failed", "Escalation: validation failure → the bigger fallback model, logged"],
    nice: ["--stats summary from the log", "Confidence threshold: ambiguous classification → default safe route", "Modelfile variants as route targets"],
    hardening: ["A real eval set per route (MOD-10)", "Cost/energy tracking", "Concurrent request queue"],
    later: ["Cloud as a fifth, allowlist-gated route (m18l3's privacy rules)", "Serve the router itself over your tailnet (SPR-25)"]
  },
  arch: `
<div class="code-wrap"><div class="code-title">ARCHITECTURE — the routing loop</div>
<pre>request text
   v
[classifier: tiny model, output MUST be one of
 CLASSIFY | GENERATE | CODE | EMBED]     (~300ms)
   v
routes.json:  { "CLASSIFY": "tiny-model",
                "GENERATE": "mid-model",
                "CODE":     "code-model",
                "EMBED":    "embed-model",
                "fallback": "mid-model" }
   v
dispatch -> validate -> ok? return
                     -> fail? ESCALATE to fallback (log it)
every request -> log.jsonl { route, model, ms, ok }</pre></div>
<p><strong>Why a model as classifier (not keywords)?</strong> Keywords rot; a 1B model with a fixed-label prompt handles novelty and costs ~300ms. <strong>Why config over code?</strong> The routing table is the product — you'll retune it from logs without touching logic. <strong>Alternative:</strong> embedding-similarity routing (embed the request, nearest labeled centroid) — faster and cheaper at scale, more setup; noted as a LATER experiment.</p>`,
  starter: `
<div class="code-wrap"><div class="code-title">PROMPT — scaffold (paste into Claude Code)</div>
<pre>Create model-router/:
- routes.json as in my architecture (I'll fill model names)
- route.js: stdin or arg -> classify via routes.json's CLASSIFY
  model with prompt: "Answer with exactly one word from:
  CLASSIFY, GENERATE, CODE, EMBED. Task: ..." -> dispatch to the
  routed model via /api/chat (or /api/embed for EMBED) ->
  validate (non-empty; JSON-valid where applicable) -> on fail,
  retry once on routes.fallback -> print result +
  "ROUTE r | MODEL m | ms | ok|escalated"
- append every request to log.jsonl
- route.js --stats: aggregate log.jsonl per route
- tests/cases.json: 12 labeled one-liners, 3 per route
No npm packages. Node 18+.
DONE WHEN: 3 sample tasks route to 3 different models.</pre></div>`,
  milestones: [
    { name: "All models answer", html: `<p>Pull every model in routes.json (respect your ceiling — on 8GB, tiny+mid can be the same 3B with different Modelfiles; that's legitimate). Sentinel through each by name.</p>`, check: "Every route target responds to a direct sentinel call" },
    { name: "Classifier holds its labels", html: `<p>Run the 12 test cases through classification only. The tiny model MUST emit exactly one of the four labels — no prose. If it chats, tighten: "Reply with one word. No punctuation." Count accuracy; 10/12+ is fine for v1.</p>`, check: "12-case classification run: labels only, 10+ correct" },
    { name: "End-to-end dispatch", html: `<p>Full pipeline on one case per route. Verify the log line names the model you expected — the router lying about routing is the classic silent bug here.</p>`, check: "Four requests hit their configured targets, logged correctly" },
    { name: "Escalation fires", html: `<p>Force a failure: point CODE at the tiny model and ask for a nontrivial function; validation should fail → fallback runs → log says escalated. Restore the table after.</p>`, check: "A forced failure produces one escalation, visible in the log" },
    { name: "Measure and tune", html: `<p>Run all 12 cases; open --stats. Now tune like an operator: if GENERATE's latency hurts, try the smaller model and re-measure quality. Every table change gets a measurement — that's the whole discipline.</p>`, check: "--stats shows per-route latency; I changed the table once based on data" },
    { name: "README with numbers", html: `<p>Document: the four routes, YOUR measured latencies per route, the escalation rule, and why one-big-model lost (your BAKEOFF.md + these logs are the receipts).</p>`, check: "README states measured per-route performance on my hardware" }
  ],
  tests: `
<table class="tbl">
<tr><th>Case</th><th>Input</th><th>Expected</th></tr>
<tr><td>Happy path ×4</td><td>One clear task per route</td><td>Correct route, sane output, log line</td></tr>
<tr><td>Ambiguous task</td><td>"help me with my email"</td><td>Some route (or safe default) — no crash, logged</td></tr>
<tr><td>Model missing</td><td>routes.json names an unpulled model</td><td>Actionable error: "model X not found — ollama pull X"</td></tr>
<tr><td>Validation failure</td><td>Force tiny model on CODE</td><td>Escalation to fallback, flagged in log</td></tr>
<tr><td>Ollama down</td><td>Server stopped</td><td>Clear connection error, no hang</td></tr>
</table>
<p><strong>Known limitation:</strong> classification adds ~300ms to every request — worth it at 4 routes, not at 1. Say so in the README (routers are for heterogeneous workloads).</p>`,
  troubleshoot: `
<table class="tbl">
<tr><th>Symptom</th><th>Likely cause</th><th>Inspect</th><th>Fix</th></tr>
<tr><td>Classifier answers in prose</td><td>Label constraint too soft</td><td>Raw classifier output in the log</td><td>"Exactly one word" + the list + temperature 0.1 (Modelfile variant helps)</td></tr>
<tr><td>Everything routes to GENERATE</td><td>Classifier bias / vague label names</td><td>Per-route counts in --stats</td><td>Add one worked example per label to the classifier prompt</td></tr>
<tr><td>RAM thrashing between requests</td><td>Too many distinct models for your RAM</td><td>ollama ps during a run</td><td>Consolidate: fewer base models + Modelfile variants (share weights)</td></tr>
<tr><td>Escalation loops</td><td>Fallback also failing validation</td><td>log.jsonl sequence</td><td>Escalate ONCE, then return the error — never retry-forever</td></tr>
<tr><td>Stats look wrong</td><td>log.jsonl half-written lines</td><td>Tail of the file</td><td>Write log lines atomically (single append per request)</td></tr>
</table>`,
  spec: [
    "Precondition: Ollama is running and every model named in routes.json is pulled (ollama list shows each)",
    "echo 'tag this email as urgent/normal' | node route.js routes to a different model than echo 'write a python scraper' | node route.js, confirmed in the printed ROUTE/MODEL line",
    "Running the 12-case labeled test suite through classification produces 10 or more correct labels",
    "Forcing a validation failure (e.g. pointing CODE at the tiny model for a nontrivial function) produces exactly one escalation to the fallback model, visible in log.jsonl",
    "With Ollama stopped, route.js prints a clear connection error and does not hang",
    "If routes.json names a model that is not pulled, route.js prints an actionable error naming the missing model (e.g. 'model X not found — ollama pull X')",
    "route.js --stats prints per-route request counts and average latency drawn from log.jsonl"
  ],
  evaluate: `
<p>A router is only proven by measurement, so these checks walk both the routing logic and the log it produces — the log is the receipt that routing actually happened.</p>
<div class="code-wrap"><div class="code-title">CHECK 1 — models available</div>
<pre>ollama list</pre></div>
<p>Passes when every model name in routes.json appears in the output. This is a precondition for every other check — pull anything missing first.</p>
<div class="code-wrap"><div class="code-title">CHECK 2 — different tasks, different routes</div>
<pre>echo "tag this email as urgent/normal" | node route.js
echo "write a python scraper" | node route.js</pre></div>
<p>Passes when the two printed ROUTE/MODEL lines name different models. Fails if both land on the same model — that's the classic silent bug where the router isn't actually routing.</p>
<div class="code-wrap"><div class="code-title">CHECK 3 — classifier accuracy</div>
<pre>Run all 12 labeled cases from tests/cases.json through classification only</pre></div>
<p>Passes at 10 or more correct out of 12. Fails below that, or if the classifier ever answers in prose instead of one label word — check the raw classifier output in the log if so.</p>
<div class="code-wrap"><div class="code-title">CHECK 4 — escalation fires once</div>
<pre>Temporarily point CODE at the tiny model in routes.json, request a nontrivial function, then check log.jsonl</pre></div>
<p>Passes when the log shows exactly one escalation entry to the fallback model for that request. Fails on zero escalations (validation too loose) or repeated escalation attempts for the same request (retry-forever bug). Restore routes.json after this check.</p>
<div class="code-wrap"><div class="code-title">CHECK 5 — Ollama down</div>
<pre>Stop Ollama, then: echo "anything" | node route.js</pre></div>
<p>Passes on a clear connection error printed within a few seconds. Fails on a hang with no output or timeout.</p>
<div class="code-wrap"><div class="code-title">CHECK 6 — missing model named</div>
<pre>Add a fake model name to routes.json, then run route.js</pre></div>
<p>Passes when the error names the specific missing model and suggests the pull command. Fails on a generic error that doesn't identify which model is missing. Revert routes.json after.</p>
<div class="code-wrap"><div class="code-title">CHECK 7 — stats output</div>
<pre>node route.js --stats</pre></div>
<p>Passes when the output breaks down request count and average latency per route, computed from log.jsonl entries you generated in checks 2–4. Fails if it's empty, crashes, or doesn't separate by route.</p>
<p>All seven green: MARK AS VERIFIED. Any red: the troubleshoot table covers each of these exact symptoms (classifier answers in prose, everything routes to GENERATE, RAM thrashing, escalation loops, malformed stats) with cause and fix.</p>`,
  ship: `
<p>Ship = the router runs from anywhere, README carries YOUR measured routing table, and the log proves a week of real use. Point your other tools at it (SPR-17's utility can dispatch through it) — a router with one client is a diagram, with three it's infrastructure.</p>`,
  understand: `
<p>You've operationalized m18's core claim: <strong>model choice is a per-task, measured decision</strong>. The three transferable pieces: a cheap model as a <em>component</em> (the classifier — models routing models), config-as-product (the tuned table is the asset), and escalate-once-with-logging (MOD-09's budget discipline in miniature). Add a cloud route behind a privacy allowlist and this becomes the hybrid architecture every serious local-first product runs.</p>`,
  improve: ["Add the allowlist-gated cloud route for cloud-allowed data only (m18l3 rules)", "Try embedding-similarity routing and race it against the classifier", "Build a per-route eval set and re-tune monthly (MOD-10)", "Expose the router on your tailnet so all your devices share it (SPR-25)"],
  pattern: "Classify → dispatch by config → validate → escalate once → log everything. Routing beats one-big-model.",
  resources: [
    { type: "docs", title: "Ollama API introduction", desc: "chat + embed endpoints the dispatcher calls.", url: "https://docs.ollama.com/api/introduction", src: "docs.ollama.com", official: true, checked: "2026-07-11" },
    { type: "docs", title: "Ollama model library", desc: "Capability flags for choosing route targets.", url: "https://ollama.com/library", src: "ollama.com", official: true, checked: "2026-07-11" },
    { type: "repo", title: "Ollama", desc: "Modelfile docs for building route-target variants.", url: "https://github.com/ollama/ollama", src: "github.com", official: true, checked: "2026-07-11" }
  ]
},

/* ================= SPR-19 ================= */
{
  id: "doc-search", code: "SPR-19",
  title: "Local Document Search",
  desc: "Semantic search over YOUR notes — embeddings, cosine similarity, grounded answers with citations. Fully offline.",
  ships: "A local semantic search tool: index your notes/docs with an Ollama embedding model, query in natural language, get the top passages plus a grounded answer that cites them — no cloud, no data leaving.",
  why: "This is the bridge from 'my agent has a notes folder' (MOD-04) to real retrieval (MOD-11): the embedding + similarity + cite pattern is THE primitive under every RAG product — and running it locally means you can finally index the private stuff.",
  demo: "node search.js \"what did we decide about the pricing page?\" → three passages from your actual notes, ranked, then a two-sentence answer citing files by name. Wifi off. Same result.",
  timeTotal: "2.5 HRS",
  mock: false,
  prereqs: ["m4", "m18"],
  compound: `
<div class="callout"><span class="co-label">GOLDEN PATH · YOUR LAST ARTIFACT</span>
Index the documents your SPR-17 utility has been summarizing — same corpus, next capability: from "compress one file" to "answer across all of them, with citations." Steal your own code too: the config-driven Ollama client from SPR-17's core.js is exactly the client this build needs. Starting fresh? Any folder of your notes works.</div>`,
  meta: { difficulty: "INTERMEDIATE", cost: "FREE", stack: "LOCAL", os: "MAC/WIN/LINUX", hw: "8GB+ RAM" },
  time: [
    ["0:00–0:10", "UNDERSTAND", "Pick the corpus (your real notes folder). Embedding model pulled."],
    ["0:10–0:25", "ARCHITECT", "Chunking rule, index shape (JSON), cosine ranking, answer prompt with citation contract."],
    ["0:25–0:45", "SETUP", "Scaffold; index build runs end to end on 3 files."],
    ["0:45–1:35", "CORE BUILD", "Full index; query pipeline; grounded answer with mandatory citations."],
    ["1:35–2:05", "TEST", "Known-answer queries, absent-answer query (must refuse), stale index detection."],
    ["2:05–2:30", "SHIP", "Index your full corpus; README; wifi-off demonstration run."]
  ],
  muv: {
    must: ["Indexer: chunk files → embed via /api/embed → store vectors+text in index.json", "Query: embed question → cosine top-k → show ranked passages with file names", "Grounded answer via local model: cites passages, REFUSES when nothing relevant (MOD-06's rule)", "Fully offline after model pull — demonstrated", "Re-index command that detects changed files"],
    nice: ["--k flag and similarity-score display", "Show the matching chunk within its file context", "Index stats: files, chunks, build time"],
    hardening: ["SQLite index for corpora beyond ~10k chunks", "Hybrid keyword+vector scoring", "Incremental re-embedding on file change events"],
    later: ["Wire into your memory vault (SPR-06) as its search layer", "Knowledge-graph hybrid retrieval (SPR-05 + MOD-11)", "Serve over the tailnet (SPR-25)"]
  },
  arch: `
<div class="code-wrap"><div class="code-title">ARCHITECTURE — index once, query forever</div>
<pre>INDEX:  notes/*.md -> chunks (~300 words, para-aligned)
        -> /api/embed (embedding model)
        -> index.json [{file, chunk, vector}]
QUERY:  question -> /api/embed -> cosine vs all vectors
        -> top-k passages
        -> answer model prompt: "Answer ONLY from these passages,
           cite file names. If they don't contain the answer,
           say NOT IN NOTES."
        -> answer + citations</pre></div>
<p><strong>Why JSON index, not a vector DB?</strong> At personal-notes scale (thousands of chunks), a flat array + cosine loop answers in milliseconds — a vector DB is HARDENING, not a starting point. <strong>Why paragraph-aligned ~300-word chunks?</strong> Big enough to carry meaning, small enough to rank precisely; splitting mid-thought is the classic quality killer. <strong>Why the refusal rule?</strong> Retrieval without grounded refusal is a hallucination amplifier — MOD-06 applies doubly when the model is small.</p>`,
  starter: `
<div class="code-wrap"><div class="code-title">PROMPT — scaffold (paste into Claude Code)</div>
<pre>Create doc-search/:
- config.json: { baseUrl, embedModel: "EMBED_MODEL",
  answerModel: "MY_MID_MODEL", notesDir: "PATH", k: 3 }
- index.js: walk notesDir (.md/.txt), chunk ~300 words on
  paragraph boundaries, POST each to /api/embed, write
  index.json [{file, text, vector, mtime}]. Skip unchanged
  files by mtime on rebuild. Print: files, chunks, seconds.
- search.js QUESTION: embed question, cosine top-k, print ranked
  passages (file + score), then ask answerModel to answer ONLY
  from them with file citations, refusing with "NOT IN NOTES"
  when irrelevant. Print the answer.
- cosine in plain JS. No npm packages. Node 18+.
DONE WHEN: index.js indexes 3 sample files and search.js answers
a question about them with a citation.</pre></div>
<div class="callout"><span class="co-label">TESTED STARTER — known-good fallback</span>
Scaffold prompt fighting you? Clone the tested skeleton and keep moving: <span class="dim">git clone https://github.com/numbpun/agentic-mentor-starters</span> — folder <span class="dim">spr-19-doc-search</span>. Its happy path was executed before publishing and every model-call slot is marked in the code. The prompt above stays the primary path — running your own scaffold is part of the training.</div>`,
  milestones: [
    { name: "Index builds", html: `<p>Run index.js on 3 real files first. Open index.json — chunks should read like coherent paragraphs, vectors should be long float arrays. Malformed chunks here poison everything downstream.</p>`, check: "index.json has readable, paragraph-shaped chunks with vectors" },
    { name: "Similarity sanity check", html: `<p>Before the answer layer: query something you KNOW is in one file. The right chunk must rank top-3. If not, your chunking is off (too big/small) or the embedding model isn't a real embedding model — fix before proceeding.</p>`, check: "A known passage ranks in the top 3 for its natural question" },
    { name: "Grounded answer with citations", html: `<p>Wire the answer prompt. Every claim must trace to a shown passage; file names cited inline. Uncited assertions = tighten the prompt ("If a fact is not in the passages, do not state it").</p>`, check: "Answers cite file names and contain nothing beyond the passages" },
    { name: "The refusal test", html: `<p>Ask something your notes definitely don't cover ("what's my blood type?"). Required: "NOT IN NOTES" — not a confident invention. This single behavior separates a trustworthy tool from a liability; iterate until it's reliable.</p>`, check: "Absent-answer queries produce the refusal sentinel, consistently" },
    { name: "Full corpus + re-index", html: `<p>Index your whole real notes folder. Time it (README). Touch one file, rebuild — only that file re-embeds (mtime check). Then run 5 real questions you'd actually ask.</p>`, check: "Full corpus indexed; incremental rebuild works; 5 real queries useful" },
    { name: "The offline proof", html: `<p>Wifi OFF. Run a query end to end. Note it in the README — this is the sprint's thesis demonstrated: private search over private notes with zero network.</p>`, check: "A full query round-trip succeeded with networking disabled" }
  ],
  tests: `
<table class="tbl">
<tr><th>Case</th><th>Input</th><th>Expected</th></tr>
<tr><td>Happy path</td><td>Question with a known answer in notes</td><td>Right passage top-3; answer cites the file</td></tr>
<tr><td>Absent answer</td><td>Question not covered by notes</td><td>"NOT IN NOTES" refusal, no invention</td></tr>
<tr><td>Invalid input</td><td>Empty question</td><td>Usage message, no crash</td></tr>
<tr><td>Dependency failure</td><td>Ollama down mid-query</td><td>Actionable connection error</td></tr>
<tr><td>Model-output failure</td><td>Answer model ignores citation rule</td><td>Caught in review; prompt tightened (log the raw)</td></tr>
<tr><td>Stale index</td><td>Note edited, no rebuild</td><td>mtime mismatch warning on query (or auto-suggest rebuild)</td></tr>
</table>
<p><strong>Known limitation:</strong> flat cosine scan is O(chunks) — fine to ~10k chunks; SQLite/ANN is the documented HARDENING path.</p>`,
  troubleshoot: `
<table class="tbl">
<tr><th>Symptom</th><th>Likely cause</th><th>Inspect</th><th>Fix</th></tr>
<tr><td>All similarity scores near-identical</td><td>Generative model used for embeddings</td><td>config embedModel; vector values</td><td>Pull a dedicated embedding model; re-index</td></tr>
<tr><td>Right file, wrong chunk ranks</td><td>Chunks too large (meaning diluted)</td><td>Chunk sizes in index.json</td><td>Reduce toward ~300 words, respect paragraphs; re-index</td></tr>
<tr><td>Answers hallucinate beyond passages</td><td>Answer model too creative / prompt soft</td><td>Compare answer to shown passages</td><td>Lower temperature; add the "no facts outside passages" line; smaller k</td></tr>
<tr><td>Index build very slow</td><td>Embedding one chunk per request over a big corpus</td><td>Chunk count × per-call ms</td><td>Normal first time; incremental rebuilds fix the daily case</td></tr>
<tr><td>Unicode/gibberish chunks</td><td>Non-text files swept into the walk</td><td>Offending index entries' file field</td><td>Filter extensions strictly (.md/.txt); re-index</td></tr>
</table>`,
  spec: [
    "Precondition: Ollama is running with the configured embedding model and answer model both pulled",
    "node index.js builds index.json from a real notes folder, and index.json contains readable, paragraph-shaped chunks with non-empty vector arrays",
    "For a question with a known answer in the notes, the matching chunk ranks in the top 3 results and the final answer cites the correct file name",
    "For a question the notes do not cover, search.js prints the exact refusal 'NOT IN NOTES' rather than an invented answer",
    "Editing one file and re-running the indexer only re-embeds that changed file (confirmed via mtime check or index rebuild timing), not the whole corpus",
    "A full query (node search.js \"...\") completes successfully with networking/wifi disabled",
    "An empty question to search.js prints a usage message and does not crash"
  ],
  evaluate: `
<p>Retrieval is only trustworthy if grounding and refusal both hold, so these checks test the full loop: chunk, embed, rank, cite, refuse, and the offline claim underneath all of it.</p>
<div class="code-wrap"><div class="code-title">CHECK 1 — models pulled</div>
<pre>ollama list</pre></div>
<p>Passes when both the embedding model and answer model from config.json appear. Precondition for every check below.</p>
<div class="code-wrap"><div class="code-title">CHECK 2 — index quality</div>
<pre>node index.js
then open index.json</pre></div>
<p>Passes when chunks read as coherent paragraphs (not mid-sentence fragments) and each entry has a non-empty numeric vector array. Fails on garbled chunks or empty/null vectors — that poisons every query downstream.</p>
<div class="code-wrap"><div class="code-title">CHECK 3 — known-answer query</div>
<pre>node search.js "a question you know is answered in your notes"</pre></div>
<p>Passes when the correct file's chunk appears in the top 3 ranked passages and the final answer names that file. Fails if the right chunk ranks outside the top 3 or the answer doesn't cite it.</p>
<div class="code-wrap"><div class="code-title">CHECK 4 — refusal test</div>
<pre>node search.js "a question your notes definitely do not cover"</pre></div>
<p>Passes only on the literal string "NOT IN NOTES" in the output. Fails on any confident invented answer — this is the single behavior that separates a trustworthy tool from a liability, per this sprint's own design note.</p>
<div class="code-wrap"><div class="code-title">CHECK 5 — incremental re-index</div>
<pre>Edit one note file, then: node index.js</pre></div>
<p>Passes when the rebuild is visibly faster than the first full build and/or the console output confirms only the changed file re-embedded. Fails if every file re-embeds on every run regardless of changes.</p>
<div class="code-wrap"><div class="code-title">CHECK 6 — offline proof</div>
<pre>Disable wifi, then: node search.js "any question"</pre></div>
<p>Passes on a normal successful round-trip since Ollama runs on localhost. Fails if the tool errors or hangs waiting on any external network call.</p>
<div class="code-wrap"><div class="code-title">CHECK 7 — empty input</div>
<pre>node search.js ""</pre></div>
<p>Passes on a usage message with no crash. Fails on a stack trace or a hang.</p>
<p>All seven green: MARK AS VERIFIED. Any red: the troubleshoot table covers each symptom (near-identical similarity scores, wrong chunk ranking, hallucinated answers, slow index builds, gibberish chunks) with its likely cause and fix.</p>`,
  ship: `
<p>Ship = your REAL notes indexed, five real queries answered with citations, the refusal test passing, and the wifi-off run documented. Alias it (<span class="dim">notes-search "..."</span>) so it enters your actual workflow this week.</p>`,
  understand: `
<p>You built retrieval from primitives: <strong>chunk → embed → cosine → ground → cite → refuse</strong>. Every RAG stack — including MOD-11's graph-hybrid and SPR-05's knowledge graph — is this loop with better indexing. Doing it locally taught the two truths vendors blur: chunking quality dominates retrieval quality, and grounded refusal is a feature you must build, not a default you inherit.</p>`,
  improve: ["Swap index.json for SQLite when your corpus outgrows the scan (the schema barely changes)", "Add hybrid scoring: exact-keyword hits boost cosine rank", "Point it at your memory vault (SPR-06) — the vault becomes searchable memory", "Combine with your knowledge graph (SPR-05) for entity-hop + semantic retrieval (MOD-11's hybrid)"],
  pattern: "Chunk → embed → cosine → ground → cite → refuse. RAG from primitives, private by default.",
  resources: [
    { type: "docs", title: "Ollama API introduction", desc: "The embed endpoint powering the index.", url: "https://docs.ollama.com/api/introduction", src: "docs.ollama.com", official: true, checked: "2026-07-11" },
    { type: "docs", title: "Ollama model library", desc: "Find the embedding models (capability-flagged).", url: "https://ollama.com/library", src: "ollama.com", official: true, checked: "2026-07-11" },
    { type: "repo", title: "ollama-js", desc: "Official JS client if you outgrow raw fetch.", url: "https://github.com/ollama/ollama-js", src: "github.com", official: true, checked: "2026-07-11" },
    { type: "video", title: "RAG Tutorial with Ollama and ChromaDB", desc: "The same pipeline with a vector DB — watch after you hand-roll it here. Title per search metadata.", url: "https://www.youtube.com/watch?v=g8fMRuGR5z0", src: "youtube.com", official: false, checked: "2026-07-14" },
    { type: "video", title: "RAG Basics Explained — Local RAG Setup", desc: "Concept-level companion to this build's chunk/embed/retrieve steps. Title per search metadata.", url: "https://www.youtube.com/watch?v=UuepzspChuQ", src: "youtube.com", official: false, checked: "2026-07-14" }
  ]
}
);

Object.assign(LESSON_SPRINTS, {
  m17l3: "local-utility",
  m18l2: "model-router",
  m18l3: "doc-search"
});

RESOURCES.push(
  { id: "ollama-repo", title: "Ollama (official repository)", url: "https://github.com/ollama/ollama",
    category: "official-repository", publisher: "Ollama", official: true,
    topics: ["local-models", "ollama"], relatedModules: ["m17", "m18"], relatedSprints: ["local-utility", "model-router", "doc-search", "model-gateway"],
    level: "beginner", whyUseful: "The local-model runtime: installers for every platform, Modelfile docs, server config. MIT; very active (v0.31.x era).",
    dateChecked: "2026-07-11", license: "MIT" },
  { id: "ollama-api-docs", title: "Ollama API documentation", url: "https://docs.ollama.com/api/introduction",
    category: "official-docs", publisher: "Ollama", official: true,
    topics: ["local-models", "api", "embeddings", "structured-output"], relatedModules: ["m17", "m18"], relatedSprints: ["local-utility", "model-router", "doc-search"],
    level: "intermediate", whyUseful: "REST endpoints (generate/chat/embed) on localhost:11434; explicitly stability-committed.", dateChecked: "2026-07-11" },
  { id: "ollama-library", title: "Ollama model library", url: "https://ollama.com/library",
    category: "official-docs", publisher: "Ollama", official: true,
    topics: ["local-models", "model-selection", "licenses"], relatedModules: ["m17", "m18"], relatedSprints: ["local-utility", "model-router"],
    level: "beginner", whyUseful: "Sizes, quantizations, capability flags (tools/vision/embedding), and licenses per model — the selection catalog.",
    dateChecked: "2026-07-11", warnings: ["Model licenses vary per model — check before commercial use."] },
  { id: "ollama-python", title: "ollama-python (official client)", url: "https://github.com/ollama/ollama-python",
    category: "official-repository", publisher: "Ollama", official: true,
    topics: ["local-models", "python"], relatedModules: ["m18"], relatedSprints: ["local-utility"],
    level: "intermediate", whyUseful: "Official Python wrapper for the API — the Python-path default in Stage 2 sprints.", dateChecked: "2026-07-11", license: "MIT" },
  { id: "ollama-js", title: "ollama-js (official client)", url: "https://github.com/ollama/ollama-js",
    category: "official-repository", publisher: "Ollama", official: true,
    topics: ["local-models", "javascript"], relatedModules: ["m18"], relatedSprints: ["doc-search"],
    level: "intermediate", whyUseful: "Official JS wrapper, for when raw fetch stops being fun.", dateChecked: "2026-07-11", license: "MIT" }
);
