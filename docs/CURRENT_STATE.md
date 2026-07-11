# CURRENT STATE — as of 2026-07-11 (tag: pre-curriculum-reconstruction)

Verified by running the app and sweeping all 65 routes (14 module + 33 lesson + 14 sprint +
4 lab pages): all render, zero console errors, `node --check` passes on all four JS files.

## Fully implemented (working software)

- Hash router, nav rail, progress meter, reset flow (`app.js`)
- Lesson pages with proof-checkbox persistence (`am_proof_v1`) and cleared-state (`am_done_v1`)
- **Shipping Sprint framework**: `renderSprint()` renders the 12-section template from data;
  milestone checkpoints + SHIPPED state persist in `am_sprint_v1`; shipped sprints count in the
  readiness meter; MOCK badge; prereq links; next-sprint nav
- Cross-linking: lesson → sprint strips (`LESSON_SPRINTS`, 18 mappings), module → sprint "Apply it"
  chips (computed from sprint `prereqs`), LAB-A → SPR-04 pointer
- Home page with data-derived counts, sprint grid, ops-tools strip
- 4 labs: orchestration simulator (animated), token calculator, ship timer (survives reload),
  venture pipeline board (`am_pipeline_v1`)
- Copy buttons on all code blocks; mobile layout (<920px)
- Asset cache-busting via `?v=3` query strings in `index.html`

## Partially implemented

- Nothing in the *software* is half-wired. The known soft spots are listed in `KNOWN_ISSUES.md`
  (e.g. nav length at 32 entries, readiness % semantics for pre-existing users).

## Only content (teaching material, not executable features)

- All module lessons and all sprint instructions are **curriculum content**: the starter
  repositories, harnesses, vaults, classifiers, etc. described in sprints are built *by the
  learner* following in-page prompts. The site ships no starter code archives — the "starter
  asset" mechanism is agent-scaffold prompts embedded in each sprint (a deliberate decision, see
  `DECISIONS.md` D7).

## Mocked (and labeled as such)

- Sprints flagged `mock: true` (SPR-05, 06*, 07, 08, 09, 10, 11) instruct the learner to build
  against bundled/generated mock data — the sprint page shows a
  `MOCK DATA — NO CREDENTIALS NEEDED` badge. Real integrations (Gmail/Calendar OAuth, live
  runtimes, hosted fine-tunes) are documented LATER steps inside each sprint.
  (*SPR-06 is `mock: false` — it uses the learner's real notes; SPR-05 ships sample notes.)
- The site itself calls no external APIs and has no server.

## Planned (agreed, not started)

- Everything in `NEXT_PHASE.md`: canonical single learning path, flagship-project deepening,
  verified external resource registry, Hermes/OpenClaw depth, local models/voice/Jarvis, VPS,
  browser/telephony service agents, and more hands-on troubleshooting content.

## Broken or uncertain

- **No known broken routes or console errors** at tag time.
- Uncertain: external resource URLs in lesson `resources` arrays were chosen for credibility but
  have **not been programmatically verified** (no link checker has run) — see
  `RESOURCE_REGISTRY_STATUS.md`.
- Uncertain: sprint time budgets are design estimates; none has been user-tested end to end.
- Hermes Agent / OpenClaw are referenced conceptually with **no URLs or version-specific
  instructions** (deliberate — avoids inventing links; see `DECISIONS.md` D9). Their concrete
  coverage is a NEXT_PHASE item.

## localStorage keys (user data — do not rename casually)

`am_done_v1` (lesson ids), `am_proof_v1` (lesson proof ids), `am_sprint_v1` (sprint checkpoint +
`:shipped` ids), `am_timer_v1` (ship-timer start), `am_pipeline_v1` (venture cards). Reset button
clears all five. State lives in in-memory Sets loaded at boot — writing localStorage directly does
not update a live page.
