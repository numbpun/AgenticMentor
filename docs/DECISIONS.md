# DECISIONS — product & technical record (2026-07-11 session)

Numbered for citation. Reversing any of these in a future phase should be a conscious act with a
written reason, not drift.

## D1 — Preserve the existing visual style and identity
The mission-control aesthetic, voice, navigation, and BRIEF→BUILD→PROOF lesson loop were audited
and judged strong (see `existing-product-audit.md`). Extension reuses the design system; no second
design system, no rebrand, no framework migration. New content must be indistinguishable in style
from old.

## D2 — Projects are Shipping Sprints, not more interactive Labs
The audit showed 3 of 4 labs are utilities and 1 is a decorative simulation; none teaches by
building. Instead of more simulations, the project mechanism is a **guided 2–3 hour build with a
fixed 12-section template** (`shipping-sprint-template.md`): ship target, why, demo, time budget,
MUV, architecture-with-rationale, starter, milestones+checkpoints, tests (normal/edge/failure +
limitation), ship step, understand, improve. Labs were kept but renamed "Ops Tools" and LAB-A now
points at SPR-04.

## D3 — The 2–3 hour promise is the core product constraint
Speed-to-first-working-result is what differentiates the product and matches the target learner.
Consequences: MUV discipline (MUST before NICE), mock-first integrations, agent-scaffolded
starters, hardening explicitly out of scope and labeled. Anything that can't produce a usable
result in one focused session gets split or cut (`project-prioritization.md` scored all 14; 4
candidate projects were rejected).

## D4 — Old and new modules now need reconstruction into ONE canonical path
The extension **appended** MOD-09–14 after the original MOD-01–08. Result: the ship/earn capstones
(07/08) sit mid-list, before the engineering-depth modules that logically precede ambitious
shipping; stages exist implicitly, not in the UI. This was accepted consciously to avoid touching
original content during the extension. **The next phase's first job is reconstructing a single
canonical learning path** (see `NEXT_PHASE.md`) rather than keeping "original + appendix."

## D5 — Zero-dependency vanilla architecture stays
No blocker exists that a framework would fix; the site is its own thesis (static, shipped fast);
and the user's global rule requires asking before adding dependencies. All new features (sprint
renderer, checkpoints, MUV grids) were built in vanilla JS + CSS tokens.

## D6 — Content is data; HTML-in-JS template strings
New content types follow the existing pattern (`MODULES`) rather than introducing markdown
pipelines or a CMS: `SPRINTS` array in a new `sprints.js`, renderer in `app.js`. Cost: authoring
hazards (no backticks/`${` in content, escape `<>&` in `pre`). Accepted for zero-build simplicity.

## D7 — Starter assets are agent-scaffold prompts, not shipped archives
Sprints embed complete scaffold prompts the learner runs with their own agent (2-minute starter
generation) instead of the site hosting starter repos. Rationale: teaches the tool being taught,
keeps the repo dependency-free, and starters never rot. Trade-off recorded honestly: setup
instructions are unexecuted by us (see `CURRENT_PROJECTS.md`); NEXT_PHASE includes testing/deepening
flagships and adding verified repos.

## D8 — Security posture is structural and mock-first
All integration content: read-only scopes first, mock data with visible MOCK badges, approval
gates in code not prompts, **absence beats approval** for irreversible actions (SPR-09 has no send
function at all), prompt-injection treated as a required test (hostile email milestone), secrets
redacted in traces. Full model: `security-model.md`. Nothing auto-sends, auto-applies,
auto-publishes, or auto-submits.

## D9 — No invented URLs; Hermes/OpenClaw covered provider-neutrally
Resource links use well-known, credible URLs only; Hermes Agent and OpenClaw are discussed as
runtime archetypes behind an adapter interface (SPR-08, MOD-12) with **no links or
version-specific steps**, because none could be verified this session. Deep, verified coverage is
a NEXT_PHASE item — do not add unverified links to reach it.

## D10 — Progress semantics: sprints joined the readiness meter
Readiness = (cleared lessons + shipped sprints) / 47. Existing users' percentages drop because the
denominator grew; no stored data was touched or migrated (keys unchanged: `am_*_v1`). Accepted as
honest. A sprint counts only via its explicit "MARK AS SHIPPED" action, not checkpoint completion.

## D11 — Cache-busting via `?v=N` query strings in index.html
Discovered during verification: `python http.server` sends no Cache-Control and browsers
heuristically cached stale JS for hours. Fix: version query params on all CSS/JS tags (currently
`?v=3`). **Rule: bump N whenever JS/CSS changes.** A content hash or build step was rejected to
stay zero-build.

## D12 — Cross-links are computed, not hand-edited into old content
Lesson→sprint strips come from the `LESSON_SPRINTS` map; module→sprint "Apply it" chips are
computed from sprint `prereqs`. Original lesson HTML was left byte-identical. This keeps coupling
in one place and made the extension low-risk; reconstruction (D4) may revisit.


## D13 — One canonical path via STAGES; codes stay stable (Phase 2, 2026-07-11)
Reconstruction (D4) executed: a `STAGES` structure in data.js defines the single learning
path (10 stages); ALL ordering (nav, home, prev/next, sprint index) derives from it, never
from array order. Module/lesson/sprint ids AND display codes were kept stable so
localStorage and in-prose references ("MOD-09") survive; sequence is conveyed by stage
grouping, not renumbering. m3/m14 became optional branches; m7 became the Stage-0 entry
with a new orientation lesson (m7l0).

## D14 — Phase 2 content ships in per-domain files pushing into shared globals
New curriculum lives in mod-design/local/persistent/infra/voice.js, each pushing into
MODULES/SPRINTS/LESSON_SPRINTS/RESOURCES. Chosen for parallel authoring and reviewability;
safe because of D13 (order is data-driven). data.js keeps m1–m14 + STAGES + LABS.

## D15 — Central verified resource registry
resources.js holds RESOURCES (registry schema per docs/phase2-authoring-contract.md):
official flags, dateChecked, license + maintenance warnings, module/sprint links. Rendered
at #/resources with stage/level/official/search filters. Every URL in the product was
verified 2026-07-11 (HTTP + relevance; topic-critical items content-verified); one broken
legacy link found and fixed. Community resources carry explicit warnings. D9 (no invented
URLs) stands permanently.

## D16 — Sprint schema gained meta / troubleshoot / resources
All 29 sprints carry difficulty/cost/stack/OS/hardware chips, a symptom-cause-inspect-fix
troubleshoot table, and verified per-sprint resources. Renderer tolerates absence
(backwards compatible).

## D17 — Fast-moving install commands defer to live READMEs
For Hermes/OpenClaw/Ollama, only doc-verified commands are frozen into content (profiles,
cron, npm/onboard, API endpoints); install one-liners point at the projects' READMEs to
avoid rot. Trade-off accepted consciously: slightly less copy-paste, far less staleness.

## D18 — Voice content is consent-gated by design
Voice cloning teaches own-voice/licensed/fictional ONLY; consent file precedes recording;
deletion scripts must be executed, not just written; CS voice agents disclose AI status in
the first utterance and never do outbound calling. Model-vs-code license split (F5-TTS:
MIT code, CC-BY-NC models) is taught explicitly.

## D19 — Branch merge: Phase 2 base + software fixes from the parallel session (2026-07-13)
Two uncommitted reconstructions existed off tag `pre-curriculum-reconstruction`: the Phase 2
curriculum rebuild (worktree blissful-bohr-1ae9c2, D13–D18) and a smaller software-fix session
(worktree ecstatic-mclean-4f5166). Merged on ecstatic-mclean with **Phase 2 as the base** (all
content, STAGES, registry, mod-*.js kept verbatim), plus the fix session's unique changes ported
on top:
- **404 page** — `renderNotFound()` for bad module/lesson/sprint/lab ids (id HTML-escaped);
  replaces the silent fall-back-to-home.
- **Keyboard-accessible checkboxes** — proof items and sprint checkpoints get `role="checkbox"`,
  `tabindex="0"`, `aria-checked`, Enter/Space toggling, and a focus ring.
- **Collapsible nav stage groups** — the 24-module LEARNING PATH collapses to per-stage groups
  (only the active stage opens by default; state is in-memory). Replaces the flat
  `nav-stage-label` list.
- **z-index tokens** — `--z-fx-noise` / `--z-fx-scanlines` / `--z-modal: 10000` in `:root`.
- **labs.js pricing prose** — the dead `docs/en/pricing` path mentioned in LAB-B text now points
  at `docs/en/about-claude/pricing` (Phase 2 had fixed the data.js links but not this prose).
Cache-busting bumped to `?v=6`. The blissful-bohr worktree is now superseded by this branch.

## D20 — Tested starter repos for the five flagship sprints (partial reversal of D7, 2026-07-14)
D7 chose scaffold prompts over hosted starters. Phase 3 consciously revisits it (user-approved)
for SPR-02/05/19/26/29 only: a public monorepo `github.com/numbpun/agentic-mentor-starters`
holds tested skeletons whose happy paths were EXECUTED before publishing (spr-02 loop ran
5/1→6/0 green; spr-05 extracted 13 nodes/8 edges with provenance; spr-19 proved its actionable
no-Ollama errors — the Ollama path is design-verified, no local Ollama available at build time;
spr-26 text-mode pipeline ran all five behaviors; spr-29 responder passed 7/7 headless cases).
The scaffold prompt remains the PRIMARY path in every sprint (it teaches the tool); the repo is
the known-good fallback, linked as a TESTED STARTER callout in each sprint's SETUP. D7's
rationale (starters rot) is mitigated, not refuted: zero dependencies, deterministic stubs, and
model-call slots marked — the parts that rot fastest are exactly the parts left to the learner.

## D21 — The Golden Path: one canonical beginner arc + progressive builds (Phase 3, 2026-07-14)
`GOLDEN_PATH` in data.js names six sprints (SPR-01 → 15 → 17 → 02 → 19 → 20) as the spine:
first ship → AI design → local models → loop engineering → RAG → persistent agent. Surfaced as
a home strip, sprint-page/index chips, and next-step navigation. Emphasis, not removal — all
other sprints stay; ordering elsewhere remains STAGES-driven. Golden sprints 2–6 carry an
optional `compound` field ("BUILD ON YOUR LAST ARTIFACT") so artifacts chain (Anthropic
Academy pattern); compounding is optional by design — every sprint still stands alone.
`#/portfolio` assembles shipped artifacts from localStorage into a showcase.

## D22 — Two-tier certificate, honestly self-attested (Phase 3, 2026-07-14)
`#/certificate`: FUNDAMENTALS = all golden-path sprints shipped; FULL BUILDER = + any
ADVANCED-difficulty sprint (computed from meta, never hardcoded). In-page SVG badge +
download; learner name in `am_cert_name_v1` (the one new localStorage key; reset clears it).
The badge and page state on their face: self-attested, no server, no identity check, no
cryptographic proof — the portfolio is the credential. Rejected: any UI implying verification
we cannot provide.

## D23 — Verified vs shipped: per-sprint spec + evaluate step (Phase 3, 2026-07-14)
Every sprint gains `spec` (numbered pass/fail criteria) and `evaluate` ("EVALUATE WHAT YOU
SHIPPED" — checks that walk the spec) per the LangChain Academy pattern. A second control,
MARK AS VERIFIED, writes `sprintId:verified` into `am_sprint_v1` — distinct from the
self-attested `:shipped`. Readiness math unchanged (verified is a quality layer, not a second
meter). Renderer tolerates absent fields (D16 rule). Content lands per-sprint via reviewed
drafts (spec G).

## D24 — New modules m25 (Stage 1) and m26 (Stage 4, optional) in mod-methods.js (2026-07-14)
m25 Spec-Driven Development teaches the platform's own build method (spec → build →
evaluate) and sits in Stage 1 so golden-path learners meet it before their second sprint;
its payoff is D23's evaluate step. m26 Frameworks (LangChain/LangGraph/LlamaIndex) is an
optional Stage-4 branch that maps framework vocabulary 1:1 onto m9's hand-rolled loop and
SPR-19's hand-rolled RAG — extending the from-scratch ethos, not replacing it. All
framework URLs live-verified 2026-07-14 (both vendors moved doc domains mid-2026 —
recorded in registry warnings). Stage 3 placement for m25 was rejected: too late for the
golden path's second sprint.
