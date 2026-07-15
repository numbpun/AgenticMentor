# PHASE 2 AUTHORING CONTRACT — read fully before writing any content

You are authoring curriculum content for Agentic Mentor, a zero-dependency vanilla-JS static
site. Content is data: plain JS arrays of objects whose fields are HTML strings inside JS
template literals. Read `docs/ARCHITECTURE.md` and skim ONE existing module in `data.js`
(e.g. m9) and ONE sprint in `sprints.js` (e.g. SPR-01, lines 1–95) to absorb the voice
before writing.

## Hard rules (violations break the site)

1. **Never use a backtick or `${` inside content** — every content field is a JS template
   literal. Use `<span class="dim">code</span>` or `.code-wrap` blocks instead of markdown
   backticks.
2. Inside `<pre>` blocks, escape `<` as `&lt;` whenever it precedes a letter or `/`; escape
   `&` as `&amp;` when it starts an entity-like sequence. `->` and `|` are fine.
3. Your file must pass `node --check`. Run it before finishing.
4. Do not edit any file you don't own. Do not touch `app.js`, `index.html`, `styles.css`,
   `data.js` (unless data.js IS your file), or another agent's `mod-*.js`.
5. Reuse existing CSS classes only: `.callout` (+ variants `intel`, `danger`), `.co-label`,
   `.tbl`, `.code-wrap` + `.code-title` + `pre`, `.dim`, `h3`, `p`, `ul/li`, `table`. No new
   CSS, no inline style beyond what existing content uses (rare font-size tweaks).

## File pattern (for new mod-*.js files)

```
/* Agentic Mentor — <scope> (Phase 2). Pushes into MODULES/SPRINTS/RESOURCES. */
MODULES.push(
  { ...module1... },
  { ...module2... }
);
SPRINTS.push(
  { ...sprint1... }
);
Object.assign(LESSON_SPRINTS, { m15l3: "ai-landing" });
RESOURCES.push(
  { ...registry entries for every URL you used... }
);
```

Load order guarantees `MODULES`, `SPRINTS`, `LESSON_SPRINTS`, `RESOURCES` all exist.

## Module schema

```js
{
  id: "m15",              // EXACTLY the id assigned to you
  code: "MOD-15",         // matches id number; codes are stable labels, not sequence
  num: "15",
  title: "…",
  blurb: "…",             // one card sentence
  objective: "…",         // "MISSION OBJECTIVE:" line
  prereqs: ["m7"],        // module ids; rendered as chips (NEW field)
  timeEst: "~1 HR",       // total lesson (not sprint) time (NEW field)
  optional: true,         // ONLY if told your module is an optional branch
  lessons: [ …2–4 lessons… ]
}
```

## Lesson schema (BRIEF → BUILD → PROOF → RESOURCES)

```js
{
  id: "m15l1",            // moduleId + "l" + 1-based index
  title: "…", sub: "…",
  brief: `…HTML…`,        // the teaching
  build: { title: "…", time: "EST. 15 MIN", html: `…HTML…` },
  proof: ["first-person past-tense checkbox", …2–4 items…],
  resources: [ { type: "docs|repo|article|video|course|demo", title, desc, url,
                 src: "domain.com" }, …2–4 items… ]
}
```

Every lesson brief MUST contain, in the existing visual language:
- **Why this matters** (opening paragraphs — real problem, who uses it, when NOT to use it).
- **Mental model** (simplest correct explanation; a `.callout` with `CORE EQUATION` /
  `OPERATOR INSIGHT` style label works well).
- **Architecture** where applicable (components/data flow as a `.code-wrap` ASCII diagram or
  `.tbl`; identify trust boundaries and local-vs-remote pieces).
- **One PRACTICE DRILL** beyond the BUILD: a short `.callout` labeled `PRACTICE DRILL` with
  a concrete inspect/compare/break-and-fix/config exercise (this is the mission's "at least
  two hands-on exercises per module" requirement — BUILD + drill).
- **KNOWLEDGE CHECK**: a `.callout` labeled `KNOWLEDGE CHECK` with 2–3 short applied
  questions (not trivia), answers stated inline in `<span class="dim">` after each.
- **Security/privacy warnings** where the topic has any (use `.callout danger`).
- **Troubleshooting**: common error → likely cause → fix, as a small `.tbl` in the lesson
  most likely to hit it (at least one per module).
- **Hardware pathways** (local-AI topics only): CPU-only / Apple Silicon / NVIDIA GPU /
  low-RAM / cloud-fallback as a `.tbl`. Never claim all models run on all hardware.

## Sprint schema (full 12-section template + Phase 2 fields)

Copy the shape of SPR-01 in `sprints.js` exactly, plus these NEW fields:

```js
{
  id: "ai-landing", code: "SPR-15",
  title, desc, ships, why, demo,
  timeTotal: "2.5 HRS", mock: true|false,
  prereqs: ["m15"],                     // module ids
  meta: {                                // NEW — rendered as chips
    difficulty: "BEGINNER|INTERMEDIATE|ADVANCED",
    cost: "FREE|<$5|API COSTS|VPS ~$5/MO",
    stack: "LOCAL|CLOUD|HYBRID",
    os: "MAC/WIN/LINUX",                 // or specific
    hw: "ANY|8GB+ RAM|16GB+ RAM|GPU OPTIONAL"
  },
  time: [["0:00–0:10","PHASE","what"], … 5–8 rows summing to timeTotal],
  muv: { must: […], nice: […], hardening: […], later: […] },
  arch: `…HTML with ASCII diagram + why-this-stack rationale + one alternative and its
         tradeoff…`,
  starter: `…agent-scaffold prompt in a .code-wrap + repo tree in a pre…`,
  milestones: [ { name, html: `…commands + expected output + explanation…`,
                  check: "observable checkpoint" }, … 5–8 … ],
  tests: `…tbl: happy path, invalid input, dependency failure, model-output failure,
          recovery; expected outputs; known limitation…`,
  troubleshoot: `…NEW — .tbl with 3–6 rows: symptom / likely cause / how to inspect /
                 fix, plus when to take the alternative path…`,
  ship: `…final shipping step: deploy/install/package + how to verify live…`,
  understand: `…what they built and why those architecture calls…`,
  improve: […4 post-ship extensions…],
  pattern: "one-line pattern banked",
  resources: [ { type, title, desc, url, src, official: true|false,
                 checked: "2026-07-11" }, …3–6 per sprint… ]   // NEW
}
```

Milestone bodies must be concrete: exact commands in `.code-wrap`, expected output stated,
common failure named. Repository structure appears in `starter`. Default stack chosen and
justified in `arch` (one default, alternatives mentioned with tradeoffs — never a menu of
ten).

## Resource rules (mission-critical)

- **WebFetch every URL before including it.** Confirm it exists, is current, and says what
  you claim. Do not include anything you could not fetch. No invented URLs (decision D9).
- Prefer official docs and official repos. Label everything `official: true|false`.
  Community projects must be described as community reference implementations, with a
  maintenance caveat in `desc` if activity is unclear.
- Never present a community repo as production-ready. Note licenses when the topic is
  models/voices (they gate commercial use).
- For every URL used anywhere in your content, ALSO push a registry entry:

```js
RESOURCES.push({
  id: "ollama-docs",              // kebab, unique, prefix with your topic
  title, url, category: "official-docs|official-repository|official-example|tutorial|reference-project",
  publisher: "Ollama", official: true,
  topics: ["local-models"], relatedModules: ["m17"], relatedSprints: ["local-utility"],
  level: "beginner|intermediate|advanced",
  whyUseful: "…", dateChecked: "2026-07-11",
  license: "MIT",                  // when known/relevant
  warnings: ["…"]                  // optional: maintenance/version/compat concerns
});
```

## Security constraints (non-negotiable, from the mission)

- Mock-first: anything needing credentials/money gets a mock path and `mock: true` when the
  whole sprint runs on mock data; real paths are labeled and optional.
- No unrestricted shell access for beginner agents; tools are allowlisted and narrow.
- Nothing auto-sends/auto-publishes/auto-writes to email, calendar, or external services —
  human approval gates in code, or the capability simply doesn't exist in MUST scope.
- Treat email, web, and retrieved content as untrusted (prompt injection); persistent-agent
  content must cover memory poisoning, credential exposure, revocation, logs, kill switches.
- Never expose a local-model API or agent gateway unauthenticated to the public internet —
  private networking (Tailscale) is the taught path.
- Voice: learner's own voice, licensed voices, or fictional personas ONLY. No impersonation
  of real people, consent + deletion instructions required, disclosure required for
  customer-facing voice agents; note recording-consent laws for telephony.
- 2–3 hour MUV discipline: MUST is genuinely shippable in one session on the stated
  hardware; everything slower goes to HARDENING/LATER.

## Voice & style

Mission-control operator voice: direct, second person, no fluff, occasional dry humor.
Sentence-case headings via `<h3>`. Bold key terms. Callouts carry labels like CORE EQUATION,
OPERATOR INSIGHT, FAILURE MODE, SCOPE LAW, PRACTICE DRILL, KNOWLEDGE CHECK. Numbers and
claims must be honest — write "verify current pricing/version" rather than asserting
drift-prone facts. When you must state a fast-moving fact (model names, install commands),
verify it via WebFetch first and date it in the resource entry.

## Definition of done for your file

1. `node --check <your file>` passes.
2. Every module has: prereqs, timeEst, 2–4 lessons, each lesson complete per schema
   (drill + knowledge check + troubleshooting + security where applicable).
3. Every sprint has all 12 legacy sections + meta + troubleshoot + resources.
4. Every URL fetched and verified TODAY; registry entries pushed for all of them.
5. LESSON_SPRINTS entries added mapping your lessons to your sprints where natural.
6. Your final report lists: modules/lessons/sprints written, URLs verified (count),
   URLs rejected and why, any facts you could not verify, and honest completion state.
