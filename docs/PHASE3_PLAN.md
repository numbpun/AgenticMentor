# PHASE 3 PLAN — Agentic Mentor

## Context

Phase 2 rebuilt the curriculum into one canonical 10-stage path (24 modules / 61 lessons / 29 sprints, D13–D19). Phase 3 closes the recorded gaps (KNOWN_ISSUES 1, 3, 4), adds the golden-path spine, progressive builds, certificates, a spec-driven evaluate step for every sprint, two new modules, tested starter repos, and verified videos — all spec-driven: every work item gets a spec in `docs/specs/` before it's built.

**Branch hygiene (already done, pre-plan):** the Phase 2 working tree in worktree `ecstatic-mclean-4f5166` was uncommitted; I verified D19 confirms it as canonical, committed it as `1793447` on `claude/ecstatic-mclean-4f5166`, and fast-forwarded this branch (`claude/pensive-albattani-56a877`) onto it. Phase 3 lands here; PR to `main` at the end.

**User decision taken:** starter repos → ONE public monorepo `numbpun/agentic-mentor-starters` with 5 self-contained folders.

## Key repo facts the plan builds on

- Content is data: `data.js` (m1–m14 + STAGES + LABS), `resources.js` (RESOURCES), `sprints.js` (SPR-01..14), `mod-design/local/persistent/infra/voice.js` (m15–m24, SPR-15..29). Renderer: `app.js` (hash router, `renderHome/Module/Lesson/Sprint`, `renderSprintsIndex`, `renderResources`). Ordering ONLY from `STAGES` (data.js:1774).
- Flagship sprint locations: SPR-02 + SPR-05 in `sprints.js`; SPR-19 in `mod-local.js:513`; SPR-26 + SPR-29 in `mod-voice.js`.
- Contract (docs/phase2-authoring-contract.md): no backticks/`${` in content; escape `<` before letters in `<pre>`; reuse existing CSS classes only; every URL WebFetch-verified + RESOURCES registry entry; mock-first security posture; `node --check` after every file.
- localStorage: `am_sprint_v1` holds `sprintId:index` checkpoints + `sprintId:shipped`. New `sprintId:verified` flag fits the same set without migration.
- Cache: currently `?v=6`; bump on every JS/CSS change.

## Execution order & work items

Specs first: each item below starts with `docs/specs/<item>.md` written by me BEFORE building. Continuity docs (`PHASE3_PLAN/STATE/HANDOFF`, DECISIONS) update at every checkpoint.

### 0. Scaffolding (commit 1)
- Materialize this plan as `docs/PHASE3_PLAN.md`; create `docs/PHASE3_STATE.md` (checkbox log) and `docs/PHASE3_HANDOFF.md` (model-agnostic resume doc, contract rules restated inline).

### A. Named content gaps — I write directly (commits 2–4, one per gap)
Files: `data.js` only.
- **m13**: new step-by-step OAuth walkthrough (Google Cloud console → consent screen → scopes → token → first read-only Gmail/Calendar call), real gotchas (test-user allowlist, unverified-app screen, token expiry/refresh, scope creep), read-only first, approval-gated writes. Added as expansion of m13l1 brief + build (ids stable; no lesson renumbering).
- **m10**: worked LLM-as-judge example — rubric → judge prompt → scoring run → validating judge against human labels (agreement rate), failure modes (position bias, verbosity bias).
- **m9**: worked cost-cap code example — token budget counter, hard stop, checkpoint + escalation report (vanilla Node, matches m9's trace/budget voice).
Each carries PRACTICE DRILL + KNOWLEDGE CHECK + troubleshooting table + security callout where relevant (OAuth: token storage/redaction).

### B. Legacy drills + knowledge checks — Haiku, rigid template, my review gate (commits 5–7)
- I author the template + 2 worked examples in `docs/specs/b-legacy-drills.md` first.
- 3 Haiku agents, ranges m1–m4 / m5–m8 / m10–m14 (m9 excluded — covered in A; m10/m13 lessons I touched in A are marked "skip" in the agent brief). All lessons in data.js, which agents must NOT edit: each agent writes ONE draft file `docs/phase3-drafts/b-<range>.md` containing, per lesson id, the two callout HTML blocks only.
- I review every block for tone drift + contract compliance (reject-and-redo on failure), then splice into `data.js` myself, preserving existing content byte-for-byte. One commit per range.

### H. New modules — I lead, Sonnet drafts, I refine (commits 8–9)
New file `mod-methods.js` (follows the mod-*.js push pattern) + STAGES edits in data.js.
- **m25 Spec-Driven Development** — Stage 1 (design stage, early enough that golden-path learners hit the method before their second sprint): write the contract first, have AI build to it, evaluate against it; cross-links item G's evaluate step as the payoff; uses this phase itself as the case study pattern.
- **m26 Frameworks — Graduating from Primitives** (optional branch, Stage 4 end): LangChain + LangGraph lesson, RAG-frameworks lesson connecting SPR-19's hand-rolled RAG to LangChain/LlamaIndex. Framed as extending the from-scratch ethos; cross-refs SPR-19, m9, m11.
- All framework facts/URLs verified via WebFetch at authoring time; registry entries pushed.

### D. Golden path (commit 10)
- `GOLDEN_PATH = ["ai-tool","ai-landing","local-utility","coding-loop","doc-search","hermes-cli"]` (SPR-01 → 15 → 17 → 02 → 19 → 20) in `data.js` next to STAGES.
- `app.js`: home gets "THE GOLDEN PATH — START HERE" strip (6 steps, progress-aware); sprint pages + `#/sprints` index show a "GOLDEN PATH · STEP n/6" chip; golden sprints link to the next step. Reuses existing card/chip CSS.

### E. Progressive build + portfolio (commit 11)
- New optional sprint field `compound` (HTML callout "BUILD ON YOUR LAST ARTIFACT") rendered by `renderSprint` when present; added to golden-path sprints 2–6 where natural (e.g. SPR-19 indexes the docs SPR-17 summarized; SPR-20 wraps prior tools as a skill). Renderer tolerates absence (D16 pattern).
- New route `#/portfolio`: assembles shipped/verified sprints from localStorage into a showcase (title, ships line, pattern banked, golden-path badge). Linked from home + rail.

### F. Two-tier certificate (commit 12)
- New route `#/certificate`: FUNDAMENTALS = all 6 golden-path sprints shipped; FULL BUILDER = golden path + ≥1 ADVANCED-difficulty sprint (capstone = any `meta.difficulty: "ADVANCED"` sprint). Name entered by learner (stored in localStorage), SVG badge rendered in-page + download. UI states plainly it is self-attested, not verified — honest copy, no crypto theater.

### G. Sprint specs + EVALUATE step — Sonnet drafts, I review + merge (commits 13–15, batched by stage)
- Schema: every sprint gains `spec` (numbered, machine-checkable pass/fail criteria derived from MUV MUST + tests) and `evaluate` (HTML "EVALUATE WHAT YOU SHIPPED" — each check literally tests a spec line). `renderSprint` renders both + a "MARK AS VERIFIED" control writing `sprintId:verified` to `am_sprint_v1` (distinct from self-attested `shipped`; verified implies the learner ran the evaluate checks).
- 3 Sonnet agents by file ownership boundary, writing draft files only (`docs/phase3-drafts/g-<batch>.md`): batch 1 sprints.js (SPR-01..14), batch 2 mod-design+mod-local (15–19), batch 3 mod-persistent+infra+voice (20–29). I review each spec for genuine checkability (reject vague criteria), then splice into the real files myself.

### C. Tested starter repos — Sonnet scaffolds, I execute + verify + publish (commits 16–17)
- Spec per starter in `docs/specs/c-starters.md`. Sonnet builds 5 skeletons under a local `starters-build/` scratch dir (one folder each: spr-02-coding-loop, spr-05-knowledge-graph, spr-19-doc-search, spr-26-local-jarvis, spr-29-voice-cs), matching each sprint's scaffold prompt output, zero/minimal deps per sprint arch.
- I RUN each happy path myself (SPR-26 voice: run the text-pipeline mock path; hardware-dependent steps documented as manually-untested — honest completion state). Reject-and-redo anything that doesn't run.
- Publish to public monorepo `numbpun/agentic-mentor-starters` via gh; link from each sprint's `starter` section as an alternative to the scaffold prompt (keep both). Record **D20: partial reversal of D7** with rationale. Registry entries for the repo links.

### I. Videos (commit 18)
- Known-good IDs embedded as VIDEO resources in best-fit lessons/sprints: RAG (g8fMRuGR5z0, UuepzspChuQ, HwzqfXldKlU → m11/SPR-19/m26), agents-from-scratch (oUBgqzcV1qw, bZzyPscbtI8 → m1/m2/SPR-02), Ollama (UtSSMs6ObqY, fU38n-CH7ds → m17/SPR-17), Claude Code (uFO9EAPINWo → m7/m15).
- A Sonnet agent WebFetch-verifies every ID (exists, on-topic, title/date captured as search-metadata) BEFORE embedding, and searches fresh for LangChain/LangGraph/spec-driven candidates; I embed only confirmed ones. Never invent a URL. Registry entries pushed.

### Final QA + ship (commits 19–20)
- `node --check` all JS; preview server; full route sweep (ARCHITECTURE.md console script incl. new routes #/portfolio #/certificate) with zero console errors; 375px mobile pass; `?v` bumped (bumped at each JS/CSS checkpoint along the way; final N recorded).
- Docs current: PHASE3_PLAN/HANDOFF/STATE, docs/specs/*, CURRENT_CURRICULUM, CURRENT_PROJECTS, DECISIONS (D20 starter repos, D21 golden path + progressive build, D22 self-attested two-tier cert, D23 verified-vs-shipped + spec/evaluate schema, D24 m25/m26 placement), KNOWN_ISSUES, RESOURCE_REGISTRY_STATUS re-verified.
- PR to `main` with per-area honest completion state (fully tested / mock / partial / blocked).

## Model split + quality gates

- **Fable (me):** all specs; A, D, E, F, H refinement; every merge into real content files; review gate on 100% of subagent output (reject-and-redo, never patch mediocre work); all commits; all verification runs.
- **Sonnet:** C scaffolds, G drafts, H first drafts, I verification/search.
- **Haiku:** B only (rigid template), link re-checks. Nothing requiring judgment.
- **Resilience:** subagents write ONLY to their own draft/scratch files, never to data.js/sprints.js/mod-*.js/app.js; if an agent dies, relaunch fresh; I do all integration; `node --check` after every file lands; HANDOFF updated at every checkpoint so a crash never loses context.

## Verification (end-to-end)

1. `node --check data.js resources.js sprints.js mod-*.js labs.js app.js` after each merge.
2. `preview_start` (agentic-mentor in launch.json) → route sweep script over all modules/lessons/sprints/labs + new routes; `preview_console_logs` zero errors.
3. Interaction tests via preview tools: golden-path strip progress, MARK AS VERIFIED writes `:verified`, portfolio reflects shipped state, cert tiers unlock correctly (seed localStorage via UI clicks).
4. `preview_resize` 375px: no horizontal scroll, rail collapses.
5. Starters: each repo's README quickstart executed locally by me; happy path output pasted into the PR notes.
6. Every new URL: WebFetch-verified, dated registry entry; spot re-check of existing topic-critical links.
