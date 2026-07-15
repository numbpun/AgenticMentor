# KNOWN ISSUES — honest defect and risk list

Updated 2026-07-13 after the branch merge (Phase 2 base + software fixes; see D19).
No broken routes or console errors at merge time (all 121 routes swept).

## Content / curriculum

1. **Sprint instructions are design-verified, not user-tested.** No sprint has been executed
   end to end by a learner; time budgets are estimates. Highest-risk steps flagged per sprint
   in `CURRENT_PROJECTS.md`. This is the top remaining NEXT_PHASE item.
2. **Resource links verified 2026-07-11 (HTTP + relevance; topic-critical items
   content-verified).** Prices in MOD-05/LAB-B, model names, and fast-moving install commands
   will still drift — re-check each major revision. See `RESOURCE_REGISTRY_STATUS.md`.
3. **Legacy lessons (m1–m14) have PROOF checklists but not the Phase 2 drill/troubleshoot
   depth** — item 7 of NEXT_PHASE is done only for new content.
4. **OAuth is described, never walked through** (m13l1, SPR-09/10 LATER steps) — a
   step-by-step guide with screenshots/gotchas is missing.

## Software / UX

5. **Readiness % denominator grew again** (Phase 2: 61 lessons + 29 sprints = 90 items).
   Pre-existing users' percentages drop; no stored data touched (D10 semantics unchanged).
6. **Cache-busting is manual** — bump `?v=N` in `index.html` on every JS/CSS change (D11).
   Currently `?v=6`.
7. **Full-page innerHTML re-render on every navigation** — fine at current scale; any future
   stateful widget must handle re-render. Nav-group open/closed state is in-memory only
   (resets on reload to the active stage — intentional).
8. **Accessibility not formally audited** — proof/checkpoint checkboxes are keyboard-accessible
   (`role="checkbox"`, `tabindex`, `aria-checked`, Enter/Space, focus ring), but no full audit
   (screen reader pass, landmark structure, resource-filter controls) has been done.
9. **Unknown top-level hash segments still fall back to home** (e.g. `#/bogus`). Bad ids under
   known types (`#/sprint/nope`) get the 404 "SIGNAL LOST" page — the remaining fallback is
   acceptable.

## Process

10. **Single-session authorship of Phase 2 content** — 10 new modules + 15 new sprints were
    authored in one pass; editorial review (typos, tone drift, duplicated phrasing) has not
    happened.
11. **Superseded worktree** — `blissful-bohr-1ae9c2` (Phase 2 original) is now fully contained
    in this branch; it can be deleted once this branch is committed/merged to main.
12. **docs/ planning set must be kept current or deleted when it rots** — several phase-1 docs
    are already superseded by the Phase 2 audit docs.
