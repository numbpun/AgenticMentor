# SPEC D — The Golden Path

One canonical beginner arc through the sprint catalog; the spine of the product. Other
sprints remain fully available — this is emphasis, not removal.

## Data (data.js, next to STAGES)

    const GOLDEN_PATH = ["ai-tool", "ai-landing", "local-utility",
                         "coding-loop", "doc-search", "hermes-cli"];

SPR-01 first ship → SPR-15 AI landing page → SPR-17 local utility → SPR-02 coding loop
→ SPR-19 doc search (RAG) → SPR-20 Hermes CLI. Rationale: touches stages 0→1→2→3→4→5 in
canonical order, each artifact usable by the next (see spec E), difficulty ramps
BEG→INT, nothing requires paid infra or special hardware beyond 8GB RAM.

## UI (app.js only, existing CSS classes/tokens)

1. **Home strip** — a "THE GOLDEN PATH — START HERE" section above the stage list:
   6 numbered step cards (code, title, time, state: done ✓ / next → / locked-none),
   progress line "n of 6 shipped". Progress-aware: the first unshipped step is
   highlighted as NEXT. Clicking a card routes to the sprint.
2. **Sprint page chip** — golden sprints show "GOLDEN PATH · STEP n OF 6" near the meta
   chips, plus (if n < 6) a link chip to the next step.
3. **Sprint index** (#/sprints) — golden sprints get the same small chip.

## Acceptance

- GOLDEN_PATH ids all exist in SPRINTS (guarded at render, not assumed).
- Zero console errors; ordering everywhere else still STAGES-driven; no id changes.
- Recorded as D21 in DECISIONS.md (with D22/D23 batched when E/F/G land).
