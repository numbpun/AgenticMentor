# CURRENT CURRICULUM — full module inventory

All modules live in `data.js` (`MODULES` array). Routes: module `#/mod/:id`, lessons
`#/lesson/:modId/:lessonId`. Depth legend — **Deep**: multiple tables/callouts/complete
copy-paste builds; **Solid**: complete but leaner. All lessons follow
BRIEF → BUILD → PROOF → RESOURCES.

## Stage 1 — Foundations (original, pre-existing)

| ID | Module (lessons) | Prereqs | Connected sprints | Depth | Overlap / gaps |
|---|---|---|---|---|---|
| m1 | MOD-01 Agent Fundamentals (m1l1 what an agent is, m1l2 briefing) | none | SPR-01/02/14 list it | Deep | Gap: no exercises on tool-use mechanics beyond Claude Code |
| m2 | MOD-02 Create Your Own Agents (m2l1 CLAUDE.md, m2l2 subagents, m2l3 skills) | m1 | SPR-03 (m2l2 links to it), SPR-11 | Deep | Overlaps m12 on skills-as-primitive (intentional bridge) |
| m3 | MOD-03 Parallel Orchestration (m3l1 orchestrator-worker, m3l2 worktrees, m3l3 tracking) | m1, m2 | SPR-04 (m3l1 strip) | Deep | LAB-A illustrates m3l1; sprint supersedes the lab pedagogically |
| m4 | MOD-04 Memory & Context (m4l1 RAM/disk, m4l2 memory system) | m1 | SPR-06 (m4l2 strip), SPR-05 | Deep | Overlaps m11 (markdown memory vs structured store — framed as v1 → v2) |
| m5 | MOD-05 Token Economy (m5l1 pricing/caching, m5l2 frugal protocol) | m1 | none directly; LAB-B is its tool | Deep | Prices will drift; lesson says verify live |
| m6 | MOD-06 Anti-Hallucination Protocol (m6l1 grounding, m6l2 verifier) | m1, m2 | SPR-02 (m6l2 strip); every sprint's TEST phase uses it | Deep | none |

## Stage 2 — Ship & Earn (original, pre-existing)

| ID | Module (lessons) | Prereqs | Connected sprints | Depth | Overlap / gaps |
|---|---|---|---|---|---|
| m7 | MOD-07 Ship in 3 Hours (m7l1 T-minus playbook, m7l2 deploy+announce) | m1–m6 | SPR-01 (m7l2 strip); LAB-C is its timer | Deep | SPR-01 is the guided version of its capstone |
| m8 | MOD-08 Monetization Playbooks ★ (m8l1 map, m8l2 3D sites, m8l3 video, m8l4 MCP+client) | m7 | SPR-13 (m8l2), SPR-12 (m8l3), SPR-11 (m8l4); LAB-D board | Deep | m8l2/l3 teach the *business*; SPR-13/12 the *build* — complementary |

## Stage 3 — Engineering Depth (NEW, added 2026-07-11)

| ID | Module (lessons) | Prereqs | Connected sprints | Depth | Overlap / gaps |
|---|---|---|---|---|---|
| m9 | MOD-09 Loop Engineering (m9l1 the loop, m9l2 budgets/escalation, m9l3 observability) | m1, m6 | SPR-02 (strips on m9l2/l3), SPR-04 | Deep | Gap: no worked example of cost-cap code (SPR-02 improve-item covers it) |
| m10 | MOD-10 Agent Evaluation (m10l1 evals as tests, m10l2 error analysis) | m6 | SPR-07 (m10l2 strip); eval discipline reused in SPR-02/04 | Deep | Gap: no LLM-as-judge worked example |
| m11 | MOD-11 Knowledge Graphs & User-Owned Data (m11l1 triples/provenance, m11l2 retrieval+ownership) | m4 | SPR-05 (m11l1 strip), SPR-06 (m11l2 strip) | Deep | Overlaps m4 deliberately (see above) |
| m12 | MOD-12 Personal Agent Runtimes (m12l1 anatomy, m12l2 permissions/sandboxing) | m2, m4 | SPR-08 (strips on both lessons) | Solid | **Gap: Hermes/OpenClaw covered conceptually only, no concrete walkthroughs — top NEXT_PHASE item** |
| m13 | MOD-13 Integrations: Email, Calendar & APIs (m13l1 personal-data discipline, m13l2 orchestration) | m2, m6 | SPR-09 (m13l1 strip), SPR-10, SPR-11 (m13l2 strip) | Deep | Gap: OAuth is described, never walked through step-by-step |
| m14 | MOD-14 Open-Source Operator (m14l1 pick/reproduce, m14l2 minimal fix + PR) | m1, m6 | SPR-14 (m14l2 strip) | Solid | none noted |

## Known structural facts

- **Prerequisites are prose + sprint `prereqs` arrays**; there is no enforced gating — any page is
  reachable anytime (deliberate).
- Original modules were **not modified** during the extension except that module pages now render
  an auto-computed "Apply it" sprint strip; lesson bodies gained nothing except the data-driven
  NEXT-strip (rendered by `app.js`, keyed by `LESSON_SPRINTS` in `sprints.js`).
- **Known overlap requiring reconstruction** (the next phase's core task): the stages read as
  "original 1–8 then appended 9–14," so MOD-07/08 (ship/earn) sit *before* the engineering-depth
  modules that logically precede shipping ambitious things. One canonical path needs to interleave
  them (see `NEXT_PHASE.md`).
- Home page groups nothing by stage yet — module grid is flat, in array order.
