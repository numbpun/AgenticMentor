# Current Learning Model

## The lesson loop (data shape in `data.js`)

Every lesson is: `{ id, title, sub, brief, build: {title, time, html}, proof: [], resources: [] }`
rendered by `renderLesson()` in `app.js` as four phases:

1. **◈ BRIEF — understand it** (cyan): short theory, tables, callouts. Typically 300–500 words. Theory is only what's needed to act.
2. **▸ BUILD — do it now** (amber `.mission-card`): a concrete task on the user's *own* machine/projects, with an estimated time (10–30 min; capstone 3 hrs) and complete copy-paste prompts/commands.
3. **✓ PROOF — it happened** (green): 3–4 self-attested checkboxes phrased as observable facts ("My product is LIVE at a public URL").
4. **⌕ RESOURCES — go deeper** (dim): 2–4 external links (official docs, free courses, articles), each with type badge + one-line pitch.

Completion is manual ("MARK LESSON CLEARED") and feeds the rail's Operator Readiness meter.

## How topics are introduced

- Module page states a single **MISSION OBJECTIVE** ("Leave this module with 3+ installed, working custom agents").
- Lessons build on prior modules explicitly ("give each a proper 4-part briefing (MOD-01)").
- The curriculum compounds toward two capstones: MOD-07 (ship in 3 hours) and MOD-08 (first dollar).

## Amount of theory

Deliberately minimal — one mental model per lesson (e.g. "context is RAM, files are disk"), one
table, one or two callouts. Theory always terminates in a BUILD within the same page. This is
already a ship-first model; new content must match it.

## What works well

- Every lesson produces a kept artifact (CLAUDE.md, agent files, skills, STATUS.md, a deployed URL).
- Time estimates set expectations.
- Proof checkboxes force honesty without any grading infrastructure.
- Cross-module compounding ("your MOD-02 reviewer is your MOD-06 verifier").

## What feels slow or confusing

- **The jump from lesson to project is unguided.** MOD-07 gives a phase table and a timer, but there is no page that walks a user through an actual 2–3 hour build with architecture, starter assets, checkpoints, and tests. Users must improvise everything the lesson model doesn't provide.
- **Labs are disconnected from the loop.** They're linked from prose but have no progress state (except timer/pipeline data) and no completion concept.
- **LAB-A (Orchestration Simulator)** teaches its one idea in 30 seconds and is watch-only; it does not produce anything.

## Why current interactive Labs underdeliver

They were built as *illustrations* (simulator) or *utilities* (calculator, timer, board), not as
learning-by-building experiences. None contain: an outcome, starter assets, checkpoints, tests, or
a ship step. The fix is not more simulation — it's a guided project format (**Shipping Sprints**)
that reuses the lesson design language (phase labels, mission cards, proof-style checkboxes) and
keeps the existing labs as the operator tools they actually are.
