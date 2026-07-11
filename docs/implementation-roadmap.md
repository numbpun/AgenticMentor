# Implementation Roadmap

## Pages / routes

| Item | Route | Status plan |
|---|---|---|
| Home extension | `#/` | Add SHIPPING SPRINTS grid between modules and tools; data-derived hero counts |
| Sprint pages | `#/sprint/:id` (×14) | New renderer, existing design language |
| New module pages | `#/mod/m9…m14` + lessons | Existing renderers, new data only |
| Nav | rail | New `SHIPPING SPRINTS` section; `INTERACTIVE LABS` → `OPS TOOLS` |
| LAB-A note | `#/lab/sim` | Add pointer to SPR-04 (the real multi-agent build) |

## Components to reuse (no redesign)

`.mod-card`, `.lesson-row`-style lists, `.phase-label`, `.mission-card`, `.proof-item`
(checkpoints), `.tbl`, `.code-wrap`, `.callout`, `.res-card`, `.btn`, `.meter`. New CSS limited to:
sprint card variant, time-budget strip, MUV columns, checkpoint milestone blocks, MOCK badge — all
built from existing tokens.

## Data changes

- `data.js`: append MOD-09…MOD-14 (13 lessons). Additive "run the sprint" links inside relevant existing lessons (m3l1 → SPR-04, m4l2 → SPR-06, m7l2 → SPR-01, m8l2 → SPR-13, m8l3 → SPR-12, m8l4 → SPR-11).
- `sprints.js` (new): `SPRINTS` array, 14 entries per `shipping-sprint-template.md`.
- localStorage: new key `am_sprint_v1`; added to reset; readiness = lessons + shipped sprints, weighted equally per item.

## Integration boundaries

- All external services in sprint content are **mock-first**; real integrations are LATER steps documented per sprint (Gmail/Google Calendar OAuth, hosted fine-tune APIs, Hermes/OpenClaw runtimes, GitHub PR flow).
- The site itself gains no runtime dependencies.

## Order of implementation

1. Framework: `sprints.js` skeleton + renderer + route + nav + styles (verify with 1 sprint).
2. Sprints wave 1 (foundational): SPR-01, 02, 03, 05, 06, 07.
3. Sprints wave 2 (integrations): SPR-09, 10, 11, 08.
4. Sprints wave 3 (advanced/creative): SPR-04, 12, 13, 14.
5. Modules MOD-09…14 + cross-links into existing lessons.
6. Home/nav/labs polish + hardcoded-count fixes.
7. Verification: every route, console, mobile, reset flow, readiness math.

## Dependencies & risks

| Risk | Mitigation |
|---|---|
| Content volume bloats single files | `sprints.js` is a separate file; data.js additions follow existing style |
| HTML-in-JS template strings break rendering (stray backticks/`${`) | Author carefully; runtime-verify every sprint route |
| Readiness % semantics change for existing users | Done-lessons keys unchanged; denominator grows (progress % drops but no data loss) — acceptable and honest |
| Time budgets unrealistic | Each sprint's MUST list kept deliberately small; verified against the 9-question gate |
| Mobile layout for new grids | Reuse responsive `.mod-grid`/`auto-fill` patterns; test at 375px |

## Testing

Runtime route sweep (all 14 sprint pages + 6 new module pages + all lessons), console-error check,
mobile viewport check, checkpoint persistence check, reset check, readiness-meter math check.
