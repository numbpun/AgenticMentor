# PHASE 3 STATE — progress log (update at every checkpoint)

Branch: `claude/pensive-albattani-56a877` (based on `1793447`, the committed Phase 2 canonical).
Legend: `[ ]` not started · `[~]` in progress · `[x]` landed (committed) · notes inline.

## Work items

- [x] **0. Scaffolding** — PHASE3_PLAN.md, PHASE3_STATE.md, PHASE3_HANDOFF.md created.
- [x] **A1. m13 OAuth walkthrough** — spec: docs/specs/a-content-gaps.md · 3 URLs verified 2026-07-14, registered
- [x] **A2. m10 LLM-as-judge worked example** — m10l1: rubric → judge prompt → scored run w/ disagreement → 20-label validation; biases named; drill + check; no new URLs
- [x] **A3. m9 cost-cap worked example** — m9l2 budget-loop.js (pre-flight check, clean abort, escalation report); m9l1 + m9l3 also gained drill + check (m9 excluded from item B). All of item A browser-verified, zero console errors.
- [~] **B. Legacy drills m1–m14** — spec: docs/specs/b-legacy-drills.md
  - QUALITY GATE: Haiku drafts reviewed 2026-07-14. KNOWLEDGE CHECKs accepted (spot-checked
    against lesson facts; 2 answers flagged for orchestrator rewrite: m5l1 Q1 invented
    dollar math, m2l1 Q1 wording). PRACTICE DRILLs REJECTED wholesale — systemic duplication
    of each lesson's BUILD exercise (m3l2/m4l1/m5l2/m7l1/m7l2/m8l4/most of B3 near-verbatim).
    Redo escalated to Sonnet (drill design needs judgment) → docs/phase3-drafts/b-drills-redo.md.
  - [x] Sonnet drill redo reviewed: distinct angles confirmed, 1 factual fix (m5l2 habit
    numbering), 3 lesson-reference spot-checks passed. Merged via scripted splice
    (scratchpad merge-b.js: locate lesson brief's closing backtick — safe because content
    bans backticks — insert drill+check). All 28 lessons merged in one atomic pass
    (plan said one commit per range; the script made that moot — single commit instead).
  - [x] Browser sweep: all 34 legacy lessons render drill + check, zero console errors.
- [x] **H. New modules** — mod-methods.js live; STAGES wired (m25→s1, m26→s4 OPT); script
  tag added; ?v=9. Sonnet draft reviewed: 2 defects found+fixed (duplicate optional flag,
  unclosed callout div); 10 URLs WebFetch-verified by agent (both framework vendors moved
  doc domains — captured as registry warnings). 26 modules / 65 lessons / 124 registry
  entries. Browser-verified all 4 lessons, zero console errors. D24 recorded.
- [x] **D. Golden path** — GOLDEN_PATH in data.js; home strip, sprint chips, golden next-step nav. Browser-verified.
- [x] **E. Progressive build + #/portfolio** — compound fields on all 5 golden follow-ups; portfolio (empty/partial/full states verified in browser).
- [x] **F. Two-tier certificate #/certificate** — tier logic computed from data; SVG render + name input + download wired; earned + unearned states verified; honesty copy on page AND badge. D21–D23 recorded.
  - NOTE: renderer support for G (spec table, evaluate section, MARK AS VERIFIED control + :verified flag) shipped HERE; G now only needs content merges.
- [x] **G. Sprint specs + evaluate step (29 sprints)** — all three Sonnet batches reviewed
  and merged (scripted splice before each sprint's ship field). Review rulings: ai-landing
  Lighthouse≥90 softened to MUST-derived wording (spec lines come from MUST, not NICE — the
  m25 doctrine applied to ourselves); agent-team quote-escaping fixed; batch-3 redundant
  div.tbl wrappers stripped. Two G agents died on session limits AFTER writing complete
  drafts — files were validated section-by-section before merge. Browser sweep: 29/29
  sprints show SPEC + EVALUATE + verify control; :verified round-trips; zero console
  errors. ?v=10.
- [x] **C. Starter monorepo** — spec: docs/specs/c-starters.md. Builder agent died on
  session limit ~15% in; orchestrator completed spr-02 (fixed a corrupted char, added
  reset.js) and built spr-05/19/26/29 directly. EXECUTED results:
  - spr-02: loop ran 5 pass/1 fail → repair → 6/0 green; re-run finished iter 0; reset works. FULLY TESTED.
  - spr-05: extract.js → 13 nodes / 8 edges, every edge carries source+quote. Viewer is
    code-reviewed but not visually exercised (canvas render unverified). MOSTLY TESTED.
  - spr-19: all failure paths executed (actionable no-Ollama error naming configured
    models, missing-index guidance, empty-question usage). No local Ollama at build time →
    the with-Ollama path is DESIGN-VERIFIED, honestly flagged.
  - spr-26: all five text-mode behaviors executed incl. refusal-by-absence and corrupted
    tasks.json → honest spoken error. FULLY TESTED (text mode; audio is the learner's).
  - spr-29: 7/7 headless responder cases green against the real kb/orders JSON; page flow
    (disclosure gating, logging) code-reviewed, not browser-exercised. MOSTLY TESTED.
  - Published public: github.com/numbpun/agentic-mentor-starters (WebFetch-confirmed live).
    TESTED STARTER callouts render on all 5 sprint pages; registry entry starters-monorepo;
    D20 recorded (partial reversal of D7). ?v=11.
- [x] **I. Videos** — verification agent died on session limit; orchestrator re-ran the
  protocol. All 8 known IDs verified by URL fetch (titles on-topic; channel attribution
  unscrapeable → all flagged official:false with honest registry warnings). Fresh search
  added 2 fully-verified official courses (DeepLearning.AI spec-driven → m25l1; LangChain
  Academy LangGraph → m26l1). 9 placements + 10 registry entries (135 total). Record:
  docs/phase3-drafts/i-videos.md. Browser-verified, zero console errors. ?v=12.
- [x] **Final QA** — node --check clean on all 11 JS files · full route sweep green
  (26 modules / 65 lessons / 29 sprints / 3 labs + retired / #/sprints /resources
  /portfolio /certificate / 404 / home golden strip) · zero console errors/warnings ·
  375px: no horizontal scroll on home/sprint/lesson/portfolio/certificate/index · ?v=12 ·
  home screenshot captured.
- [x] **Docs current** — CURRENT_CURRICULUM · CURRENT_PROJECTS · DECISIONS (D20–D24) ·
  KNOWN_ISSUES (items 3+4 closed; new honest items 4b/6b/6c) · RESOURCE_REGISTRY_STATUS
  (Phase 3 batch documented incl. the weak-verification video class).
- [~] **PR opened to main** — BLOCKED on a user decision: the site repo has NO git remote,
  and pushing it to a new GitHub repo was (correctly) denied by the permission system —
  only the starters repo was user-approved for publishing. Everything is staged: the PR
  body is ready at docs/PHASE3_PR_BODY.md; once the user names/creates a remote, the PR is:
  `git remote add origin <URL> && git push -u origin main claude/pensive-albattani-56a877 &&
  gh pr create --base main --head claude/pensive-albattani-56a877 -t "Phase 3" -F docs/PHASE3_PR_BODY.md`.
  Alternative if the repo should stay local: review the branch and merge with
  `git merge --no-ff claude/pensive-albattani-56a877` from main.

## Commit log

| # | Hash | What |
|---|---|---|
| 1 | 35a9bb0 | Scaffolding docs |
| 2 | a4ba8fe | A1: m13l1 OAuth walkthrough + spec A + registry, ?v=7 |
| 3 | c6a8bf0 | A2: m10l1 worked LLM-as-judge example |
| 4 | (this) | A3: m9 cost-cap example + m9l1/m9l3 drills |
