# PROJECT OVERVIEW — AGENTIC MENTOR

> Handoff document, written 2026-07-11. Future sessions: read this first, then
> `CURRENT_STATE.md` and `NEXT_PHASE.md`. Do not rely on any prior conversation history.

## Product goal

AGENTIC MENTOR ("Mission Control for Agent Operators") teaches people to **command AI agents** —
create them, orchestrate them in parallel, keep them honest and cheap — and convert that skill into
**shipped, usable tools and real revenue**. The central promise:

> **Idea → Understanding → Architecture → Implementation → Testing → Deployment → Usable Result,
> in roughly 2–3 focused hours.**

Every learning unit must terminate in something the user builds and keeps. Theory exists only in
service of shipping.

## Target learner

A student/builder (the site's own author is the archetype): comfortable with a terminal and basic
JS, impatient with theory, wants working tools and first dollars fast. Not an ML researcher, not an
enterprise team. The voice is confident operator/military-mission framing ("missions", "CLEARED",
"T-minus"), zero fluff.

## The 2–3-hour shipping promise

Enforced structurally, not aspirationally:

- Every **Shipping Sprint** publishes a time budget table totaling 2–3 hours, a Minimum Usable
  Version (MUST/NICE/HARDENING/LATER), milestone checkpoints, tests, and a concrete ship step.
- Every **lesson** BUILD block carries a time estimate (10–30 min).
- Longer subjects are split into independently useful builds.
- Scope law shown on every sprint: build MUST to green before touching NICE.

## Main product sections

| Section | What it is | Count | Source file |
|---|---|---|---|
| Training Modules | Lessons: BRIEF → BUILD → PROOF → RESOURCES | 14 modules, 33 lessons | `data.js` (`MODULES`) |
| Shipping Sprints | Guided 2–3 hr projects with checkpoints, tests, ship step | 14 | `sprints.js` (`SPRINTS`) |
| Ops Tools (labs) | Interactive utilities: simulator, token calculator, ship timer, venture pipeline | 4 | `labs.js` (`LabRenderers`), descriptors in `data.js` (`LABS`) |

Progress ("Operator Readiness") = cleared lessons + shipped sprints, over 47 items, shown in the
left rail.

## Technology stack

**None, deliberately.** Vanilla HTML/CSS/JS, no build step, no framework, no dependencies, no
backend. Six files: `index.html`, `styles.css`, `app.js` (router/renderers), `data.js` (curriculum),
`sprints.js` (sprints), `labs.js` (labs). State in `localStorage`. Fonts from Google Fonts
(Chakra Petch + IBM Plex Mono). The site is its own thesis: static files shipped fast.

## How to run

```bash
cd /Users/uddhavjain/Desktop/Drexel/AgenticMentor
python3 -m http.server 8123
# open http://localhost:8123
```

(Also configured in `.claude/launch.json` as server name `agentic-mentor` for the Claude preview
tooling. Any static server works.)

## How to test

There is no test framework (static site). The verification procedure used and expected:

1. `node --check data.js sprints.js labs.js app.js` — syntax.
2. Load the site, open DevTools: **zero console errors** is the bar.
3. Route sweep: every `#/mod/:id`, `#/lesson/:mod/:id`, `#/sprint/:id`, `#/lab/:id` renders its
   title (a scripted sweep pattern is documented in `ARCHITECTURE.md`).
4. Mobile check at 375px: rail collapses behind ☰, no horizontal scroll.
5. **After editing any JS/CSS: bump the `?v=N` query strings in `index.html`** or browsers serve
   stale cached files (python http.server sends no Cache-Control).

## Companion documents

- `CURRENT_STATE.md` — what's real vs content vs mocked vs planned
- `CURRENT_CURRICULUM.md` / `CURRENT_PROJECTS.md` — full inventories
- `ARCHITECTURE.md` / `DESIGN_SYSTEM.md` — how it's built / how it looks
- `DECISIONS.md` — why it's built this way
- `KNOWN_ISSUES.md` — honest defect/risk list
- `NEXT_PHASE.md` — the agreed next major revision (curriculum reconstruction)
- Phase-1 planning docs (audit, extension plan, security model, etc.) also live in `docs/`.
