# CURRENT PROJECTS — Shipping Sprint inventory

All sprints live in `sprints.js` (`SPRINTS` array), route `#/sprint/:id`, rendered by
`renderSprint()` in `app.js`. Every sprint has the full 12-section template (target, time budget,
MUV, architecture, starter, 5 milestones with checkpoints, tests, ship, understand, improve,
pattern) — none is a stub.

**Shared caveats (apply to ALL sprints):**
- *Code exists?* **No** — sprints are guided builds; the learner's agent scaffolds the code from
  embedded prompts. The site ships no starter archives (decision D7).
- *Setup tested?* **No** — instructions are design-reviewed, not executed end to end by a user.
  This is a top NEXT_PHASE item ("deepen every flagship project").
- *Resources attached?* **No dedicated resource cards on sprint pages** (lessons carry the
  resource links; sprints link prereq modules). Adding verified per-sprint repos/docs/tutorials is
  a NEXT_PHASE item.

| Code / id | Title → Outcome | Mock? | Related modules | Missing details / notes |
|---|---|---|---|---|
| SPR-01 `ai-tool` | Ship an AI Tool → deployed paste-in/useful-out AI tool at a public URL (Vercel + serverless fn) | no | m1, m2, m7 | Vercel CLI steps unverified against current CLI version |
| SPR-02 `coding-loop` | Self-Repairing Coding Loop → CLI loop harness (plan/edit/test/repair, cap, trace) on a seeded repo | no | m1, m6, m9 | Node `node:test` assumed; exact SDK wiring left to learner |
| SPR-03 `onboarding-agent` | Repo Onboarding Agent → installed subagent + /onboard skill producing cited ONBOARD.md | no | m2, m6 | Complete agent file embedded in page; strongest "works as written" candidate |
| SPR-04 `agent-team` | Agent Project Team → 4-role pipeline + measured solo-agent comparison (COMPARISON.md) | no | m3, m6, m9 | Token-cost measurement relies on /cost; cross-check needed |
| SPR-05 `knowledge-graph` | Personal Knowledge Graph → extractor + resolver + canvas graph.html + grounded ask.js | yes (sample notes) | m4, m11 | Canvas force-layout is nontrivial for an agent to one-shot; may need a fallback (SVG list view) |
| SPR-06 `memory-vault` | Personal Memory Vault → SQLite+FTS5 vault, web UI, CLI, export/delete, agent protocol | no | m4, m11 | Requires Node 22+ for `node:sqlite` — stated in page, worth a version check step |
| SPR-07 `tiny-model` | Train a Tiny Classifier → TF-IDF + logistic regression email-intent model + eval report | yes (synthetic dataset) | m10 | LLM-baseline step needs an API key; gradient-descent-from-scratch is the riskiest learner step |
| SPR-08 `personal-runtime` | Personal Agent Runtime → tiered-permission agent core behind mock/local runtime adapters | yes (mock runtime) | m2, m12 | Hermes/OpenClaw adapters documented as interface only (ADAPTERS.md) — no real adapter exists |
| SPR-09 `inbox-intel` | Inbox Intelligence → triage/actions/brief/drafts from mock mailbox incl. injection test | yes (mock mailbox) | m13, m6 | Real Gmail path described, not walked through (OAuth gap, same as m13) |
| SPR-10 `day-planner` | Context-Aware Day Planner → deterministic checks + LLM proposals + approve/undo | yes (mock providers) | m13 | Timezone handling explicitly deferred to HARDENING |
| SPR-11 `api-manager` | Dynamic Calculator & API Manager → tool registry + router + validator + cache + /toolbox skill | yes (FX/weather fallback; frankfurter.app + open-meteo suggested live) | m2, m13 | Suggested free APIs unverified for current availability |
| SPR-12 `research-video` | Research-to-Video Pipeline → verified script → scenes.json → Remotion MP4 + captions | no | m6, m8 | Remotion scaffold (`npx create-video`) is a real dependency; TTS tool left open |
| SPR-13 `site-3d` | Interactive 3D Website → deployed Three.js scroll site with flat-mode fallback, Lighthouse ≥85 | no | m7, m8 | Three.js CDN import-map snippet not pinned to a version |
| SPR-14 `oss-contribution` | First Meaningful OSS Contribution → repro + minimal fix + failing-test proof + PR.md (human-gated submit) | no | m1, m6, m14 | Depends on `gh` CLI; outcome inherently depends on issue availability |

## Cross-linking (implemented)

- 18 lesson→sprint strips via `LESSON_SPRINTS` (bottom of `sprints.js`)
- Module pages auto-list sprints whose `prereqs` include the module
- LAB-A page links to SPR-04
- Home renders all 14 sprint cards with time budgets / shipped state

## Ops tools (labs — not projects, kept as utilities)

| Lab | Route | Status |
|---|---|---|
| LAB-A Orchestration Simulator | `#/lab/sim` | Watch-only illustration; now points to SPR-04; candidate for retirement in reconstruction |
| LAB-B Token Calculator | `#/lab/calc` | Working utility, tied to MOD-05 |
| LAB-C Ship Timer | `#/lab/timer` | Working 3-hr countdown, persists reloads; tied to MOD-07 + all sprints |
| LAB-D Venture Pipeline | `#/lab/pipeline` | Working kanban board, tied to MOD-08; sprints tell users to add cards |
