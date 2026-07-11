# KNOWN ISSUES — honest defect and risk list (tag: pre-curriculum-reconstruction)

Nothing here is a broken route or console error (none exist at tag time). These are debts, risks,
and soft spots the next session should know about.

## Content / curriculum

1. **Curriculum reads as "original + appendix"** — MOD-09–14 are appended after the MOD-07/08
   capstones; no stage grouping in the UI; flat module grid. This is THE reconstruction target
   (`DECISIONS.md` D4, `NEXT_PHASE.md`).
2. **Sprint instructions are design-verified, not user-tested.** No sprint has been executed end
   to end by a learner; time budgets are estimates. Highest-risk steps flagged per sprint in
   `CURRENT_PROJECTS.md` (e.g. SPR-05 canvas layout, SPR-07 hand-rolled gradient descent,
   SPR-06 Node 22+ requirement).
3. **External resource links unverified programmatically** — chosen for credibility, never
   link-checked; prices in MOD-05 and model names will drift. See `RESOURCE_REGISTRY_STATUS.md`.
4. **Sprint pages have no resource cards** — lessons carry the links; sprints only link prereq
   modules. Verified repos/docs/tutorials per sprint are a NEXT_PHASE requirement.
5. **Hermes/OpenClaw are conceptual only** (D9) — no concrete walkthroughs, versions, or links.
6. **OAuth is described, never walked through** (m13l1, SPR-09/10 LATER steps) — a step-by-step
   guide with screenshots/gotchas is missing.
7. **No troubleshooting sections** — lessons/sprints state failure *tests* but not "when the
   scaffold prompt produces broken code, do X" guidance. NEXT_PHASE item.

## Software / UX

8. **Nav rail is long**: 1 + 14 + 14 + 4 = 33 entries, scrollable but heavy; will worsen with new
   content. Reconstruction should group/collapse (e.g. by stage).
9. **Readiness % dropped for pre-existing users** (denominator 20 → 47; D10). No migration needed,
   but a user may be surprised.
10. **Cache-busting is manual** — editing JS/CSS without bumping `?v=N` in `index.html` serves
    stale code to returning visitors (D11). Currently `?v=3`.
11. **`route()` silently falls back to home** for bad ids — a mistyped sprint link looks like a
    redirect, not an error. Acceptable, but complicates debugging content typos.
12. **Full-page innerHTML re-render on every navigation** — fine at current scale; lab timers
    clean up correctly (checked), but any future stateful widget must handle re-render.
13. **No 404/empty states beyond the home fallback**; no loading states (not needed while static).
14. **Accessibility not formally audited** — semantic HTML and contrast are generally good;
    keyboard interaction on `.proof-item` checkboxes (divs with click handlers) is absent —
    they're not focusable/toggleable via keyboard. Worth fixing in reconstruction.
15. **Scanline/noise overlays** sit atop everything (`pointer-events:none`, `z-index` 9997–9998);
    any future modal/toast must exceed that or look washed.

## Process

16. **Single-session authorship** — all 14 sprints + 6 modules were authored in one pass;
    editorial review (typos, tone drift, duplicated phrasing across sprints) has not happened.
17. **No link between docs/ planning set and the live app** — docs are for maintainers only; fine,
    but keep them updated or delete them when they rot (several phase-1 docs will be superseded by
    reconstruction).
