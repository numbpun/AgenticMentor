# KNOWN ISSUES — honest defect and risk list

Updated 2026-07-14 after Phase 3. Full route sweep green (26 modules / 65 lessons /
29 sprints / labs / portfolio / certificate / 404), zero console errors, 375px clean.

## Content / curriculum

1. **Sprint instructions are design-verified, not user-tested end to end by a learner** —
   time budgets remain estimates. Phase 3 narrowed this: every sprint now has a
   machine-checkable SPEC + EVALUATE section (D23), and the five flagship sprints have
   TESTED starter skeletons whose happy paths were executed (D20; per-starter honesty in
   PHASE3_STATE.md — spr-19's Ollama path is design-verified only, no Ollama at build time).
2. **Resource links verified 2026-07-11 (Phase 2 batch) and 2026-07-14 (Phase 3 batch:
   OAuth docs, frameworks, starters repo, videos/courses).** Prices, model names, and
   fast-moving install commands will still drift — re-check each major revision. YouTube
   video entries: titles verified by URL fetch; channel attribution was not scrape-verifiable
   (flagged in registry warnings).
3. ~~Legacy lessons lack drill/check depth~~ — CLOSED in Phase 3 (item B): all 34 legacy
   lessons carry PRACTICE DRILL + KNOWLEDGE CHECK.
4. ~~OAuth described, never walked through~~ — CLOSED in Phase 3 (A1): m13l1 carries the
   console-to-first-call walkthrough with gotchas and troubleshooting.
4b. **m26 (Frameworks) teaches against fast-moving targets** — LangChain/LlamaIndex both
   moved doc domains mid-2026 (recorded in lesson + registry warnings); expect URL drift
   here first.

## Software / UX

5. **Readiness % denominator grew again** (Phase 2: 61 lessons + 29 sprints = 90 items).
   Pre-existing users' percentages drop; no stored data touched (D10 semantics unchanged).
6. **Cache-busting is manual** — bump `?v=N` in `index.html` on every JS/CSS change (D11).
   Currently `?v=12`.
6b. **Readiness denominator grew again in Phase 3** (65 lessons + 29 sprints = 94 items;
   D10 semantics unchanged). The `:verified` flag is deliberately NOT in the readiness
   meter (D23) — one meter, one meaning.
6c. **Certificates are self-attested** (D22) — stated on the badge and the page; anyone
   can mark sprints shipped. This is a design position, not a bug, but listed here so
   nobody mistakes it for verification.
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
