# PHASE 3 HANDOFF — model-agnostic continuation doc

Written so ANY fresh agent (Claude, GPT, or other) with zero memory of prior sessions can
resume in 5 minutes. Update this file at every checkpoint — it is part of "done" for every
work item.

## What this project is

Agentic Mentor: a zero-dependency vanilla-JS static site (no build step, no npm) teaching
people to ship AI tools in 2–3 hour "Shipping Sprints." Content is data: JS arrays of
objects whose fields are HTML strings inside template literals, loaded via `<script>` tags.

- Repo root for THIS phase's work: `/Users/uddhavjain/Desktop/Drexel/AgenticMentor/.claude/worktrees/pensive-albattani-56a877`
- Branch: `claude/pensive-albattani-56a877`, based on commit `1793447` ("Phase 2:
  curriculum rebuild + software fixes (D13–D19)") which is the canonical Phase 2 state.
  The old worktrees `ecstatic-mclean-4f5166` (now committed) and `blissful-bohr-1ae9c2`
  (superseded) should not receive further work.
- At the end of Phase 3: open a PR from this branch to `main`.

## Current status

**PHASE 3 IS COMPLETE.** All work items (A, B, C, D, E, F, G, H, I) landed, QA'd, and
committed — full detail with honest per-item state in `docs/PHASE3_STATE.md`. Final
state: 26 modules / 65 lessons / 29 sprints (each with SPEC + EVALUATE + verify flag),
golden path + portfolio + two-tier certificate live, starter monorepo public at
github.com/numbpun/agentic-mentor-starters, 135 registry entries, `?v=12`, full route
sweep green, zero console errors, 375px clean.

**THE EXACT NEXT STEP (for any future agent):** nothing is mid-flight. Future work
starts a NEW phase: read docs/PHASE3_STATE.md ("Known remaining" = KNOWN_ISSUES.md
items 1, 2, 4b), write a new plan + specs, branch off wherever the Phase 3 PR merged.
The top open item remains: no sprint has been executed end-to-end by a real learner —
timebox validation is human work, not agent work.

**Session-limit lesson recorded for future phases:** background subagents can die on
account session limits mid-task. This phase lost 4 agents at once; recovery was:
check their output files for completeness (two G drafts were complete on disk, the
others partial/absent), validate section-by-section, and have the orchestrator finish
remaining work directly rather than relaunching into the same limit.

Progress per item is tracked with checkboxes in `docs/PHASE3_STATE.md` — trust that file
over this paragraph if they ever disagree.

## The file map (who owns what)

| File | Contents |
|---|---|
| `index.html` | shell + script tags with `?v=N` cache-busting (bump N on EVERY js/css change; currently 6) |
| `data.js` | modules m1–m14, `STAGES` (defines ALL ordering), `LABS` |
| `resources.js` | `RESOURCES` verified-link registry |
| `sprints.js` | sprints SPR-01..14 + `LESSON_SPRINTS` map |
| `mod-design.js` | m15, m16 + SPR-15, SPR-16 |
| `mod-local.js` | m17, m18 + SPR-17, SPR-18, SPR-19 |
| `mod-persistent.js` | m19–m21 + SPR-20..23 |
| `mod-infra.js` | m22 + SPR-24, SPR-25 |
| `mod-voice.js` | m23, m24 + SPR-26..29 |
| `labs.js` | lab implementations |
| `app.js` | router + all renderers (hash routing: `#/`, `#/mod/:id`, `#/lesson/:m/:l`, `#/sprint/:id`, `#/lab/:id`, `#/sprints`, `#/resources`) |
| `docs/PHASE3_PLAN.md` | the approved plan — READ IT FIRST |
| `docs/PHASE3_STATE.md` | checkbox progress log |
| `docs/specs/*.md` | one spec per work item, written BEFORE building |
| `docs/phase3-drafts/*` | subagent draft output; NEVER loaded by the site; merged into real files by the orchestrator only |

## Hard contract rules (restated — violations break the site)

1. **Never use a backtick or a dollar-brace `${` inside any content string** — content
   fields are JS template literals. Use `<span class="dim">code</span>` or
   `.code-wrap`/`pre` blocks instead of markdown backticks.
2. Inside `<pre>` blocks, escape `<` as `&lt;` whenever it precedes a letter or `/`.
3. Run `node --check <file>` on every JS file after editing it. All must pass.
4. Reuse existing CSS classes only (`.callout` [+ `intel`/`danger`], `.co-label`, `.tbl`,
   `.code-wrap` + `.code-title` + `pre`, `.dim`, `.mod-card`, `.res-card`, etc. — see
   `docs/DESIGN_SYSTEM.md`). No new design system. New CSS only when a plan item
   explicitly needs a new component, and then with existing tokens.
5. **No invented URLs.** Every URL must be fetch-verified before inclusion, get an entry
   in `RESOURCES` (resources.js) with `official` flag and `dateChecked`, and community
   links flagged `official: false`.
6. Never rename module/lesson/sprint ids or localStorage keys. Ordering comes from
   `STAGES` in data.js only, never array order.
7. Security posture: read-only first, approval-gated writes, mock-first for anything
   needing credentials/money, nothing auto-sends/auto-publishes, voice content is
   consent-gated (D18).
8. Bump `?v=N` on all script/link tags in index.html whenever any JS/CSS changes.
9. Mission-control operator voice: direct, second person, no fluff, dry humor sparingly;
   callout labels like CORE EQUATION, OPERATOR INSIGHT, FAILURE MODE, PRACTICE DRILL,
   KNOWLEDGE CHECK. Knowledge-check answers inline in `<span class="dim">`.
10. Subagents write ONLY to their own file in `docs/phase3-drafts/` or a scratch build
    dir — never to data.js / sprints.js / mod-*.js / app.js. The orchestrator reviews
    every draft (reject-and-redo on tone drift or contract violations) and does all
    merging itself. Commit at every logical checkpoint.

## How to run and verify

- Serve: `python3 -m http.server 8123` from the repo root (also `.claude/launch.json`
  name `agentic-mentor`); open `http://localhost:8123`.
- Syntax: `node --check data.js resources.js sprints.js mod-design.js mod-local.js
  mod-persistent.js mod-infra.js mod-voice.js labs.js app.js`
- Route sweep: paste the script from `docs/ARCHITECTURE.md` ("Testing") into the browser
  console — expects ALL ROUTES OK; extend it with `#/portfolio` and `#/certificate` once
  those routes exist.
- Mobile: check at 375px width — rail collapses, no horizontal scroll.
- Zero console errors/warnings on load and navigation is the bar.

## Decisions this phase must record in docs/DECISIONS.md (as they land)

- D20: tested starter repos hosted on GitHub (partial reversal of D7, user-approved;
  one public monorepo `numbpun/agentic-mentor-starters`).
- D21: golden path + progressive-build spine. D22: two-tier self-attested certificate.
- D23: `sprintId:verified` localStorage flag + per-sprint spec/evaluate schema.
- D24: new modules m25 (Stage 1) / m26 (optional, Stage 4).
