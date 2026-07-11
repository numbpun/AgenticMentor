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
