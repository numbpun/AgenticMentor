# MODULE MIGRATION MAP — one canonical learning path (Phase 2, 2026-07-11)

Format: `Current module → New canonical position → Action taken → Reason`.
**Module ids, lesson ids, and display codes are stable** (localStorage keys `m1l1`-style and
in-prose references like "MOD-09" keep working). Position in the path is now defined by the
`STAGES` structure in `data.js` — codes are stable labels, not sequence numbers. All old
routes resolve unchanged.

## The canonical path (STAGES)

| Stage | Name | Modules (in order) | Sprints |
|---|---|---|---|
| 0 | Orientation & First Ship | m7 | SPR-01 ai-tool |
| 1 | Design & Ship Apps with AI | m15, m16 | SPR-15 ai-landing, SPR-16 ui-rescue |
| 2 | Local Models & Ollama | m17, m18 | SPR-17 local-utility, SPR-18 model-router |
| 3 | Agent Foundations & Loop Engineering | m1, m2, m6, m9, m5, m10, m3 (optional) | SPR-02 coding-loop, SPR-03 onboarding-agent, SPR-04 agent-team |
| 4 | Data, Memory & Knowledge Graphs | m4, m11 | SPR-19 doc-search, SPR-06 memory-vault, SPR-05 knowledge-graph |
| 5 | Persistent Agents (Hermes & OpenClaw) | m19, m12, m20, m21 | SPR-08 personal-runtime, SPR-20 hermes-cli, SPR-21 hermes-briefing, SPR-22 openclaw-assistant, SPR-23 openclaw-workflow |
| 6 | VPS & Remote Infrastructure | m22 | SPR-24 agent-server, SPR-25 model-gateway |
| 7 | Voice Systems | m23, m24 | SPR-26 local-jarvis, SPR-27 dictation, SPR-28 own-voice, SPR-29 voice-cs |
| 8 | Personal Integrations | m13 | SPR-09 inbox-intel, SPR-10 day-planner, SPR-11 api-manager |
| 9 | Advanced Building & Earning | m8, m14 (optional) | SPR-12 research-video, SPR-13 site-3d, SPR-07 tiny-model, SPR-14 oss-contribution |

This realizes the mission progression: rapid shipping → AI website building → local models →
agents → memory → persistent agents → Hermes/OpenClaw → VPS → voice → personal integrations
→ advanced systems.

## Per-module migration

| Current | New canonical position | Action | Reason |
|---|---|---|---|
| m7 Ship in 3 Hours (was Stage-2-of-2, prereqs m1–m6) | Stage 0, first module | **Rewrite (partial) + Move + Convert to entry point**: new lesson m7l0 "Start here" (platform use, project selection, MUV scoping, local-vs-cloud); prereqs dropped | The product promise is rapid shipping; orientation must come first and require nothing |
| m1 Agent Fundamentals | Stage 3, #1 | Move | Agents now follow rapid-ship + design + local-model foundations, per mission path |
| m2 Create Your Own Agents | Stage 3, #2 | Move | Follows m1 as before |
| m6 Anti-Hallucination | Stage 3, #3 | Move | Verification precedes loop engineering |
| m9 Loop Engineering | Stage 3, #4 | Move (out of appendix) | Was appended after m8; belongs directly with agent foundations |
| m5 Token Economy | Stage 3, #5 | Move | Cost control is a loop-engineering concern |
| m10 Agent Evaluation | Stage 3, #6 | Move (out of appendix) | Eval closes the reliability trio (ground → loop → measure) |
| m3 Parallel Orchestration | Stage 3, #7 | Move + Convert to optional branch | Multi-agent is not on the critical path for beginners; SPR-04 remains its apply-point |
| m4 Memory & Context | Stage 4, #1 | Move | Memory foundations open the data stage |
| m11 Knowledge Graphs & User-Owned Data | Stage 4, #2 | Move (out of appendix) + bridge text | v2 of m4's memory system; adjacency resolves the overlap |
| m12 Personal Agent Runtimes | Stage 5, #2 | Move + Expand context | Now between persistence concepts (m19) and products (m20/m21); Hermes/OpenClaw hand-offs added |
| m13 Integrations | Stage 8 | Move | Mission places personal-data integrations after persistent agents + security foundations |
| m8 Monetization Playbooks | Stage 9, #1 | Move | Earn plays best once the learner can build everything referenced |
| m14 Open-Source Operator | Stage 9, #2 | Move + Convert to optional | Valuable but not on the critical path |

## New modules (added, not migrated)

| ID | Title | Stage | Owner during authoring |
|---|---|---|---|
| m15 | AI-Assisted Product Design | 1 | design agent |
| m16 | AI App Builders (v0 / Lovable / Bolt) | 1 | design agent |
| m17 | Local Models & Ollama Fundamentals | 2 | local-AI agent |
| m18 | Choosing & Using Local Models | 2 | local-AI agent |
| m19 | Persistent Agents | 5 | persistent-agent agent |
| m20 | Hermes Agent | 5 | persistent-agent agent |
| m21 | OpenClaw (+ comparison) | 5 | persistent-agent agent |
| m22 | VPS & Secure Remote Access | 6 | infrastructure agent |
| m23 | Voice AI & Local Voice | 7 | voice agent |
| m24 | Real-Time Voice & Customer Service | 7 | voice agent |

## Labs

| Current | Action | Reason |
|---|---|---|
| LAB-A sim | **Deprecate preserving route** — removed from nav/home; page shows deprecation note → SPR-04 | Watch-only illustration superseded by a real build |
| LAB-B calc / LAB-C timer / LAB-D pipeline | Keep | Working utilities tied to m5 / m7+sprints / m8 |

## Route & state compatibility

- All `#/mod/:id`, `#/lesson/:modId/:lessonId`, `#/sprint/:id`, `#/lab/:id` routes unchanged.
- New routes: `#/sprints` (sprint index by stage), `#/resources` (registry).
- localStorage keys and id formats untouched; readiness denominator grows (lessons + sprints
  added) — same accepted behavior as D10.
- Content files: `data.js` (m1–m14 + STAGES) then `resources.js`, `sprints.js`,
  `mod-design.js`, `mod-local.js`, `mod-persistent.js`, `mod-infra.js`, `mod-voice.js`,
  `labs.js`, `app.js`. New modules/sprints push into the same `MODULES`/`SPRINTS` arrays;
  **render order everywhere comes from `STAGES`, never from array order.**
