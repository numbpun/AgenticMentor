# Project Prioritization

Scoring each candidate sprint on the quality filter (1–5 each): 3-hour feasible · recognizable
problem · usable after · reusable pattern · setup simplifiable · mockable deps · testable ·
demonstrable · fits site · distinct from existing.

| Sprint | Score /50 | Notes / risk |
|---|---|---|
| SPR-01 Ship an AI Tool | 48 | Flagship. Pure extension of MOD-07 with an AI core. |
| SPR-02 Self-Repairing Coding Loop | 46 | Controlled tiny repo keeps it 3-hour-safe. |
| SPR-03 Repo Onboarding Agent | 46 | Zero external deps; instantly useful on user's own repos. |
| SPR-09 Inbox Intelligence | 45 | Mock mailbox ships in-session; OAuth is LATER. Injection education built in. |
| SPR-06 Memory Vault | 45 | localStorage/SQLite; export+delete controls teach ownership. |
| SPR-05 Personal Knowledge Graph | 44 | Extraction quality varies; mitigated by provided schema + mock notes. |
| SPR-11 Calculator & API Manager | 44 | Deterministic core = easy tests; free APIs mockable. |
| SPR-10 Context-Aware Day Planner | 43 | Needs approval-gate UI; all providers mocked. |
| SPR-04 Agent Project Team | 42 | Token cost flagged; capped scope (one tiny feature) keeps budget sane. |
| SPR-07 Train a Tiny Classifier | 42 | Local, no GPU: centroid/logistic baseline first, hosted fine-tune as LATER. |
| SPR-13 Interactive 3D Site | 42 | Already half-taught in m8l2; sprint adds structure + perf/mobile gates. |
| SPR-14 OSS Contribution | 40 | Timebox risk on issue selection; mitigated by "docs/test-gap counts" rule. Human review gate before submission. |
| SPR-12 Research-to-Video | 39 | Rendering time risk; caps at 60–90s video, script+scenes are the core. |
| SPR-08 Personal Agent Runtime | 38 | Framework churn risk (Hermes/OpenClaw); provider-neutral adapter + mock runtime is the MUST. |

**All ≥ 38/50 — all proceed.** Order of authoring/implementation follows the mission's phases:
foundational (01,02,03,05,06,07) → integrations (09,10,11,08) → advanced/creative (04,12,13,14).

## Rejected candidates

- "Prompt playground" lab — decorative, no kept artifact.
- "Fine-tune an LLM end-to-end" — not honest at 3 hours; folded into SPR-07 as LATER.
- "Full Gmail OAuth integration" as MUST — config-heavy; demoted to LATER of SPR-09.
- "Agent marketplace" — duplicates MOD-08, mostly theory.
