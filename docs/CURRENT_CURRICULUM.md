# CURRENT CURRICULUM — canonical path (post Phase 3, 2026-07-14)

One route, ten stages, 26 modules / 65 lessons. Order is defined by `STAGES` in `data.js`
and rendered everywhere (nav, home, prev/next). Module codes are **stable labels, not
sequence numbers** (kept so in-prose references like "MOD-09" stay valid). Migration
rationale: `docs/module-migration-map.md`. Every lesson: BRIEF → BUILD → PROOF → RESOURCES;
Phase 2 lessons additionally carry PRACTICE DRILL + KNOWLEDGE CHECK callouts, security
callouts, and troubleshooting tables; local-AI lessons carry hardware-pathway tables.

| Stage | Modules (order) | Notes |
|---|---|---|
| 0 Orientation & First Ship | m7 (rewritten: +m7l0 orientation) | Prereqs: none. First ship = SPR-01 |
| 1 Design & Ship Apps with AI | m15, m25, m16 | m25 (Phase 3): spec-driven development — the platform's own method, taught |
| 2 Local Models & Ollama | m17, m18 | NEW: fundamentals + selection/APIs/hybrid; hardware pathways |
| 3 Agent Foundations & Loop Engineering | m1, m2, m6, m9, m5, m10, m3(OPT) | Original agent content, canonical order |
| 4 Data, Memory & Knowledge Graphs | m4, m11, m26(OPT) | m26 (Phase 3): LangChain/LangGraph/LlamaIndex mapped onto m9 + SPR-19 primitives |
| 5 Persistent Agents | m19, m12, m20, m21 | NEW m19 concepts, m20 Hermes, m21 OpenClaw+comparison; m12 hands off to them |
| 6 VPS & Remote Infrastructure | m22 | NEW: VPS, SSH/Tailscale, systemd/Caddy/secrets |
| 7 Voice Systems | m23, m24 | NEW: pipeline/STT/TTS+consent; real-time & CS |
| 8 Personal Integrations | m13 | Moved after persistence + security foundations |
| 9 Advanced Building & Earning | m8, m14(OPT) | Monetization, OSS |

Module metadata now includes `prereqs` (rendered as chips), `timeEst`, and `optional`.
Prereqs remain advisory — no hard gating (deliberate).

## Depth status (honest)

- **All 10 new modules (m15–m24):** full contract depth — drills, knowledge checks,
  troubleshooting, security callouts; Hermes/OpenClaw/Ollama facts verified against live
  docs 2026-07-11 (commands quoted only where verified; fast-moving install steps deferred
  to live READMEs by design).
- **Original modules (m1–m14):** content preserved; m7 rewritten as orientation; m4/m11/m12
  received bridge/hand-off edits; the rest byte-identical apart from metadata. They predate
  the KNOWLEDGE CHECK convention — PROOF checklists serve that role (recorded gap, not
  hidden).
- Phase 3 closed the recorded gaps: m13l1 now carries the step-by-step OAuth walkthrough,
  m10l1 a worked LLM-as-judge example, m9l2 a worked cost-cap loop. Every legacy lesson
  (m1–m14) now carries PRACTICE DRILL + KNOWLEDGE CHECK (item B, reviewed drafts).

## Overlaps (resolved by ordering + bridges, none deleted)

m4↔m11 (memory v1→v2, adjacent) · m2↔m12 (skills bridge, explicit) · m12↔m19/20/21
(DIY vs products, sequenced) · m5↔m17 (cloud vs local cost, cross-referenced) ·
m15↔m2l1 (CLAUDE.md referenced, not re-taught). Full report:
`docs/module-overlap-report.md`.

## Labs

LAB-B calc, LAB-C timer, LAB-D pipeline unchanged. LAB-A sim **retired**: removed from
nav/home, route still renders with a deprecation note → SPR-04.
