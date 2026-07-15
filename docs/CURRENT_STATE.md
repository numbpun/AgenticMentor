# CURRENT STATE — as of 2026-07-13 (merged: Phase 2 + software fixes, D19)

Verified by running the app and sweeping all 121 routes (home + sprints index + resources
+ 24 module + 61 lesson + 29 sprint + 4 lab pages): all render, zero console errors,
`node --check` passes on all ten JS files.

## Architecture (Phase 2)

- Script order: `data.js → resources.js → sprints.js → mod-design.js → mod-local.js →
  mod-persistent.js → mod-infra.js → mod-voice.js → labs.js → app.js`. The `mod-*.js` files
  push into shared globals `MODULES` / `SPRINTS` / `LESSON_SPRINTS` / `RESOURCES`.
- **Render order everywhere comes from `STAGES` in `data.js` (10 stages, 24 modules m1–m24,
  29 sprints), never from array order.** Module codes are stable labels, not sequence.
- Routes: `#/` · `#/mod/:id` · `#/lesson/:mod/:id` · `#/sprint/:id` · `#/lab/:id` ·
  `#/sprints` (index by stage) · `#/resources` (filterable 111-entry registry).
- Bad ids under known route types render a 404 "SIGNAL LOST" page (D19).

## Fully implemented (working software)

- Hash router, collapsible stage-grouped nav rail (only the active stage opens on load;
  toggle per group), progress meter, reset flow
- Lesson pages (BRIEF → BUILD → PROOF → RESOURCES) with keyboard-accessible proof checkboxes
- Shipping Sprint renderer: 12-section template + Phase 2 additions (meta chips,
  troubleshoot table, verified per-sprint resources)
- Sprints index by stage; filterable resource registry (`#/resources`)
- 4 labs (LAB-A retired-but-reachable, pointing at SPR-04)
- Copy buttons on code blocks; mobile layout (<920px); `?v=6` cache-busting

## Mocked (and labeled)

- Mock-first sprints show the `MOCK DATA — NO CREDENTIALS NEEDED` badge; real integrations
  are LATER steps. The site itself calls no external APIs and has no server.

## Broken or uncertain

- No known broken routes or console errors.
- Sprint time budgets remain design estimates — none human-executed end to end (top
  remaining NEXT_PHASE item).

## localStorage keys (user data — do not rename casually)

`am_done_v1` (lesson ids), `am_proof_v1` (lesson proof ids), `am_sprint_v1` (sprint
checkpoint + `:shipped` ids), `am_timer_v1` (ship-timer start), `am_pipeline_v1` (venture
cards). Reset button clears all five. State lives in in-memory Sets loaded at boot —
writing localStorage directly does not update a live page.
