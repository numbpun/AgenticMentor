# SPEC B — PRACTICE DRILL + KNOWLEDGE CHECK for legacy lessons (m1–m14)

Goal: every legacy lesson carries exactly one PRACTICE DRILL and one KNOWLEDGE CHECK
callout, matching the Phase 2 convention, with all existing content preserved
byte-for-byte. Drafting is delegated (rigid template below); the orchestrator reviews
every block, splices into `data.js`, and commits per range.

## Lessons in scope (28)

- Range B1 (m1–m4): m1l1 m1l2 m2l1 m2l2 m2l3 m3l1 m3l2 m3l3 m4l1 m4l2
- Range B2 (m5–m8): m5l1 m5l2 m6l1 m6l2 m7l1 m7l2 m8l1 m8l2 m8l3 m8l4
- Range B3 (m10–m14): m10l2 m11l1 m11l2 m12l1 m12l2 m13l2 m14l1 m14l2

SKIP (already done): m7l0, m9l1–l3, m10l1, m13l1.

## Output format (one draft file per agent, NOTHING else edited)

Write to `docs/phase3-drafts/b-<range>.md` (e.g. `b-m1-m4.md`), exactly this shape:

    ### <lessonId>
    <div class="callout"><span class="co-label">PRACTICE DRILL</span>
    [drill text]</div>
    <div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
    Q1: [question]? <span class="dim">[answer]</span>
    Q2: [question]? <span class="dim">[answer]</span>
    Q3: [question]? <span class="dim">[answer]</span></div>

## Template rules (mechanical — deviations are rejected)

1. Read the lesson's actual brief + build in `data.js` FIRST. The drill and questions
   must reference that lesson's specific concepts, tables, or examples — generic
   filler is rejected on sight.
2. PRACTICE DRILL: one concrete exercise of type inspect / compare / break-and-fix /
   reconfigure. 2–4 sentences. Doable in 5–15 minutes with only the tools the lesson
   already uses. It must NOT duplicate the lesson's BUILD exercise — it complements it
   (the BUILD constructs; the drill probes or stresses).
3. KNOWLEDGE CHECK: 2–3 applied questions (scenario → judgment), never definition
   recall. Each answer inline in a span with class "dim", 25 words max, decisive.
4. Voice: mission-control operator — direct, second person, no fluff, no exclamation
   marks, dry humor at most once per block. Bold key terms with strong tags sparingly.
5. HTML only, using ONLY: div.callout, span.co-label, span.dim, strong, em. No pre, no
   tables, no lists, no new classes, no inline styles.
6. ABSOLUTE: no backtick characters and no dollar-brace sequences anywhere in the
   output — the text is spliced into JS template literals. Write code names in plain
   text or inside span.dim.
7. Do not edit data.js or any site file. Write only your one draft file.

## Worked examples (the bar)

From m9l1 (loop engineering):

    ### m9l1
    <div class="callout"><span class="co-label">PRACTICE DRILL</span>
    Break a loop on purpose: give a session a deliberately vague goal ("improve the
    code") with no done-condition, and watch which row of the failure table it lands
    in. Then re-run the same task with an executable condition ("npm test passes").
    Same model, different loop — that difference is this module.</div>
    <div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
    Q1: "The model says it's done" vs "the tests pass" — which is a completion
    condition, and why? <span class="dim">The tests: the verdict lives in code outside
    the model. Self-assessment is hope, not a condition.</span>
    Q2: An agent keeps repairing the wrong thing. Which loop junction is broken?
    <span class="dim">OBSERVE — it's repairing against assumptions or summaries
    instead of captured raw failure output.</span></div>

From m17l1 (local models): drill = "take three tasks you did with a cloud model this
week; mark private / high-volume / hard-reasoning; call local, cloud, or hybrid" —
note how it forces a decision against the lesson's own routing table.

## Review gate (orchestrator)

Every block checked for: specificity to the lesson, drill-vs-BUILD distinctness,
voice, banned characters, HTML whitelist, answer length. Any failure → the whole
range is regenerated (reject-and-redo, no patching). Accepted blocks are spliced at
the END of each lesson's brief (after its last element), `node --check data.js` run,
routes spot-checked in the browser, then committed per range.
