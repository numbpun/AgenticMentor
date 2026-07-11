# Existing Product Audit — AGENTIC MENTOR

Audited 2026-07-11 by running the app (`python3 -m http.server 8123`) and reading every source file.

## What the product is

A single-page static learning app ("Mission Control for Agent Operators") that teaches people to
command AI agents and convert that skill into shipped products and revenue. No build step, no
framework, no backend: four files.

| File | Role |
|---|---|
| `index.html` | Shell: left rail + `#viewport`, loads fonts + scripts |
| `app.js` | Hash router, nav, progress (localStorage), lesson/module/lab renderers, copy-button enhancer |
| `data.js` | `MODULES` (8 modules, 20 lessons) + `LABS` (4 lab descriptors). All lesson content is HTML-in-JS |
| `labs.js` | `LabRenderers` — one imperative render function per lab |
| `styles.css` | Complete design system (see `design-language.md`) |

## Routes (hash-based)

- `#/` — home: hero, module grid, lab strip
- `#/mod/:modId` — module page: objective + lesson list
- `#/lesson/:modId/:lessonId` — lesson page: BRIEF → BUILD → PROOF → RESOURCES + prev/next nav
- `#/lab/:labId` — lab page rendered by `LabRenderers[labId]`
- Unknown routes fall back to home.

## State

- `am_done_v1` — Set of cleared lesson ids → "Operator Readiness" % in rail
- `am_proof_v1` — Set of checked proof-checkbox ids (`lessonId:index`)
- `am_timer_v1` — Ship Timer start timestamp
- `am_pipeline_v1` — Venture Pipeline cards
- Reset button clears all four keys.

## Existing topics (see `current-topic-map.md` for detail)

MOD-01 Agent Fundamentals · MOD-02 Create Your Own Agents · MOD-03 Parallel Orchestration ·
MOD-04 Memory & Context · MOD-05 Token Economy · MOD-06 Anti-Hallucination Protocol ·
MOD-07 Ship in 3 Hours · MOD-08 Monetization Playbooks (flagged `priority`).

## Existing labs — honest assessment

| Lab | Verdict |
|---|---|
| LAB-A Orchestration Simulator | **Decorative.** Animated bars illustrate seq-vs-parallel once; nothing to build, no reusable result. The weakest lab — exactly the "decorative simulation" anti-pattern. |
| LAB-B Token Calculator | **Genuinely useful utility.** Real ratios, real dollars, "if you changed one thing" comparisons. Keep. |
| LAB-C Ship Timer | **Useful in context.** Only meaningful during the MOD-07 capstone; survives reloads. Keep. |
| LAB-D Venture Pipeline | **Useful tracker.** A kanban tied to MOD-08. Keep. |

Key insight: three of four labs are *operator tools*, not learning experiences. The missing
mechanism is a **guided project format** — the site tells you to ship (MOD-07) but has no
structured, checkpointed project pages. That's the gap Shipping Sprints fill.

## What works well (preserve)

1. **BRIEF → BUILD → PROOF loop.** Every lesson ends in a real action on the user's own machine/projects, verified by self-attested proof checkboxes. This *is* a rapid-shipping learning model already.
2. **Voice.** Confident, operator/military-mission framing, zero fluff, honest about costs and failure modes. Content quality is high (real Anthropic docs, real prices, real commands).
3. **Everything is copy-pasteable.** Code blocks have COPY buttons; prompts are complete, not sketches.
4. **Zero-infrastructure identity.** The site itself demonstrates its own thesis (static files, localStorage, shipped fast).
5. **Progress mechanics.** Rail readiness meter, per-module counters, per-lesson proof lists — light but motivating.

## What feels weak

1. **No guided project structure.** MOD-07's capstone says "go ship" but the user must self-assemble scope, architecture, steps, and tests. Nothing enforces the time budget except the timer.
2. **LAB-A is a toy.** Watch-only animation.
3. **No cross-linking between lessons and labs/projects** beyond prose mentions ("open the Ship Timer lab").
4. **Topic ceiling.** Curriculum stops at generic agent operation + monetization. Nothing on loop engineering, evaluation, knowledge graphs, small models, integrations (email/calendar/API), personal agent runtimes, video pipelines, open source.
5. **Hero counts are hardcoded** ("8 MISSIONS · 4 LABS") — will drift as content grows.

## Empty/loading/error states

Static site; no loading states needed. Unknown routes → home (silent). localStorage failures are
caught. No empty states exist because all content is compiled in — acceptable.

## Verified at runtime

Home, module, lesson, and lab routes render; zero console errors/warnings; mobile (<920px) collapses
the rail behind a ☰ toggle; proof checkboxes, complete button, pipeline board, and timer persist
across reloads.
