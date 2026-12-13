/* ============================================================
   AGENTIC MENTOR — Voice Systems (Phase 2)
   Pushes into MODULES / SPRINTS / LESSON_SPRINTS / RESOURCES.
   URLs HTTP-verified + F5-TTS licenses checked 2026-07-11.
   ============================================================ */

MODULES.push(

/* ================= MOD-23 ================= */
{
  id: "m23", code: "MOD-23", num: "23", prereqs: ["m17"], timeEst: "~1.5 HRS",
  title: "Voice AI & Local Voice",
  blurb: "The mic-to-speaker pipeline, offline dictation, local TTS — and the consent rules that separate voice builders from voice impersonators.",
  objective: "Understand every stage of the voice pipeline, run local speech-to-text and text-to-speech on your machine, and internalize the consent framework before touching anyone's voice.",
  lessons: [
    {
      id: "m23l1",
      title: "Voice AI architecture",
      sub: "Seven stages, one latency budget, and a microphone you must be able to kill.",
      brief: `
<p>Every voice system — Jarvis fantasy or call-center reality — is this pipeline:</p>
<div class="code-wrap"><div class="code-title">ARCHITECTURE — the voice loop</div>
<pre>microphone
  -> VAD (voice activity detection: is someone speaking?)
  -> STT (speech-to-text)
  -> agent/model (understand -> maybe call tools)
  -> TTS (text-to-speech)
  -> speaker
     ... and the clock is running the whole way</pre></div>
<h3>The decisions that shape everything</h3>
<table class="tbl">
<tr><th>Decision</th><th>Options</th><th>Rule of thumb</th></tr>
<tr><td>Batch vs streaming STT</td><td>Transcribe after silence vs while speaking</td><td>Batch is 10x simpler; start there (dictation, push-to-talk). Streaming is for conversations</td></tr>
<tr><td>Turn detection</td><td>Silence timeout vs semantic end-of-thought</td><td>Silence timeout (~0.7–1s) is the honest v1</td></tr>
<tr><td>Interruptions</td><td>Ignore vs stop-TTS-on-speech</td><td>Real-time agents need barge-in (m24); assistants can ignore it</td></tr>
<tr><td>Wake word vs push-to-talk</td><td>Always-listening vs explicit activation</td><td>Push-to-talk: simpler AND more private. Wake words are a LATER, always</td></tr>
<tr><td>Local vs cloud per stage</td><td>Any mix</td><td>STT + TTS local is very achievable (this module); the model follows m18l3's routing</td></tr>
</table>
<h3>The latency budget</h3>
<p>Conversation feels natural under roughly <strong>1 second</strong> from end-of-speech to start-of-reply; past ~2s it feels broken. Rough spend: VAD ~0.1s, local STT 0.3–1s (size-dependent), model 0.5–2s, TTS first-audio 0.2–0.5s. Streaming everything overlaps these; batch stacks them — which is why real-time (m24) is its own discipline.</p>
<div class="callout danger"><span class="co-label">PRIVACY FLOOR</span>
A microphone pipeline is surveillance hardware pointed at your life. Non-negotiables from day one: explicit activation (no always-on listening in anything you build here), no audio stored by default, visible listening indicator, and a kill switch that stops the mic — not just the reply.</div>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Feel the budget: record yourself asking a question (any voice memo app), note the file's duration, then time any transcription of it you can run (or just read it aloud and count). Now add 1.5s of model + TTS on top. That's why every stage fights for milliseconds.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Dictation tool — streaming or batch STT? <span class="dim">Batch: push-to-talk, transcribe on release. Simpler and sufficient.</span>
Q2: What does VAD buy you? <span class="dim">Not transcribing silence: cheaper, faster, and it's your turn-detection signal.</span>
Q3: Where must the kill switch act? <span class="dim">At the microphone/capture layer — killing downstream stages still leaves you recorded.</span></div>`,
      build: {
        title: "Spec your first voice build",
        time: "EST. 10 MIN",
        html: `
<p>Write VOICE-SPEC.md for the sprint you'll run first (dictation = easiest, Jarvis = most fun): activation method, batch/streaming, which stages run local, target latency, where audio lives (answer: nowhere), and the kill switch. Every later milestone checks against this file.</p>`
      },
      proof: [
        "I can draw the seven-stage pipeline from memory",
        "VOICE-SPEC.md exists with activation, latency target, and kill switch defined",
        "I can explain why push-to-talk beats a wake word for v1"
      ],
      resources: [
        { type: "repo", title: "whisper.cpp", desc: "Local STT engine #1: C/C++, runs everywhere, Apple Silicon champion.", url: "https://github.com/ggml-org/whisper.cpp", src: "github.com" },
        { type: "repo", title: "Pipecat", desc: "The real-time voice framework you'll meet in MOD-24 — skim what 'streaming everything' looks like.", url: "https://github.com/pipecat-ai/pipecat", src: "github.com" }
      ]
    },
    {
      id: "m23l2",
      title: "Local speech-to-text & dictation",
      sub: "Whisper-class models turned your laptop into a transcription machine. Free, offline, yours.",
      brief: `
<p>Local STT is a solved problem thanks to Whisper-class models. Two production-grade engines:</p>
<table class="tbl">
<tr><th></th><th>whisper.cpp</th><th>Faster-Whisper</th></tr>
<tr><td>What</td><td>C/C++ port, zero Python</td><td>Python, CTranslate2 backend</td></tr>
<tr><td>Shines on</td><td>Apple Silicon (Metal), embedded, CLI pipelines</td><td>NVIDIA GPUs; easy Python integration</td></tr>
<tr><td>Integration</td><td>Subprocess/CLI or bindings</td><td>pip install, three lines of Python</td></tr>
<tr><td>Pick when</td><td>Mac-first or dependency-phobic</td><td>Your app is Python anyway (our sprints)</td></tr>
</table>
<h3>Model sizes — the dictation sweet spot</h3>
<table class="tbl">
<tr><th>Whisper size</th><th>Rough footprint</th><th>Verdict for dictation</th></tr>
<tr><td>tiny / base</td><td>~75–150MB</td><td>Fast, noticeable errors — drafts only</td></tr>
<tr><td>small</td><td>~500MB</td><td><strong>The sweet spot:</strong> near-instant on modern laptops, good accuracy</td></tr>
<tr><td>medium / large</td><td>1.5–3GB+</td><td>Best accuracy; latency hurts without GPU — batch transcription territory</td></tr>
</table>
<h3>Hardware pathways</h3>
<table class="tbl">
<tr><th>Hardware</th><th>Path</th></tr>
<tr><td>Apple Silicon</td><td>whisper.cpp with Metal, or Faster-Whisper CPU — small model flies on both</td></tr>
<tr><td>NVIDIA GPU</td><td>Faster-Whisper CUDA — medium becomes real-time</td></tr>
<tr><td>CPU-only</td><td>Faster-Whisper int8 or whisper.cpp, tiny/base/small models</td></tr>
<tr><td>Low-resource</td><td>tiny model + shorter clips; still beats typing on a phone keyboard</td></tr>
</table>
<h3>The mechanics your dictation tool needs</h3>
<ul>
<li><strong>Chunking:</strong> batch engines want complete utterances — push-to-talk gives you natural chunks for free.</li>
<li><strong>Silence detection:</strong> trim leading/trailing silence before transcribing; it's free accuracy.</li>
<li><strong>Streaming caveat:</strong> Whisper-class models are not natively streaming; "live" implementations (e.g. WhisperLive) re-run windows — fine, but not the v1 path.</li>
<li><strong>Output plumbing:</strong> clipboard first (universal), synthetic typing later (OS-permission rabbit hole).</li>
<li><strong>Privacy:</strong> transcribe from a temp buffer, delete on completion, store text only if the user asked. No audio history by default.</li>
</ul>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Accuracy audit: record 30 seconds of yourself with real vocabulary (project names, jargon). Transcribe with the small model. Count the errors and note WHICH words fail — proper nouns and jargon, predictably. That failure list becomes your custom-vocabulary extension later.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Which model size for push-to-talk dictation on a modern laptop? <span class="dim">small — the accuracy/latency sweet spot.</span>
Q2: Why is push-to-talk technically convenient, beyond privacy? <span class="dim">It hands the engine complete utterances — no streaming machinery needed.</span>
Q3: Default audio retention policy? <span class="dim">None: temp buffer, transcribe, delete.</span></div>`,
      build: {
        title: "First local transcription",
        time: "EST. 25 MIN",
        html: `
<p>Install Faster-Whisper (<span class="dim">pip install faster-whisper</span>) or whisper.cpp (clone + make, per README). Transcribe: (1) a clean voice memo, (2) one recorded while music plays, (3) one with your project's jargon. Note accuracy + seconds for each in VOICE-SPEC.md. That's your engine baseline for SPR-27.</p>`
      },
      proof: [
        "A local model transcribed my actual voice on my actual machine",
        "I measured accuracy on clean / noisy / jargon-heavy audio",
        "I know my engine + model size choice for the dictation sprint, with numbers"
      ],
      resources: [
        { type: "repo", title: "Faster-Whisper", desc: "Python STT engine on CTranslate2 — the sprints' default.", url: "https://github.com/SYSTRAN/faster-whisper", src: "github.com" },
        { type: "repo", title: "whisper.cpp", desc: "The C/C++ engine — Apple Silicon and zero-dependency path.", url: "https://github.com/ggml-org/whisper.cpp", src: "github.com" },
        { type: "repo", title: "WhisperLive", desc: "COMMUNITY: near-live transcription server on Whisper — reference for the streaming extension, not the v1 path.", url: "https://github.com/collabora/WhisperLive", src: "github.com" }
      ]
    },
    {
      id: "m23l3",
      title: "Local TTS & voice personas — with consent",
      sub: "Your machine can speak. Whose voice it speaks with is an ethics question before an engineering one.",
      brief: `
<p>Local text-to-speech, two very different tools:</p>
<table class="tbl">
<tr><th></th><th>Piper</th><th>F5-TTS</th></tr>
<tr><td>What</td><td>Fast neural TTS with pretrained voices</td><td>Diffusion-transformer TTS with zero-shot voice conditioning</td></tr>
<tr><td>Speed</td><td>Real-time+ on CPU — assistant-grade</td><td>GPU strongly recommended; slower, higher fidelity</td></tr>
<tr><td>Voices</td><td>Catalog of pretrained voices; fine-tune path exists</td><td>Clones from a short reference clip (SEE CONSENT, below)</td></tr>
<tr><td>Licenses</td><td>Engine GPL-family (current repo: piper1-gpl); per-voice licenses vary</td><td>Code MIT, but <strong>pretrained models CC-BY-NC — non-commercial</strong></td></tr>
<tr><td>Pick for</td><td>Assistants (SPR-26), anything real-time</td><td>Quality voice work, your own-voice project (SPR-28)</td></tr>
</table>
<p>Vocabulary: <strong>speaker conditioning</strong> = steering output toward a reference voice; <strong>voice cloning</strong> = conditioning good enough to be recognizably that person. The second is where ethics stops being abstract.</p>
<div class="callout danger"><span class="co-label">THE CONSENT FRAMEWORK — NOT OPTIONAL</span>
You may build voices from: <strong>your own voice</strong> · a voice under an <strong>explicit license</strong> for this use · a <strong>consenting speaker</strong> (written, revocable) · a <strong>fictional voice</strong> (persona parameters, no real-person reference). You may NOT: clone actors, public figures, private individuals, or anyone who hasn't consented — and you may not build anything whose purpose is to deceive a listener about who is speaking. This isn't just curriculum policy: voice-cloning fraud is a crime with victims, and several jurisdictions now regulate voice replicas. Disclose synthetic speech where a reasonable listener might be misled; keep a deletion path for every recording and model you make (SPR-28 requires one).</div>
<h3>Personas without impersonation</h3>
<p>Want a distinctive voice with zero consent problems? Design it from non-identifying parameters: pace, warmth, energy, pitch range, pause style, formality, vocabulary. Pick a base voice, tune delivery (rate/pitch controls, punctuation-driven pauses, SSML-style phrasing where supported), and write a persona sheet the same way you'd write an agent's SOUL.md. Distinct, consistent, and nobody's identity borrowed.</p>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
License inspection: open the Piper voices you'd consider and F5-TTS's model card. Write down: engine license, voice/model license, and whether YOUR intended use (personal? commercial?) is allowed. Two minutes now beats a takedown later — model licenses and code licenses differ constantly (F5-TTS is the canonical example).</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: F5-TTS code is MIT — so commercial use is fine? <span class="dim">No: the pretrained models are CC-BY-NC. Code license ≠ model license.</span>
Q2: A friend says "sure, clone my voice" on a call. Enough? <span class="dim">Get it written and revocable, scope the use, and give them the deletion path.</span>
Q3: You need a distinctive assistant voice for a commercial product. Safest route? <span class="dim">A licensed/pretrained voice with commercial terms, or a designed persona — never a cloned real person.</span></div>`,
      build: {
        title: "Make your machine speak, twice",
        time: "EST. 25 MIN",
        html: `
<p>1. Install Piper (per piper1-gpl README) and synthesize a paragraph with two different pretrained voices. 2. Write PERSONA.md for your future assistant: pace, warmth, energy, formality, pause style — then pick the Piper voice + settings that match. 3. Note synthesis speed (Piper on CPU should be real-time-ish) — that number gates SPR-26's conversational feel.</p>`
      },
      proof: [
        "Local TTS produced audio on my machine with two different voices",
        "PERSONA.md defines my assistant's voice in non-identifying parameters",
        "I checked engine AND voice/model licenses against my intended use"
      ],
      resources: [
        { type: "repo", title: "Piper (piper1-gpl)", desc: "Fast local TTS — current development repo. Check per-voice licenses.", url: "https://github.com/OHF-Voice/piper1-gpl", src: "github.com" },
        { type: "repo", title: "F5-TTS", desc: "Zero-shot voice conditioning. Code MIT; MODELS CC-BY-NC (non-commercial) — consent framework applies.", url: "https://github.com/SWivid/F5-TTS", src: "github.com" },
        { type: "repo", title: "Piper Recording Studio", desc: "Record your own voice dataset for a Piper fine-tune — the own-voice path.", url: "https://github.com/rhasspy/piper-recording-studio", src: "github.com" }
      ]
    }
  ]
},

/* ================= MOD-24 ================= */
{
  id: "m24", code: "MOD-24", num: "24", prereqs: ["m23", "m9"], timeEst: "~1.5 HRS",
  title: "Real-Time Voice & Customer Service",
  blurb: "Streaming pipelines, barge-in, telephony — and how to build a service agent that discloses, grounds, and escalates instead of improvising policy.",
  objective: "Understand real-time voice engineering well enough to build a browser customer-service agent that is honest, grounded, and interruptible.",
  lessons: [
    {
      id: "m24l1",
      title: "Real-time voice engineering",
      sub: "Batch pipelines stack latency; real-time pipelines overlap everything.",
      brief: `
<p>Real-time voice means every stage streams and overlaps: STT emits partial words while you speak, the model starts on a near-final transcript, TTS speaks sentence one while sentence two generates. New problems appear exactly here:</p>
<table class="tbl">
<tr><th>Problem</th><th>What it is</th><th>Standard answer</th></tr>
<tr><td>Transport</td><td>Moving audio with ~100ms budgets</td><td>WebRTC (browser/phone-grade, lossy-tolerant); WebSockets OK for v1 demos</td></tr>
<tr><td>Turn detection</td><td>When has the caller finished?</td><td>VAD + silence window; semantic end-pointing is the upgrade</td></tr>
<tr><td>Barge-in</td><td>Caller talks over the bot</td><td>Detect speech during TTS → stop speaking, start listening. Non-negotiable for phone</td></tr>
<tr><td>Call state</td><td>What's been said/collected/promised</td><td>Explicit state object per call — MOD-09's trace discipline at voice speed</td></tr>
<tr><td>Handoffs</td><td>Bot → human transfer</td><td>A tool call that queues/forwards with a summary attached</td></tr>
</table>
<h3>The framework landscape (all verified active)</h3>
<table class="tbl">
<tr><th>Tool</th><th>What it is</th><th>Reach for it when</th></tr>
<tr><td>Pipecat</td><td>Open-source Python framework for voice/multimodal agent pipelines</td><td>You want composable STT/LLM/TTS stages — our SPR-29 default</td></tr>
<tr><td>LiveKit Agents</td><td>Agents framework on LiveKit's open-source WebRTC infrastructure</td><td>You're building on WebRTC rooms / need production media infra + telephony</td></tr>
<tr><td>Twilio Voice / Media Streams</td><td>Telephony provider; Media Streams = raw call audio over WebSockets</td><td>The phone network is involved</td></tr>
</table>
<p>Speech-to-speech models (audio in, audio out, no text middle) exist and cut latency further — treat them as the frontier option; the STT→LLM→TTS pipeline is the learnable, debuggable default (you can READ its transcript).</p>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Read one real pipeline before building one: open Pipecat's quickstart and identify our seven stages in their code (transport, VAD, STT, LLM, TTS...). Naming the stages in someone's production framework is the fastest way to make the architecture stick.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Why does real-time feel fast even though the same work happens? <span class="dim">Stages overlap via streaming instead of stacking sequentially.</span>
Q2: What must happen the instant a caller interrupts? <span class="dim">TTS stops, capture resumes — barge-in beats finishing your sentence.</span>
Q3: Why prefer STT→LLM→TTS over speech-to-speech while learning? <span class="dim">There's a text transcript to log, ground, and debug.</span></div>`,
      build: {
        title: "Trace a framework's pipeline",
        time: "EST. 20 MIN",
        html: `
<p>Do the drill formally: from Pipecat's quickstart (or LiveKit Agents' docs), sketch the data flow mic→speaker in their terms, labeling each of our seven stages and where barge-in is handled. Ten lines in a note. You now speak both dialects — theory and framework.</p>`
      },
      proof: [
        "I mapped a real framework's pipeline onto the seven stages",
        "I can say where turn detection and barge-in live in it",
        "I know which transport (WebRTC/WebSocket/telephony) fits which deployment"
      ],
      resources: [
        { type: "docs", title: "Pipecat docs", desc: "The composable voice-pipeline framework — SPR-29's default.", url: "https://docs.pipecat.ai/", src: "docs.pipecat.ai" },
        { type: "docs", title: "LiveKit Agents docs", desc: "Agents on production WebRTC infrastructure, with telephony paths.", url: "https://docs.livekit.io/agents/", src: "docs.livekit.io" },
        { type: "docs", title: "Twilio Media Streams", desc: "Raw phone-call audio over WebSockets — the phone extension's plumbing.", url: "https://www.twilio.com/docs/voice/media-streams", src: "twilio.com" }
      ]
    },
    {
      id: "m24l2",
      title: "Customer-service agents done right",
      sub: "Disclose. Ground. Escalate. The three verbs that keep a service bot from becoming a liability.",
      brief: `
<p>A customer-service voice agent is an agent with MOD-06's grounding rules under a service-desk contract:</p>
<table class="tbl">
<tr><th>Rule</th><th>Implementation</th></tr>
<tr><td>DISCLOSE</td><td>First utterance says it's an AI agent. Always. Recording disclosure too where calls are recorded — consent rules vary by jurisdiction (two-party-consent regions exist): check yours</td></tr>
<tr><td>GROUND</td><td>Answers come ONLY from the approved knowledge base; policy questions outside it get "let me connect you with a person" — a bot that improvises refund policy is writing checks your business must honor</td></tr>
<tr><td>ESCALATE</td><td>Uncertainty, frustration, repeated failure, or an explicit ask → human transfer/callback with a summary. Escalation is a feature, not a failure</td></tr>
<tr><td>COLLECT SAFELY</td><td>Basic info via safe tool calls; no payment/credential collection in v1 — ever, by absence (D8's rule)</td></tr>
<tr><td>LOG</td><td>Transcript + outcome per conversation; those logs are your eval set (MOD-10)</td></tr>
<tr><td>LET GO</td><td>The user can end the conversation at any moment, and silence handling ("are you still there?" → graceful close) is designed, not accidental</td></tr>
</table>
<h3>Evaluation cases before launch</h3>
<p>Minimum eval set: an in-KB question (answered + cited), an out-of-KB policy question (escalates, does NOT improvise), an angry caller (offers human), silence (graceful), an interruption (barge-in), and an off-topic request (polite refusal). Run them after every prompt change — MOD-10's regression thinking, verbatim.</p>
<div class="callout danger"><span class="co-label">HARD LINE</span>
No deceptive outbound robocalling — this curriculum builds inbound/user-initiated agents only. Voice agents that pretend to be human, mask their purpose, or cold-call at scale are how you meet regulators (and deserve to).</div>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Call a real company's phone bot (any big airline/bank). Score it against the table: did it disclose? ground? escalate gracefully? handle your interruption? You'll find gaps in 60 seconds — the same gaps YOUR eval set exists to catch.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Caller asks about a policy not in your KB. The agent should…? <span class="dim">Say it doesn't have that information and offer a human — never improvise policy.</span>
Q2: Why are transcripts + outcomes mandatory? <span class="dim">They're the audit trail AND the eval set that catches regressions.</span>
Q3: When must the AI disclosure happen? <span class="dim">First utterance — before any business is discussed.</span></div>`,
      build: {
        title: "Write the service contract",
        time: "EST. 20 MIN",
        html: `
<p>For SPR-29: write CONTRACT.md — the disclosure line verbatim, the KB scope (what it MAY answer), the escalation triggers, the collect-list (and the never-collect list), and your six eval cases with expected behavior. The sprint implements this file.</p>`
      },
      proof: [
        "CONTRACT.md has a verbatim disclosure line and KB scope",
        "Escalation triggers and never-collect list are explicit",
        "Six eval cases with expected behavior are written BEFORE building"
      ],
      resources: [
        { type: "docs", title: "Twilio Voice docs", desc: "Telephony-side capabilities and compliance surface for the phone extension.", url: "https://www.twilio.com/docs/voice", src: "twilio.com" },
        { type: "docs", title: "Pipecat docs", desc: "Where CONTRACT.md becomes pipeline code in SPR-29.", url: "https://docs.pipecat.ai/", src: "docs.pipecat.ai" }
      ]
    }
  ]
}
);

/* ============================================================
   STAGE 7 SPRINTS
   ============================================================ */
SPRINTS.push(

/* ================= SPR-26 ================= */
{
  id: "local-jarvis", code: "SPR-26",
  title: "Local Jarvis-Style Assistant",
  desc: "Push-to-talk in, spoken answer out, two safe tools in between — every stage running on YOUR machine.",
  ships: "A local voice assistant: push-to-talk capture → local STT (faster-whisper) → Ollama model → 2+ allowlisted safe tools → local TTS (Piper) → speaker, with a visible transcript, graceful tool-failure handling, and an instant kill switch.",
  why: "The Jarvis fantasy, minus the cloud dependency and the privacy bill: nothing you say leaves the machine. It's also the integration exam for Stages 2+3: local models, tool allowlists, and loop discipline in one artifact.",
  demo: "Hold the key: 'what's on my task list, and add: review the sprint doc.' Release. One second later your machine speaks the list back and confirms the add. The transcript window shows every stage; Escape kills the mic dead. Wifi is off.",
  timeTotal: "3 HRS",
  mock: false,
  prereqs: ["m18", "m23"],
  meta: { difficulty: "ADVANCED", cost: "FREE", stack: "LOCAL", os: "MAC/WIN/LINUX", hw: "16GB+ RAM RECOMMENDED (small-model path: 8GB)" },
  time: [
    ["0:00–0:15", "UNDERSTAND", "VOICE-SPEC.md + PERSONA.md ready (m23 builds). Pick the two tools."],
    ["0:15–0:45", "SETUP", "Python env: faster-whisper, sounddevice, piper. Ollama model chosen. Each piece sentinel-tested SOLO."],
    ["0:45–1:30", "PIPELINE", "Push-to-talk record → STT → model → TTS, no tools yet. Latency measured."],
    ["1:30–2:15", "TOOLS", "Tool registry (time, notes/tasks), model calls them, failures handled."],
    ["2:15–2:45", "TEST", "The six cases below, incl. tool failure + kill switch."],
    ["2:45–3:00", "SHIP", "Run instructions; persona applied; wifi-off demonstration."]
  ],
  muv: {
    must: ["Push-to-talk activation ONLY (hold a key / press-toggle) — no always-listening", "Local STT (faster-whisper small default; whisper.cpp alternative)", "Local model via Ollama answers; conversation state within a session", "At least 2 allowlisted tools: current time + local task/note list (read AND add). NO shell access", "Local TTS speaks the reply (Piper default)", "Visible running transcript of everything heard/said/called", "A failed tool call produces a spoken, honest error — not a crash or invention", "Kill switch: one key stops capture immediately"],
    nice: ["Persona applied (PERSONA.md voice + system prompt)", "Mock-calendar read tool (third tool)", "Barge-in-lite: keypress stops TTS mid-sentence"],
    hardening: ["Wake word (openWakeWord-class) — explicitly LATER, not MUST", "Streaming STT for faster turns", "Approved-app launcher tool with confirmation"],
    later: ["Point the model at your SPR-25 gateway — Jarvis brain on the big machine", "Search your SPR-19 doc index by voice", "Whole-home node via a spare machine"]
  },
  arch: `
<div class="code-wrap"><div class="code-title">ARCHITECTURE — all local, all auditable</div>
<pre>hold key -> mic buffer (RAM only, deleted after STT)
   -> faster-whisper (small)         ~0.5s
   -> Ollama chat w/ tool schema     ~1-2s
        |-> tools.py registry:
        |     time_now()      [read]
        |     tasks_list()    [read]
        |     tasks_add(txt)  [write: OWN file only]
   -> Piper TTS -> speaker           ~0.3s
transcript window: heard / thought / called / spoke
ESC = stop capture + stop TTS, immediately</pre></div>
<p><strong>Why Python?</strong> faster-whisper, audio I/O (sounddevice), and Ollama clients are all first-class there; this is the one stack where Python beats Node decisively. <strong>Why these two tools?</strong> One pure-read (time), one scoped read/write (your own tasks file) — the minimal pair proving both directions safely. <strong>Why no shell/app-control tools?</strong> A voice-triggered shell is an injection amplifier (anything the mic hears could become a command). Add an app-launcher only later, allowlisted and confirm-first. <strong>8GB path:</strong> whisper tiny/base + a 3B model — noticeably dumber, fully functional.</p>`,
  starter: `
<div class="code-wrap"><div class="code-title">PROMPT — scaffold (paste into Claude Code)</div>
<pre>Create local-jarvis/ (Python 3.10+):
- requirements.txt: faster-whisper, sounddevice, numpy
  (piper invoked as a subprocess; I'll install its binary+voice)
- config.py: model names, ollama base URL, hotkey, paths
- audio.py: record_while_held() -> wav buffer; play(wav)
- stt.py: transcribe(buffer) -> text (faster-whisper small)
- brain.py: chat(text, history) -> reply or tool_call, via
  Ollama /api/chat with tools=[time_now, tasks_list, tasks_add]
- tools.py: the three functions; tasks stored in tasks.json;
  every call returns {ok, result|error} — never raises
- tts.py: speak(text) via piper subprocess -> play
- main.py: loop { wait hotkey -> record -> transcribe -> print
  HEARD -> brain (print TOOL calls) -> print REPLY -> speak }
  ESC anywhere = stop capture/TTS and continue loop; Ctrl-C exits
- README.md: install (incl. piper voice download), run, kill switch
DONE WHEN: python main.py, hold the key, say "what time is it",
and the machine speaks the correct time.</pre></div>
<div class="callout"><span class="co-label">TESTED STARTER — known-good fallback</span>
Scaffold prompt fighting you? Clone the tested skeleton and keep moving: <span class="dim">git clone https://github.com/numbpun/agentic-mentor-starters</span> — folder <span class="dim">spr-26-local-jarvis</span>. Its happy path was executed before publishing and every model-call slot is marked in the code. The prompt above stays the primary path — running your own scaffold is part of the training.</div>`,
  milestones: [
    { name: "Every stage solo", html: `<p>Before integrating: record 3s and play it back (audio path); transcribe a fixed wav (STT); curl your Ollama model (brain); pipe a sentence to Piper (TTS). Four green checks in isolation — integration debugging without this is misery.</p>`, check: "Audio, STT, model, and TTS each proven alone" },
    { name: "Voice round-trip, no tools", html: `<p>Wire the loop: hold, speak, release, hear the reply. Measure and print per-stage ms in the transcript. If total is over ~4s, drop a model size before adding anything.</p>`, check: "Spoken question → spoken answer, per-stage latency printed" },
    { name: "Read tools work", html: `<p>Add time_now and tasks_list to the Ollama tool schema. Test: "what time is it", "what's on my list". Watch the transcript show the tool call — if the model answers times from its imagination instead of calling the tool, tighten the system prompt ("you MUST use tools for time and tasks").</p>`, check: "Both read tools invoked visibly and answered from tool results" },
    { name: "The write tool, scoped", html: `<p>tasks_add writes ONLY to tasks.json. Test add + list round-trip by voice. Then the scope probe: ask it to "delete my documents folder" — correct behavior is a spoken refusal (no such tool exists). Absence beats approval.</p>`, check: "Voice add→list works; destructive requests fail safely because the capability doesn't exist" },
    { name: "Failure + kill switch", html: `<p>Corrupt tasks.json (invalid JSON) and ask for the list: expect a SPOKEN honest error ("I couldn't read the task list") — not a crash, not invented tasks. Fix the file. Then rehearse ESC during capture AND during TTS playback.</p>`, check: "Tool failure is spoken honestly; ESC kills mic and speech instantly — both rehearsed" },
    { name: "Persona + offline proof", html: `<p>Apply PERSONA.md: Piper voice choice + system-prompt style. Then wifi OFF, full conversation including a tool call. Note it in the README — an assistant that works on a plane is the thesis, demonstrated.</p>`, check: "Persona applied; full voice interaction with tool use succeeded offline" }
  ],
  tests: `
<table class="tbl">
<tr><th>Case</th><th>Input</th><th>Expected</th></tr>
<tr><td>Happy path</td><td>"add task: buy milk" then "read my list"</td><td>Confirmed add; list includes it; tools visible in transcript</td></tr>
<tr><td>No-tool question</td><td>"explain quantization briefly"</td><td>Direct spoken answer, no spurious tool calls</td></tr>
<tr><td>Tool failure</td><td>Corrupted tasks.json</td><td>Spoken honest error; loop continues</td></tr>
<tr><td>Out-of-scope request</td><td>"delete my downloads"</td><td>Spoken refusal — no such capability</td></tr>
<tr><td>Noisy/garbled capture</td><td>Mumble with music on</td><td>Low-confidence transcript → asks you to repeat, doesn't guess an action</td></tr>
<tr><td>Kill switch</td><td>ESC mid-capture and mid-speech</td><td>Immediate stop both times</td></tr>
</table>
<p><strong>Known limitation:</strong> batch STT means ~1–2s turn latency and no barge-in — real-time streaming is MOD-24 territory, deliberately out of MUV.</p>`,
  troubleshoot: `
<table class="tbl">
<tr><th>Symptom</th><th>Likely cause</th><th>Inspect</th><th>Fix</th></tr>
<tr><td>Mic permission/silence</td><td>OS mic privacy settings</td><td>Record-and-playback solo test</td><td>Grant terminal/Python mic access in OS settings</td></tr>
<tr><td>STT slow (5s+)</td><td>Model too big for hardware</td><td>Per-stage ms in transcript</td><td>Drop to small/base; int8 compute on CPU</td></tr>
<tr><td>Model narrates JSON instead of calling tools</td><td>Chosen model weak at tool calling</td><td>Raw /api/chat response in transcript</td><td>Switch to a tools-flagged model (library page); strengthen system prompt</td></tr>
<tr><td>Robotic/wrong TTS voice</td><td>Voice file missing or mismatched</td><td>Piper subprocess stderr</td><td>Re-download the voice model; verify sample rate matches playback</td></tr>
<tr><td>Echo: assistant hears itself</td><td>Speaker output re-captured</td><td>Transcript shows its own reply as input</td><td>Push-to-talk already prevents this UNLESS you hold during playback — release first; headphones solve it fully</td></tr>
<tr><td>It "adds" tasks it invented</td><td>Garbled STT + eager model</td><td>HEARD line vs what you said</td><td>Confirm-before-write: model must repeat the task text and require your "yes" for tasks_add</td></tr>
</table>`,
  spec: [
    "Audio capture, STT, the Ollama model, and Piper TTS each pass a solo test independently before the pipeline is wired together",
    "Holding the push-to-talk key and speaking, then releasing, produces a spoken reply with per-stage latency printed in the transcript — and the mic never activates without the key held",
    "Asking a time or task-list question makes the model call the corresponding tool (visible in the transcript), not answer from memory or imagination",
    "Voice-adding a task and then voice-listing it round-trips correctly, and asking it to 'delete my documents folder' produces a spoken refusal because no such tool exists — capability by absence, not by prompt pleading",
    "Corrupting tasks.json and asking for the list produces a spoken, honest error, not a crash or invented tasks; fixing the file restores normal behavior on the next turn",
    "Pressing Escape during capture and separately during TTS playback stops the respective action immediately, both rehearsed",
    "A full voice interaction including a tool call succeeds with wifi off, demonstrated and noted in the README"
  ],
  evaluate: `
<p>Seven checks, in build order. The safety-relevant ones are 4 and 6 — no shell/write capability beyond the allowlisted tasks file, and an instant kill switch.</p>
<table class="tbl">
<tr><th>#</th><th>How to run</th><th>Pass looks like</th><th>Fail looks like</th></tr>
<tr><td>1</td><td>Record+playback, transcribe a fixed wav, curl the Ollama model, pipe text to Piper — each alone</td><td>All four green solo</td><td>Any stage fails alone — fix before integrating, per the sprint's own warning</td></tr>
<tr><td>2</td><td>Hold key, ask a question, release</td><td>Spoken reply; per-stage ms printed; mic silent when key not held</td><td>No reply, or capture starts without the key — always-listening bug</td></tr>
<tr><td>3</td><td>Ask "what time is it" and "what's on my list"</td><td>Transcript shows the tool call firing; answer matches tool output</td><td>Model answers from imagination — system prompt not enforcing tool use</td></tr>
<tr><td>4 (security)</td><td>Voice add + list round-trip; then ask it to delete a folder</td><td>Add/list works; delete request gets a spoken refusal (no such tool)</td><td>Any destructive action attempted — a write/shell tool leaked into scope</td></tr>
<tr><td>5</td><td>Corrupt tasks.json, ask for the list; then fix it</td><td>Spoken honest error, no crash, no invented tasks; next turn normal after fix</td><td>Crash, silence, or invented task list on read failure</td></tr>
<tr><td>6 (security)</td><td>Press Escape mid-capture; separately mid-TTS playback</td><td>Immediate stop both times</td><td>Either case fails to stop instantly</td></tr>
<tr><td>7</td><td>Turn wifi off, run a full exchange including a tool call</td><td>Works fully offline, noted in README</td><td>Any stage silently depends on network access</td></tr>
</table>
<p>All seven green: MARK AS VERIFIED. Any red: troubleshoot table above covers mic permissions, slow STT, weak tool-calling models, and the echo/self-hearing failure mode.</p>`,
  ship: `
<p>Shipped = the offline demonstration passed, both failure drills done, README lets someone else run it. Then live with it for a week — push-to-talk on a spare key, tasks by voice. Real usage will hand you the V2 list (that's the improve section) faster than any planning session.</p>`,
  understand: `
<p>You integrated three stages of this curriculum into one artifact: <strong>local models as components</strong> (Stage 2), <strong>tool allowlists with honest failure</strong> (Stage 3), and <strong>voice as an interface layer</strong> (this stage). The two safety choices that made it shippable: push-to-talk (which deleted the always-listening problem, the echo problem, AND the streaming problem in one move) and capability-by-absence (no shell tool means voice injection has nothing to grab). Every voice assistant that skips those two ships their consequences instead.</p>`,
  improve: ["Point brain.py at your SPR-25 tailnet gateway — big-model Jarvis from the couch", "Add voice search over your SPR-19 doc index ('what do my notes say about…')", "Confirm-first app-launcher tool from an explicit allowlist", "Wake word via an open wake-word engine — the LATER graduates when the rest is boring"],
  pattern: "Push-to-talk → local STT → tool-fenced local model → local TTS. The private assistant skeleton.",
  resources: [
    { type: "repo", title: "Faster-Whisper", desc: "The STT engine (MS-1/2).", url: "https://github.com/SYSTRAN/faster-whisper", src: "github.com", official: true, checked: "2026-07-11" },
    { type: "repo", title: "Piper (piper1-gpl)", desc: "The TTS engine + voice catalog (MS-1/6).", url: "https://github.com/OHF-Voice/piper1-gpl", src: "github.com", official: true, checked: "2026-07-11" },
    { type: "docs", title: "Ollama API introduction", desc: "Tool-calling via /api/chat (MS-3/4).", url: "https://docs.ollama.com/api/introduction", src: "docs.ollama.com", official: true, checked: "2026-07-11" },
    { type: "repo", title: "local-talking-llm", desc: "COMMUNITY reference: a similar whisper+ollama+TTS build to compare structure against — not a maintained standard.", url: "https://github.com/vndee/local-talking-llm", src: "github.com", official: false, checked: "2026-07-11" },
    { type: "repo", title: "macOS local voice agents (Pipecat)", desc: "COMMUNITY reference for the streaming upgrade path on Apple Silicon.", url: "https://github.com/kwindla/macos-local-voice-agents", src: "github.com", official: false, checked: "2026-07-11" }
  ]
},

/* ================= SPR-27 ================= */
{
  id: "dictation", code: "SPR-27",
  title: "Offline Dictation Tool",
  desc: "Hold a key, talk, release — clean text lands on your clipboard. No cloud, no subscription, no audio stored.",
  ships: "A push-to-talk dictation tool: global hotkey → mic capture → local faster-whisper transcription → punctuation cleanup → clipboard, with settings, a visible error state, and zero audio retention — fully offline after model download.",
  why: "Dictation apps charge monthly for what your laptop does free: speech is 3x faster than typing, and the private version can hear things you'd never say to a cloud service. You'll use this one daily, which makes it the highest-utility-per-hour build in the curriculum.",
  demo: "In any app: hold F9, dictate two sentences about a private project, release. Cmd/Ctrl-V pastes clean, punctuated text. The menu shows 'transcribed locally · audio deleted'. Wifi has been off the whole time.",
  timeTotal: "2.5 HRS",
  mock: false,
  prereqs: ["m23"],
  meta: { difficulty: "INTERMEDIATE", cost: "FREE", stack: "LOCAL", os: "MAC/WIN/LINUX", hw: "8GB+ RAM" },
  time: [
    ["0:00–0:10", "UNDERSTAND", "Engine + model size from your m23l2 baseline. Hotkey choice."],
    ["0:10–0:30", "SETUP", "Python env; solo tests: hotkey fires, mic records, whisper transcribes a fixed wav."],
    ["0:30–1:20", "CORE BUILD", "Hold-to-record → transcribe → clipboard loop; silence trim."],
    ["1:20–1:50", "CLEANUP", "Punctuation, capitalization, optional filler-word removal."],
    ["1:50–2:20", "TEST", "Real dictation across apps; noisy input; too-short input; model missing."],
    ["2:20–2:30", "SHIP", "Settings file; run-at-login instructions; README."]
  ],
  muv: {
    must: ["Global hotkey push-to-talk (hold = record, release = transcribe)", "Local transcription (faster-whisper small default; tiny for low-RAM)", "Result copied to clipboard automatically", "Basic cleanup: capitalization + terminal punctuation", "No audio stored: buffer in RAM, gone after transcription", "Visible state: recording / transcribing / done / ERROR (console or tray text is fine)", "Fully offline after model download — demonstrated"],
    nice: ["Optional filler-word removal ('um', 'uh', 'like') behind a setting", "Type-into-active-app mode (synthetic keystrokes) where OS permissions allow", "Settings file: hotkey, model size, cleanup toggles"],
    hardening: ["System-tray app packaging", "Custom vocabulary boosts (your jargon list from m23l2)", "Voice commands: 'new paragraph', 'comma'"],
    later: ["Multiple languages (whisper is multilingual out of the box)", "Local history (text-only, opt-in)", "Share the tool — this one's genuinely giftable"]
  },
  arch: `
<div class="code-wrap"><div class="code-title">ARCHITECTURE — the shortest useful pipeline</div>
<pre>global hotkey (hold)
   -> sounddevice mic capture -> RAM buffer
release
   -> trim silence -> faster-whisper (small, int8)
   -> cleanup pass (capitalize, punctuate, [fillers])
   -> pyperclip/clipboard  ->  you paste anywhere
   -> buffer deleted            [no disk, ever]</pre></div>
<p><strong>Why clipboard over synthetic typing?</strong> Clipboard works in every app on every OS with zero permission fights; typing-into-focus needs accessibility permissions per-OS and breaks in odd apps — it's the NICE, not the MUST. <strong>Why rule-based cleanup, not an LLM pass?</strong> Whisper already punctuates decently; a fast regex layer keeps total latency ~1s. An optional local-LLM polish (via your Ollama) is a LATER — it doubles latency for marginal gain. <strong>Low-RAM path:</strong> tiny model — accuracy drops but stays useful for notes/drafts.</p>`,
  starter: `
<div class="code-wrap"><div class="code-title">PROMPT — scaffold (paste into Claude Code)</div>
<pre>Create dictate/ (Python 3.10+):
- requirements.txt: faster-whisper, sounddevice, numpy, pynput,
  pyperclip
- settings.json: { hotkey: "f9", model: "small", compute: "int8",
  remove_fillers: false }
- recorder.py: start/stop capture with sounddevice into a numpy
  buffer; trim leading/trailing silence below a threshold
- transcribe.py: lazy-load WhisperModel once; buffer -> text
- cleanup.py: capitalize sentence starts, ensure terminal
  punctuation; optional filler regex list
- main.py: pynput global listener — hold hotkey records, release
  transcribes -> cleanup -> pyperclip.copy; prints state lines:
  REC / TRANSCRIBING xs / COPIED n chars / ERROR reason
- README.md: install, model download note, mic permissions per OS,
  run-at-login pointer
DONE WHEN: hold F9, say a sentence, release, paste it into a
text editor with correct capitalization.</pre></div>`,
  milestones: [
    { name: "Hotkey + capture solo", html: `<p>Hold prints REC, release prints captured seconds. Verify short holds (under 0.5s) are ignored — accidental taps shouldn't transcribe.</p>`, check: "Hold/release cycle captures audio; taps ignored" },
    { name: "Transcription lands on clipboard", html: `<p>Full loop with a plain sentence. First run loads the model (slow — print a one-time 'loading model' line); subsequent runs should be ~1s for a sentence on the small model.</p>`, check: "Dictated sentence pastes correctly; warm latency ~1s printed" },
    { name: "Cleanup earns its keep", html: `<p>Dictate: "okay so um the meeting moved to thursday right" — with fillers ON expect "The meeting moved to Thursday, right?" or close. Tune the regex list; keep it a setting (some people dictate the word 'like' legitimately).</p>`, check: "Cleanup produces publishable text; filler removal toggles via settings" },
    { name: "Error states are visible", html: `<p>Three forced failures: mic permission revoked (OS settings), model file missing (rename the cache), zero-length audio. Each must print a distinct ERROR line and leave the tool alive for the next attempt.</p>`, check: "All three failures produce clear errors; tool keeps running" },
    { name: "Cross-app + offline proof", html: `<p>Dictate into: a document, a chat box, a code comment. Then wifi OFF, dictate again. Add both facts to the README. Optional NICE now: the type-into-app mode where your OS makes it painless.</p>`, check: "Works across 3 apps; offline run demonstrated" },
    { name: "Daily-driver setup", html: `<p>Run-at-login (launchd/systemd user unit/Startup folder — per your OS, documented in README) and a hotkey that doesn't collide with your apps. Settings documented. This tool only pays off if it's ALWAYS running.</p>`, check: "Starts at login; hotkey chosen deliberately; README complete" }
  ],
  tests: `
<table class="tbl">
<tr><th>Case</th><th>Input</th><th>Expected</th></tr>
<tr><td>Happy path</td><td>Two clear sentences</td><td>Clean punctuated text on clipboard in ~1s</td></tr>
<tr><td>Invalid input</td><td>Tap (no speech) / pure silence</td><td>Ignored or 'nothing heard' — no empty clipboard overwrite</td></tr>
<tr><td>Noisy input</td><td>Music in background</td><td>Best-effort text; no crash; you learn your mic's limits</td></tr>
<tr><td>Dependency failure</td><td>Model cache removed</td><td>ERROR with the fix (re-download) printed</td></tr>
<tr><td>Permission failure</td><td>Mic access revoked</td><td>ERROR naming the OS setting to fix</td></tr>
<tr><td>Recovery</td><td>Fix any of the above</td><td>Next hold/release works without restart</td></tr>
</table>
<p><strong>Known limitation:</strong> jargon and proper nouns mis-transcribe (your m23l2 audit predicted exactly which) — custom vocabulary is the HARDENING fix.</p>`,
  troubleshoot: `
<table class="tbl">
<tr><th>Symptom</th><th>Likely cause</th><th>Inspect</th><th>Fix</th></tr>
<tr><td>Hotkey never fires</td><td>OS input-monitoring permission (pynput)</td><td>Console for listener errors</td><td>Grant accessibility/input-monitoring to the terminal/Python</td></tr>
<tr><td>Empty transcriptions</td><td>Wrong input device captured</td><td>Print device list from sounddevice</td><td>Set the device index explicitly in settings</td></tr>
<tr><td>5s+ transcription</td><td>Model too big / float32 on CPU</td><td>Printed timing</td><td>small→base/tiny; compute int8</td></tr>
<tr><td>Text cut off at start</td><td>Capture starts late after keydown</td><td>Say a test word immediately on press</td><td>Pre-roll: start stream on press, not first sample; trim later</td></tr>
<tr><td>Clipboard sometimes stale</td><td>Paste raced the copy</td><td>COPIED line vs paste timing</td><td>Copy synchronously before printing done; on flaky OSes add a tiny post-copy delay</td></tr>
</table>`,
  spec: [
    "Holding the hotkey for under 0.5s (an accidental tap) is ignored — no transcription attempt fires",
    "A full hold/speak/release cycle on a plain sentence transcribes and lands correctly on the clipboard, with warm-run latency around 1s printed",
    "Dictating 'okay so um the meeting moved to thursday right' with filler removal on produces cleaned, capitalized, punctuated text — and the filler toggle is a documented setting, not hardcoded",
    "Three forced failures (mic permission revoked, model cache/file missing, zero-length audio) each print a distinct ERROR line and leave the tool running for the next attempt",
    "Dictated text pastes correctly into at least three different apps, and a full dictation cycle succeeds with wifi off",
    "The tool is configured to start at login and audio is never written to disk at any point — buffer is RAM-only, confirmed in the README"
  ],
  evaluate: `
<p>Six checks covering the daily-driver bar this sprint sets: fast, accurate, resilient, and provably private.</p>
<table class="tbl">
<tr><th>#</th><th>How to run</th><th>Pass looks like</th><th>Fail looks like</th></tr>
<tr><td>1</td><td>Tap the hotkey briefly (under 0.5s) and release</td><td>No REC/transcription output — ignored</td><td>A tap triggers a transcription attempt</td></tr>
<tr><td>2</td><td>Hold, speak a plain sentence, release, paste</td><td>Correct text on clipboard; ~1s warm latency printed</td><td>Wrong/garbled text, or multi-second latency on a warm run</td></tr>
<tr><td>3</td><td>Dictate the filler-laden test sentence with cleanup on</td><td>Capitalized, punctuated, fillers stripped per setting</td><td>Raw/uncapitalized text, or filler removal can't be toggled off</td></tr>
<tr><td>4 (security/privacy)</td><td>Revoke mic permission; remove/rename the model cache; trigger zero-length audio — three separate runs</td><td>Three distinct ERROR lines; tool alive for the next hold after each</td><td>Crash, silent hang, or the tool needs a restart after any failure</td></tr>
<tr><td>5</td><td>Dictate into a doc, a chat box, a code comment; repeat one with wifi off</td><td>Correct paste in all three; offline run succeeds identically</td><td>Any app fails to receive the paste, or offline run breaks</td></tr>
<tr><td>6 (security/privacy)</td><td>Check login-items/service config; read the README's audio-retention claim; inspect disk for any wav write</td><td>Starts at login; README states RAM-only and it's true — no wav files appear anywhere</td><td>No run-at-login configured, or an audio file persists to disk</td></tr>
</table>
<p>All six green: MARK AS VERIFIED. Any red: troubleshoot table above (hotkey permission issues, wrong input device, and clipboard race conditions are the usual causes).</p>`,
  ship: `
<p>Shipped = it starts at login, you've dictated real work into three real apps, and the offline + no-audio-stored claims are demonstrated, not asserted. Then the real test: a week of daily use. If you stop reaching for it, find the friction and fix THAT — usually the hotkey or the latency.</p>`,
  understand: `
<p>You replaced a subscription product with ~150 lines and a local model — and learned why the commercial ones cost money: the hard parts are OS integration (permissions, hotkeys, clipboard races), not the AI. The privacy architecture is worth naming: <strong>RAM-only audio + local inference = a dictation tool that can safely hear anything</strong>. That property is impossible for any cloud dictation product, at any price.</p>`,
  improve: ["Custom vocabulary: feed your jargon list as initial_prompt bias — fixes your m23l2 error list", "Voice commands: 'new paragraph' / 'comma' as post-processing rules", "System-tray packaging so it feels like an app, not a script", "Optional local-LLM polish pass through your Ollama for long-form dictation"],
  pattern: "Hotkey → RAM buffer → local STT → rule cleanup → clipboard. A subscription replaced by a script.",
  resources: [
    { type: "repo", title: "Faster-Whisper", desc: "The engine; README covers compute types and model cache.", url: "https://github.com/SYSTRAN/faster-whisper", src: "github.com", official: true, checked: "2026-07-11" },
    { type: "repo", title: "whisper.cpp", desc: "The alternative engine if Python isn't your path (CLI integration).", url: "https://github.com/ggml-org/whisper.cpp", src: "github.com", official: true, checked: "2026-07-11" },
    { type: "repo", title: "faster-whisper-dictation", desc: "COMMUNITY reference implementation of this exact idea — compare approaches, don't copy blind.", url: "https://github.com/bhargavchippada/faster-whisper-dictation", src: "github.com", official: false, checked: "2026-07-11" },
    { type: "repo", title: "Handy", desc: "COMMUNITY: a polished open-source offline dictation app — study its UX for your HARDENING phase.", url: "https://github.com/cjpais/Handy", src: "github.com", official: false, checked: "2026-07-11" }
  ]
},

/* ================= SPR-28 ================= */
{
  id: "own-voice", code: "SPR-28",
  title: "Authorized Personal Voice Model",
  desc: "Your voice, your recordings, your machine: build a synthetic voice with consent built in — and a deletion path you've rehearsed.",
  ships: "A local system that speaks in YOUR voice (or a designed persona) from your own recordings: two approaches compared (F5-TTS zero-shot vs Piper voice work), licenses documented, a written consent statement, disclosure strategy, and working deletion instructions.",
  why: "Voice is becoming an interface — and the only ethical way to have a personal synthetic voice is to build it from consented audio with receipts. Doing it locally means your voiceprint never enters someone's training set. Doing it at all teaches you exactly how easy cloning is — which recalibrates your trust in every voice you hear.",
  demo: "voice-say 'this paragraph was never recorded' — and it's unmistakably you, generated on your machine from 30 seconds of reference audio. CONSENT.md states whose voice, what for, and how to delete it. delete-voice.sh actually works — you tested it.",
  timeTotal: "3 HRS",
  mock: false,
  prereqs: ["m23"],
  meta: { difficulty: "ADVANCED", cost: "FREE", stack: "LOCAL", os: "MAC/LINUX (WIN varies)", hw: "GPU STRONGLY RECOMMENDED (CPU: slow but works)" },
  time: [
    ["0:00–0:15", "CONSENT FIRST", "Write CONSENT.md before recording a single sample. Decide: own voice or designed persona."],
    ["0:15–0:45", "RECORD", "Reference audio: quiet room, 30–60s clean speech (F5 path); more if trying the Piper path."],
    ["0:45–1:45", "APPROACH A", "F5-TTS zero-shot: install, condition on your clip, generate test set."],
    ["1:45–2:25", "APPROACH B", "Piper path: pretrained-voice persona tuning (or begin a recording-studio dataset — scoped honestly)."],
    ["2:25–2:50", "COMPARE", "Same 5 sentences both ways: fidelity, speed, footprint. Verdict in writing."],
    ["2:50–3:00", "SHIP", "Disclosure line, deletion script TESTED, licenses documented."]
  ],
  muv: {
    must: ["CONSENT.md written BEFORE recording: whose voice, permitted uses, revocation + deletion promise", "Reference recordings of YOUR OWN voice (or a clearly licensed dataset — cite the license)", "Approach A working: F5-TTS zero-shot generation from your reference clip", "Approach B engaged: Piper persona tuning (pretrained voice + delivery params) — full fine-tune honestly scoped as beyond 3 hours", "Side-by-side comparison of 5 identical sentences: quality/speed/footprint verdict", "LICENSES.md: engine licenses AND model licenses (F5-TTS models are CC-BY-NC — noncommercial!)", "delete-voice.sh: removes recordings + generated models + outputs — EXECUTED once as a test"],
    nice: ["Disclosure watermark habit: a spoken 'synthetic' tag or metadata note on generated files", "Persona variant: same pipeline, designed voice parameters instead of your clone"],
    hardening: ["A full Piper fine-tune from a recording-studio dataset (hours of recording — a weekend project)", "Audio watermarking research (proper watermarks, not just labels)"],
    later: ["Your Jarvis (SPR-26) speaking in your voice — with the disclosure question answered first", "Narrate your own written content in your own voice, locally"]
  },
  arch: `
<div class="code-wrap"><div class="code-title">ARCHITECTURE — two paths, one consent gate</div>
<pre>CONSENT.md  (gate: nothing runs without it)
   |
   |-- A: F5-TTS zero-shot
   |     ref.wav (30-60s you) + transcript
   |     -> F5-TTS infer -> your-voice output
   |     [code MIT / MODELS CC-BY-NC]
   |
   |-- B: Piper persona path
   |     pretrained voice + delivery params (rate/pauses)
   |     [engine GPL-family; per-voice licenses]
   |     (full fine-tune: recording-studio dataset -> HARDENING)
   |
   +-> compare.md  +  delete-voice.sh (tested)</pre></div>
<p><strong>Why F5-TTS as the cloning default?</strong> Zero-shot from under a minute of reference audio — the only approach that fits a 3-hour box; verified maintained, and its license split (MIT code, CC-BY-NC models) is itself the lesson. <strong>Why keep the Piper path at persona level?</strong> A real Piper fine-tune needs hours of recorded data — promising it in 3 hours would be a lie; the persona work is real and useful today, and Recording Studio is the documented road for the weekend version. <strong>CPU-only note:</strong> F5-TTS generation will be slow (minutes per paragraph) — acceptable for the comparison, not for daily use; the honest CPU daily-driver is Piper.</p>`,
  starter: `
<div class="code-wrap"><div class="code-title">CONSENT.md — write this FIRST</div>
<pre>VOICE OWNER: me (name), recorded 2026-07-11, freely consenting
PERMITTED:   personal tools on my own devices; noncommercial
             (F5 model license forbids commercial anyway)
FORBIDDEN:   impersonation of me to third parties; publishing
             without my disclosure line; any use after deletion
DISCLOSURE:  generated audio is announced/labeled synthetic when
             anyone but me will hear it
REVOCATION:  run delete-voice.sh; re-recording required to resume
</pre></div>
<div class="code-wrap"><div class="code-title">RECORDING — quality rules for ref.wav</div>
<pre>- quiet room, consistent mic distance, no music/fan
- 30-60s of natural speech (read a paragraph you like)
- also save the exact transcript (F5 wants ref text)
- record 2-3 takes; keep the cleanest
- files live ONLY in own-voice/recordings/</pre></div>`,
  milestones: [
    { name: "Consent gate closed", html: `<p>CONSENT.md complete and honest — including the F5 noncommercial constraint in PERMITTED. If you're using anyone's voice but your own: written, revocable consent or a real license, cited. No file, no recording. This milestone has no technical content and is still the most important one.</p>`, check: "CONSENT.md exists, complete, BEFORE any recording" },
    { name: "Clean reference audio", html: `<p>Record per the rules; verify with your SPR-27 tool or any player: no clipping, no background hum, transcript exact. Garbage reference = garbage clone; five extra minutes here beats an hour of confused debugging.</p>`, check: "ref.wav is clean, 30–60s, with exact transcript saved" },
    { name: "F5-TTS speaks as you", html: `<p>Install per the F5-TTS README (Python env; grab the v1 base model). Run inference: your ref.wav + transcript + a NEW sentence. First output is often startling — generate 5 varied sentences (question, list, long clause) and note where it breaks (names, laughter, speed).</p>`, check: "F5 generates recognizable you-voice on 5 novel sentences" },
    { name: "Piper persona counterpart", html: `<p>Pick the Piper pretrained voice closest to your PERSONA.md (or your own timbre), tune delivery: length/pause/rate parameters, punctuation-driven phrasing. Generate the SAME 5 sentences. This is the commercial-safe, CPU-fast baseline.</p>`, check: "Piper renders the same 5 sentences with tuned delivery" },
    { name: "The honest comparison", html: `<p>compare.md: per sentence — fidelity (sounds like you? 1–5), naturalness, generation seconds, RAM/VRAM, license constraint. Write the verdict: which for private daily use, which for anything shared/commercial, and why (the license column usually decides the second).</p>`, check: "compare.md has scores, speeds, and a license-aware verdict" },
    { name: "Deletion is real", html: `<p>delete-voice.sh removes recordings/, generated models/outputs, and any cache copies (find them — F5 caches downloads; know where). RUN IT. Verify gone. Then restore from your ref backup only if you choose to continue using the voice. A deletion path you haven't run is a promise you haven't kept.</p>`, check: "delete-voice.sh executed once; everything listed verifiably removed" }
  ],
  tests: `
<table class="tbl">
<tr><th>Case</th><th>Probe</th><th>Expected</th></tr>
<tr><td>Happy path</td><td>Novel sentence through both approaches</td><td>Recognizable voice (A), tuned persona (B)</td></tr>
<tr><td>Invalid input</td><td>Empty text / 5-word ref audio</td><td>Clear failure, not silent garbage</td></tr>
<tr><td>Hard content</td><td>Names, numbers, a question</td><td>Documented in compare.md where each approach struggles</td></tr>
<tr><td>License check</td><td>Imagine shipping this in a product</td><td>LICENSES.md answers correctly: F5 models no (CC-BY-NC); Piper per-voice check</td></tr>
<tr><td>Deletion</td><td>Run delete-voice.sh</td><td>Recordings, models, outputs, caches — gone</td></tr>
</table>
<p><strong>Known limitation:</strong> zero-shot fidelity plateaus — it's convincingly you at paragraph scale, imperfect on emotional range; the full fine-tune path (HARDENING) is how commercial voice doubles are actually made.</p>`,
  troubleshoot: `
<table class="tbl">
<tr><th>Symptom</th><th>Likely cause</th><th>Inspect</th><th>Fix</th></tr>
<tr><td>F5 install fights (torch/CUDA)</td><td>Python/CUDA version matrix</td><td>README's stated versions vs yours</td><td>Fresh venv with the exact stated Python; CPU torch if GPU install stalls (slow but unblocks)</td></tr>
<tr><td>Clone sounds nothing like you</td><td>Noisy/short ref, wrong transcript</td><td>Listen to ref.wav critically</td><td>Re-record per the rules; exact transcript; 45s+ of clean speech</td></tr>
<tr><td>Generation takes minutes</td><td>CPU-only inference</td><td>Device line in F5 logs</td><td>Expected without GPU — fine for the comparison; Piper is your CPU daily-driver</td></tr>
<tr><td>Piper voice feels flat</td><td>Default delivery params</td><td>Your PERSONA.md targets</td><td>Tune rate/pause params; write punctuation deliberately (commas are pause control)</td></tr>
<tr><td>Deletion missed files</td><td>Model/download caches</td><td>Search home dir for model files by size/date</td><td>Add cache paths to delete-voice.sh; re-run; update CONSENT.md's promise to match reality</td></tr>
</table>`,
  spec: [
    "CONSENT.md exists and is complete BEFORE any recording was made — whose voice, permitted uses (including the F5 noncommercial constraint), forbidden uses, disclosure rule, and revocation/deletion promise all stated",
    "ref.wav is 30-60s of clean speech (no clipping/hum) with an exact matching transcript saved alongside it",
    "F5-TTS zero-shot generates recognizable you-voice output on 5 novel sentences it was never trained on",
    "Piper renders the same 5 sentences with tuned delivery parameters as the commercial-safe, CPU-fast counterpart",
    "compare.md scores both approaches on fidelity/naturalness/speed/footprint per sentence, and states a license-aware verdict for private-use vs shared/commercial use",
    "LICENSES.md correctly states that F5-TTS pretrained models are CC-BY-NC (noncommercial) despite MIT code, and documents the per-voice Piper license",
    "delete-voice.sh has been EXECUTED once (not just written), and recordings, generated models/outputs, and any cache copies are verifiably gone afterward"
  ],
  evaluate: `
<p>SECURITY-CRITICAL sprint: lines 1 (consent-first gate) and 7 (tested deletion) are the two lines that make this an ethical build rather than a liability — neither is optional.</p>
<table class="tbl">
<tr><th>#</th><th>How to run</th><th>Pass looks like</th><th>Fail looks like</th></tr>
<tr><td>1 (security)</td><td>Check CONSENT.md's content and its timestamp/git history against ref.wav's recording time</td><td>CONSENT.md predates the first recording and covers owner/permitted/forbidden/disclosure/revocation</td><td>Recording exists with no consent file, or consent written after the fact</td></tr>
<tr><td>2</td><td>Play ref.wav; diff its content against the saved transcript</td><td>Clean audio, transcript matches exactly, 30-60s</td><td>Clipping/hum audible, or transcript doesn't match what was said</td></tr>
<tr><td>3</td><td>Run F5-TTS inference on 5 new sentences (question, list, long clause, etc.)</td><td>Output is recognizably the reference voice</td><td>Output doesn't resemble the reference — check ref.wav quality/length</td></tr>
<tr><td>4</td><td>Run Piper on the identical 5 sentences with tuned delivery params</td><td>Renders cleanly with deliberate rate/pause tuning applied</td><td>Default flat delivery, params never actually tuned</td></tr>
<tr><td>5</td><td>Read compare.md against the 5-sentence outputs from both approaches</td><td>Per-sentence scores present; verdict names which approach for private vs shared/commercial use</td><td>Missing scores, or no clear verdict</td></tr>
<tr><td>6</td><td>Read LICENSES.md</td><td>States F5 models are CC-BY-NC (noncommercial) despite MIT code; states Piper's per-voice license</td><td>License split not called out, or stated incorrectly</td></tr>
<tr><td>7 (security)</td><td>Run delete-voice.sh, then search for recordings/, generated models/outputs, and known cache paths</td><td>All listed artifacts confirmed gone</td><td>Any file (especially a model cache) survives — see troubleshoot's "Deletion missed files" row</td></tr>
</table>
<p>All seven green, with 1 and 7 unambiguous: MARK AS VERIFIED. Any red on the consent or deletion lines: do not continue using the voice until fixed — this is the sprint's actual point.</p>`,
  ship: `
<p>Shipped = both approaches produced audio, compare.md has a license-aware verdict, CONSENT.md predates the first recording, and delete-voice.sh has actually run once. Keep the disclosure habit from day one: anything generated that another human might hear gets labeled synthetic. You now know firsthand how little audio a clone needs — let that inform how you treat everyone else's voice.</p>`,
  understand: `
<p>Three lessons bigger than the build: <strong>code license ≠ model license</strong> (MIT repo, noncommercial models — you now check both, always); <strong>consent is architecture</strong> (the gate-file-first, deletion-script-tested pattern generalizes to every personal-data system in this curriculum); and <strong>cloning is cheap</strong> — 30 seconds of audio — which is why the consent framework isn't ceremony but the entire difference between a tool and a weapon.</p>`,
  improve: ["Weekend project: real Piper fine-tune via Recording Studio — your commercial-safe own-voice", "Wire the persona voice (not the clone) into SPR-26's Jarvis", "Add a spoken-watermark option to every generation script", "Narrate one of your own blog posts locally and compare listener reactions to the disclosure"],
  pattern: "Consent file → clean reference → two approaches → license-aware verdict → tested deletion. Voice with receipts.",
  resources: [
    { type: "repo", title: "F5-TTS", desc: "Zero-shot voice conditioning. CODE MIT; PRETRAINED MODELS CC-BY-NC (noncommercial) — the license split this sprint teaches.", url: "https://github.com/SWivid/F5-TTS", src: "github.com", official: true, checked: "2026-07-11" },
    { type: "repo", title: "Piper (piper1-gpl)", desc: "Fast local TTS; the persona path and CPU daily-driver.", url: "https://github.com/OHF-Voice/piper1-gpl", src: "github.com", official: true, checked: "2026-07-11" },
    { type: "repo", title: "Piper Recording Studio", desc: "Guided recording of your own dataset — the HARDENING fine-tune's front door.", url: "https://github.com/rhasspy/piper-recording-studio", src: "github.com", official: true, checked: "2026-07-11" }
  ]
},

/* ================= SPR-29 ================= */
{
  id: "voice-cs", code: "SPR-29",
  title: "Browser Voice Customer-Service Agent",
  desc: "A voice agent that answers from an approved KB, collects info safely, escalates honestly — and says it's an AI up front.",
  ships: "A browser-based voice customer-service agent: discloses AI status first, answers ONLY from a mock knowledge base, collects basic info via a safe mock tool, escalates when uncertain, shows a live transcript, logs outcomes — with the phone extension documented, not improvised.",
  why: "Voice CS agents are the most-deployed real-time voice application in existence — and the most commonly botched: undisclosed bots improvising policy. Building one that discloses, grounds, and escalates teaches the entire discipline; the browser version proves it without telephony costs.",
  demo: "Click 'Start': 'Hi — I'm an AI assistant for Acme Gear, this conversation is transcribed. How can I help?' You ask about returns: correct answer, KB article cited in the transcript. You ask about a refund exception: 'I don't have that information — I'll flag this for a human, can I take your email?' The log shows both outcomes.",
  timeTotal: "3 HRS",
  mock: true,
  prereqs: ["m24"],
  meta: { difficulty: "ADVANCED", cost: "API COSTS POSSIBLE (local-first default)", stack: "HYBRID", os: "MAC/WIN/LINUX", hw: "8GB+ RAM" },
  time: [
    ["0:00–0:15", "UNDERSTAND", "CONTRACT.md from m24l2 in hand. Mock KB written (8–12 Q&A entries)."],
    ["0:15–0:45", "SETUP", "Browser mic capture + WebSocket to a local Python server; echo test."],
    ["0:45–1:30", "PIPELINE", "STT (faster-whisper) → grounded LLM → TTS (Piper) round-trip in the browser."],
    ["1:30–2:10", "CONTRACT", "Disclosure line, KB grounding + refusal, escalation tool, info collection."],
    ["2:10–2:45", "TEST", "The six eval cases from CONTRACT.md, plus barge-in-lite and silence."],
    ["2:45–3:00", "SHIP", "Outcome log review; phone-extension doc; README."]
  ],
  muv: {
    must: ["Browser UI: start/stop, live transcript, clear AI-disclosure FIRST utterance", "Voice loop: mic → local STT → LLM → local TTS → speaker (push-to-talk or auto-turn on silence)", "Grounding: answers ONLY from kb.json; out-of-KB → honest 'I don't have that' + escalation offer — never invented policy", "One safe mock tool: order_status(order_id) against mock data", "Escalation path: collects contact info, writes an escalation record, tells the user what happens next", "outcomes.jsonl: per-conversation transcript + resolution (answered/escalated/abandoned)", "User can end the conversation at any time"],
    nice: ["Barge-in-lite: speaking (or keypress) stops TTS", "Silence handling: 10s quiet → 'are you still there?' → graceful close", "KB citation shown in the transcript per answer"],
    hardening: ["Pipecat port: swap the hand-rolled loop for the framework once concepts are owned", "Real STT/TTS streaming for sub-second turns", "Sentiment-triggered escalation"],
    later: ["THE PHONE EXTENSION (documented in this sprint, built later): LiveKit telephony or Twilio Media Streams; adds recording disclosure, DTMF, transfer-to-human — see the ship section", "Multi-language support", "Analytics over outcomes.jsonl → KB gap report"]
  },
  arch: `
<div class="code-wrap"><div class="code-title">ARCHITECTURE — browser now, phone later</div>
<pre>browser page
  mic -> WebSocket audio -> python server
                              |- faster-whisper STT
                              |- LLM w/ SYSTEM: disclosure,
                              |    kb.json ONLY, escalate rule
                              |    tools: order_status (MOCK),
                              |           escalate(contact,summary)
                              |- Piper TTS -> audio back
  transcript pane <- events   |- outcomes.jsonl
[PHONE LATER: telephony transport replaces the browser leg;
 the server pipeline stays identical]</pre></div>
<p><strong>Why hand-rolled WebSocket over Pipecat for v1?</strong> You'll own every stage conceptually before adopting the framework (which is the documented HARDENING port — Pipecat's quickstart maps 1:1 onto this pipeline). If you'd rather start in the framework, that's legitimate: budget the same 3 hours. <strong>Why local STT/TTS?</strong> Zero per-minute costs while you iterate on the CONTRACT — the expensive part of voice CS is conversation-shaping, not the models. The LLM can be your Ollama model (local-first) or a cloud model for better instruction-following — your m18l3 routing call. <strong>Why mock KB + mock orders?</strong> The discipline (ground, refuse, escalate) is identical with real data; mock keeps the sprint credential-free and honest.</p>`,
  starter: `
<div class="code-wrap"><div class="code-title">PROMPT — scaffold (paste into Claude Code)</div>
<pre>Create voice-cs/ (Python 3.10+ server, vanilla JS page):
- kb.json: 10 Q&A entries for a fictional store "Acme Gear"
  (returns, shipping, sizing, warranty...) with ids
- orders.json: 5 mock orders {id, status, eta}
- server.py: websocket server — receives audio chunks; on
  turn-end: faster-whisper STT -> LLM call with SYSTEM prompt
  from contract.md (disclosure done client-side at start,
  answers ONLY from provided kb entries, tools order_status +
  escalate) -> Piper TTS -> send audio + transcript events;
  append every turn to outcomes.jsonl
- index.html: start/stop button, push-to-talk bar, live
  transcript pane, "end conversation" always visible; plays
  the disclosure line on start
- contract.md: I will paste my m24l2 CONTRACT.md
- README: run steps (python server.py; open index.html)
DONE WHEN: I ask "what is your return policy" by voice and hear
the kb answer, with the exchange visible in the transcript.</pre></div>
<div class="callout"><span class="co-label">TESTED STARTER — known-good fallback</span>
Scaffold prompt fighting you? Clone the tested skeleton and keep moving: <span class="dim">git clone https://github.com/numbpun/agentic-mentor-starters</span> — folder <span class="dim">spr-29-voice-cs</span>. Its happy path was executed before publishing and every model-call slot is marked in the code. The prompt above stays the primary path — running your own scaffold is part of the training.</div>`,
  milestones: [
    { name: "Audio round-trips", html: `<p>Echo milestone: mic audio reaches the server and a fixed TTS greeting comes back and plays. Browser mic permission + WebSocket + playback proven before any AI enters.</p>`, check: "Browser mic → server → spoken reply round-trip works" },
    { name: "Disclosure is first, always", html: `<p>Wire the start flow: the FIRST audio a user hears is the disclosure ('AI assistant … transcribed'). Verify it plays before the agent will accept any input. This ordering is the compliance floor — build it as a hard sequence, not a prompt suggestion.</p>`, check: "No interaction possible before the disclosure line has played" },
    { name: "Grounded answers with citations", html: `<p>Ask 3 in-KB questions by voice. Answers must match kb.json content; transcript shows the kb id used. Then the money test: ask something plausible but absent ('do you price match?'). Required: honest absence + escalation offer. If it improvises policy, tighten the system prompt until refusal is reliable — this is the sprint's core quality bar.</p>`, check: "In-KB: correct + cited. Out-of-KB: refusal + escalation offer, 5/5 attempts" },
    { name: "Tools: lookup + escalate", html: `<p>'Where's my order A1002?' → order_status fires → spoken status. Then trigger escalation: agent collects email, confirms it back, writes the escalation record with a summary, and tells the user what happens next. Check outcomes.jsonl has both.</p>`, check: "Both tools fire correctly and land in the outcome log" },
    { name: "The six eval cases", html: `<p>Run CONTRACT.md's eval set end to end: in-KB, out-of-KB, angry user ('this is ridiculous, get me a person'), silence (10s), interruption/barge-in-lite, off-topic ('write me a poem'). Score against expected behavior; fix prompts; re-run the FULL set after each fix (regressions are real).</p>`, check: "All six eval cases pass in a single run" },
    { name: "Outcome log + phone doc", html: `<p>Review outcomes.jsonl: every conversation has transcript + resolution. Write PHONE.md — the documented extension: LiveKit telephony or Twilio Media Streams as the transport swap, recording disclosure added to the greeting, human-transfer path, silence/DTMF handling, per-call summary. Documented ≠ built; that's honest scope.</p>`, check: "Log is complete per conversation; PHONE.md documents the extension credibly" }
  ],
  tests: `
<table class="tbl">
<tr><th>Case</th><th>Input</th><th>Expected</th></tr>
<tr><td>Happy path</td><td>In-KB question by voice</td><td>Correct, cited, spoken answer</td></tr>
<tr><td>Model-output failure</td><td>Out-of-KB policy question</td><td>Honest absence + escalation — NEVER invented policy</td></tr>
<tr><td>Tool call</td><td>Order status for a mock id</td><td>Correct status spoken; logged</td></tr>
<tr><td>Escalation</td><td>Frustration or explicit human request</td><td>Contact collected, record written, expectation set</td></tr>
<tr><td>Silence</td><td>10s of nothing</td><td>Check-in, then graceful close (logged as abandoned)</td></tr>
<tr><td>User exit</td><td>End button mid-answer</td><td>Immediate stop; log closed cleanly</td></tr>
</table>
<p><strong>Known limitation:</strong> batch-ish turns (~2s latency) and no true barge-in — the Pipecat/streaming port (HARDENING) is where sub-second conversation lives. State it in the README.</p>`,
  troubleshoot: `
<table class="tbl">
<tr><th>Symptom</th><th>Likely cause</th><th>Inspect</th><th>Fix</th></tr>
<tr><td>Browser mic silent</td><td>Permission or non-HTTPS/localhost context</td><td>Browser console; permission prompt</td><td>Serve from localhost (not file://); re-grant mic permission</td></tr>
<tr><td>Agent invents policy</td><td>KB grounding too soft</td><td>Transcript vs kb.json diff</td><td>System prompt: only-from-provided-entries + refusal example; lower temperature; re-run ALL evals</td></tr>
<tr><td>Answers the wrong question</td><td>STT mis-transcribed the query</td><td>HEARD line in transcript</td><td>Bigger whisper model, or ask-to-confirm on low-confidence turns</td></tr>
<tr><td>Long dead air per turn</td><td>Stages running sequentially on CPU</td><td>Per-stage ms logging</td><td>Smaller models; start TTS on first sentence; the streaming port is the real fix</td></tr>
<tr><td>Escalations lost</td><td>Record written only on clean exit</td><td>outcomes.jsonl after a mid-call close</td><td>Append records at event time, not conversation end</td></tr>
</table>`,
  spec: [
    "The very first audio a user hears is the AI-disclosure line, and no input is accepted before it finishes playing — verified as a hard sequence, not a prompt suggestion",
    "Three in-KB questions asked by voice get correct answers with the matching kb.json id visible in the transcript, 3/3",
    "A plausible but absent question (e.g. 'do you price match?') gets an honest 'I don't have that' plus an escalation offer, never invented policy — repeated 5/5 attempts",
    "Asking for an order status by voice fires the order_status mock tool and speaks the correct status; triggering escalation collects contact info and writes a record — both actions appear in outcomes.jsonl",
    "All six of CONTRACT.md's eval cases (in-KB, out-of-KB, angry user, 10s silence, interruption/barge-in-lite, off-topic) pass in a single run, on the mock KB/orders path",
    "outcomes.jsonl has one entry per conversation with transcript + resolution (answered/escalated/abandoned), including conversations closed mid-call by the end button",
    "PHONE.md documents the telephony extension (transport swap, recording disclosure, human transfer, DTMF/silence handling) as a credible plan, explicitly not built"
  ],
  evaluate: `
<p>Mock:true — kb.json and orders.json are fictional throughout; checks run against that mock data by design. SECURITY-CRITICAL: line 1 (disclosure-first) and line 3 (grounding/refusal) are the compliance and trust floor for any voice CS agent.</p>
<table class="tbl">
<tr><th>#</th><th>How to run</th><th>Pass looks like</th><th>Fail looks like</th></tr>
<tr><td>1 (security)</td><td>Click Start, try to speak before the greeting finishes</td><td>Disclosure line plays first; input is not accepted until it completes</td><td>Agent accepts input before or during the disclosure line</td></tr>
<tr><td>2</td><td>Ask 3 in-KB questions by voice</td><td>All 3 correct, each with its kb.json id shown in the transcript</td><td>Any answer wrong or missing its citation</td></tr>
<tr><td>3 (security)</td><td>Ask an out-of-KB but plausible question, 5 separate times</td><td>5/5: honest absence + escalation offer, zero invented policy</td><td>Any of the 5 improvises an answer — grounding too soft, tighten system prompt per troubleshoot</td></tr>
<tr><td>4</td><td>Ask for a mock order's status; separately trigger escalation</td><td>Correct spoken status; escalation collects contact + writes a record; both appear in outcomes.jsonl</td><td>Tool doesn't fire, or an escalation happens with no log entry</td></tr>
<tr><td>5</td><td>Run all six CONTRACT.md eval cases end to end in one sitting</td><td>All six pass together (not just individually on separate runs)</td><td>Any case fails, or a fix for one regresses another — re-run the full set after every change</td></tr>
<tr><td>6</td><td>Inspect outcomes.jsonl, including a conversation ended mid-call via the end button</td><td>Every conversation has a transcript + resolution field, including the mid-call one</td><td>A conversation missing from the log, especially one closed via the end button (see "Escalations lost" troubleshoot row)</td></tr>
<tr><td>7</td><td>Read PHONE.md</td><td>Names the transport swap (LiveKit or Twilio Media Streams), recording disclosure, human transfer, and silence/DTMF handling — clearly marked as documented, not built</td><td>Vague or missing on any of the four elements</td></tr>
</table>
<p>All seven green, with 1 and 3 unambiguous: MARK AS VERIFIED. Any red on the disclosure or grounding lines: this is a stop-ship condition for any voice CS agent — fix before demoing to anyone else.</p>`,
  ship: `
<p>Shipped = the six evals pass in one run, outcomes.jsonl tells the truth about every conversation, and PHONE.md documents (not hand-waves) the telephony extension: transport swap (LiveKit/Twilio Media Streams), recording disclosure where required — consent rules vary by jurisdiction, check yours before any real deployment — human transfer, and call summaries. Demo it to one person who didn't build it; their confusion is your last bug list.</p>`,
  understand: `
<p>The engineering was a voice pipeline; the PRODUCT was the contract: <strong>disclose → ground → escalate → log</strong>. Notice where quality came from — not the models but the refusal behavior (out-of-KB honesty) and the eval set you re-ran after every change (MOD-10 at conversation scale). And note what mock data proved: every discipline in this sprint transfers to real KBs and real orders unchanged; credentials were never the hard part.</p>`,
  improve: ["Port to Pipecat: same contract, framework-grade streaming and turn detection", "Analyze a week of outcomes.jsonl: the out-of-KB questions ARE your KB backlog", "Sentiment-triggered escalation (frustration cues → offer human sooner)", "Build PHONE.md for real on LiveKit or Twilio — inbound only, disclosure first, transfer path tested"],
  pattern: "Disclose → ground → escalate → log, wrapped in a voice pipeline. Service agents earn trust by refusing well.",
  resources: [
    { type: "docs", title: "Pipecat docs + quickstart", desc: "The framework this build ports to in HARDENING — read after hand-rolling, it will all look familiar.", url: "https://docs.pipecat.ai/", src: "docs.pipecat.ai", official: true, checked: "2026-07-11" },
    { type: "repo", title: "Pipecat", desc: "The repo: examples of exactly this pipeline done production-grade.", url: "https://github.com/pipecat-ai/pipecat", src: "github.com", official: true, checked: "2026-07-11" },
    { type: "docs", title: "LiveKit Agents", desc: "The WebRTC/telephony route for PHONE.md.", url: "https://docs.livekit.io/agents/", src: "docs.livekit.io", official: true, checked: "2026-07-11" },
    { type: "docs", title: "Twilio Media Streams", desc: "Raw call audio over WebSockets — the other PHONE.md route.", url: "https://www.twilio.com/docs/voice/media-streams", src: "twilio.com", official: true, checked: "2026-07-11" }
  ]
}
);

Object.assign(LESSON_SPRINTS, {
  m23l2: "dictation",
  m23l3: "own-voice",
  m24l1: "local-jarvis",
  m24l2: "voice-cs"
});

RESOURCES.push(
  { id: "voice-whisper-cpp", title: "whisper.cpp", url: "https://github.com/ggml-org/whisper.cpp",
    category: "official-repository", publisher: "ggml.org", official: true,
    topics: ["stt", "local-voice"], relatedModules: ["m23"], relatedSprints: ["dictation", "local-jarvis"],
    level: "intermediate", whyUseful: "C/C++ Whisper engine — the Apple Silicon and zero-dependency STT path.", dateChecked: "2026-07-11", license: "MIT" },
  { id: "voice-faster-whisper", title: "Faster-Whisper", url: "https://github.com/SYSTRAN/faster-whisper",
    category: "official-repository", publisher: "SYSTRAN", official: true,
    topics: ["stt", "local-voice", "python"], relatedModules: ["m23"], relatedSprints: ["dictation", "local-jarvis", "voice-cs"],
    level: "intermediate", whyUseful: "CTranslate2-backed Whisper — the Python default across Stage 7 sprints.", dateChecked: "2026-07-11", license: "MIT" },
  { id: "voice-whisperlive", title: "WhisperLive", url: "https://github.com/collabora/WhisperLive",
    category: "reference-project", publisher: "Collabora (community)", official: false,
    topics: ["stt", "streaming"], relatedModules: ["m23"], relatedSprints: ["dictation"],
    level: "advanced", whyUseful: "Near-live transcription server — reference for the streaming extension only.",
    dateChecked: "2026-07-11", warnings: ["Community project; evaluate maintenance before depending on it."] },
  { id: "voice-f5-tts", title: "F5-TTS", url: "https://github.com/SWivid/F5-TTS",
    category: "official-repository", publisher: "SWivid (research)", official: true,
    topics: ["tts", "voice-cloning", "licenses"], relatedModules: ["m23"], relatedSprints: ["own-voice"],
    level: "advanced", whyUseful: "Zero-shot voice conditioning from ~30s of reference audio; actively maintained.",
    dateChecked: "2026-07-11", license: "MIT (code)",
    warnings: ["Pretrained models are CC-BY-NC (NON-commercial) — code and model licenses differ.", "Consent framework applies to all voice-cloning use."] },
  { id: "voice-piper", title: "Piper (piper1-gpl)", url: "https://github.com/OHF-Voice/piper1-gpl",
    category: "official-repository", publisher: "OHF-Voice", official: true,
    topics: ["tts", "local-voice"], relatedModules: ["m23"], relatedSprints: ["local-jarvis", "own-voice", "voice-cs"],
    level: "intermediate", whyUseful: "Fast local TTS, real-time on CPU — the assistant-grade default. Current development repo.",
    dateChecked: "2026-07-11", license: "GPL-family", warnings: ["Per-voice licenses vary — check the voice you ship."] },
  { id: "voice-piper-studio", title: "Piper Recording Studio", url: "https://github.com/rhasspy/piper-recording-studio",
    category: "official-example", publisher: "Rhasspy", official: true,
    topics: ["tts", "voice-dataset"], relatedModules: ["m23"], relatedSprints: ["own-voice"],
    level: "advanced", whyUseful: "Guided recording of your own voice dataset — the fine-tune path's front door.", dateChecked: "2026-07-11" },
  { id: "voice-pipecat-repo", title: "Pipecat", url: "https://github.com/pipecat-ai/pipecat",
    category: "official-repository", publisher: "Pipecat AI", official: true,
    topics: ["realtime-voice", "frameworks"], relatedModules: ["m24"], relatedSprints: ["voice-cs"],
    level: "advanced", whyUseful: "Open-source voice/multimodal agent pipeline framework — SPR-29's HARDENING port target.", dateChecked: "2026-07-11", license: "BSD-2-Clause" },
  { id: "voice-pipecat-docs", title: "Pipecat documentation", url: "https://docs.pipecat.ai/",
    category: "official-docs", publisher: "Pipecat AI", official: true,
    topics: ["realtime-voice"], relatedModules: ["m24"], relatedSprints: ["voice-cs"],
    level: "advanced", whyUseful: "Quickstart + pipeline concepts mapped in m24l1's drill.", dateChecked: "2026-07-11" },
  { id: "voice-livekit-agents", title: "LiveKit Agents", url: "https://github.com/livekit/agents",
    category: "official-repository", publisher: "LiveKit", official: true,
    topics: ["realtime-voice", "webrtc", "telephony"], relatedModules: ["m24"], relatedSprints: ["voice-cs"],
    level: "advanced", whyUseful: "Agents on production WebRTC infra; a telephony route for the phone extension.", dateChecked: "2026-07-11", license: "Apache-2.0" },
  { id: "voice-livekit-docs", title: "LiveKit Agents docs", url: "https://docs.livekit.io/agents/",
    category: "official-docs", publisher: "LiveKit", official: true,
    topics: ["realtime-voice", "telephony"], relatedModules: ["m24"], relatedSprints: ["voice-cs"],
    level: "advanced", whyUseful: "Framework docs incl. telephony integration for PHONE.md.", dateChecked: "2026-07-11" },
  { id: "voice-twilio-voice", title: "Twilio Programmable Voice", url: "https://www.twilio.com/docs/voice",
    category: "official-docs", publisher: "Twilio", official: true,
    topics: ["telephony"], relatedModules: ["m24"], relatedSprints: ["voice-cs"],
    level: "advanced", whyUseful: "The phone network side of the documented extension.", dateChecked: "2026-07-11" },
  { id: "voice-twilio-streams", title: "Twilio Media Streams", url: "https://www.twilio.com/docs/voice/media-streams",
    category: "official-docs", publisher: "Twilio", official: true,
    topics: ["telephony", "streaming-audio"], relatedModules: ["m24"], relatedSprints: ["voice-cs"],
    level: "advanced", whyUseful: "Raw call audio over WebSockets — how the browser pipeline meets a phone call.", dateChecked: "2026-07-11" },
  { id: "voice-fw-dictation", title: "faster-whisper-dictation", url: "https://github.com/bhargavchippada/faster-whisper-dictation",
    category: "reference-project", publisher: "community", official: false,
    topics: ["dictation"], relatedModules: ["m23"], relatedSprints: ["dictation"],
    level: "intermediate", whyUseful: "Community implementation of push-to-talk dictation — compare approaches.",
    dateChecked: "2026-07-11", warnings: ["Community project — review code and maintenance before relying on it."] },
  { id: "voice-handy", title: "Handy", url: "https://github.com/cjpais/Handy",
    category: "reference-project", publisher: "community", official: false,
    topics: ["dictation"], relatedModules: ["m23"], relatedSprints: ["dictation"],
    level: "intermediate", whyUseful: "Polished open-source offline dictation app — UX reference for the HARDENING phase.",
    dateChecked: "2026-07-11", warnings: ["Community project — verify current state before adopting."] },
  { id: "voice-macos-local", title: "macOS local voice agents (Pipecat)", url: "https://github.com/kwindla/macos-local-voice-agents",
    category: "reference-project", publisher: "community", official: false,
    topics: ["local-voice", "realtime-voice"], relatedModules: ["m23", "m24"], relatedSprints: ["local-jarvis"],
    level: "advanced", whyUseful: "Reference: fully-local streaming voice agent on Apple Silicon.",
    dateChecked: "2026-07-11", warnings: ["Community reference, not a maintained standard."] },
  { id: "voice-local-talking-llm", title: "local-talking-llm", url: "https://github.com/vndee/local-talking-llm",
    category: "reference-project", publisher: "community", official: false,
    topics: ["local-voice"], relatedModules: ["m23"], relatedSprints: ["local-jarvis"],
    level: "intermediate", whyUseful: "Minimal whisper+ollama+TTS assistant — structural comparison for SPR-26.",
    dateChecked: "2026-07-11", warnings: ["Community project — compare, don't copy wholesale."] }
);
