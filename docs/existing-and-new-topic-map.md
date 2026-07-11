# Existing + New Topic Map

## The progression after extension

```
FOUNDATIONS (exists)                 ENGINEERING DEPTH (new)              SHIP & EARN (exists)
MOD-01 Fundamentals ─┐               MOD-09 Loop Engineering ─┐           MOD-07 Ship in 3 Hours
MOD-02 Own Agents   ─┤               MOD-10 Agent Evaluation  ─┤           MOD-08 Monetization ★
MOD-03 Orchestration─┼──────────────▶MOD-11 Knowledge & Data  ─┼──────────▶   ▲
MOD-04 Memory       ─┤               MOD-12 Agent Runtimes    ─┤               │
MOD-05 Tokens       ─┤               MOD-13 Integrations      ─┤   SPR-01…14 feed demo assets
MOD-06 Verification ─┘               MOD-14 Open-Source Op    ─┘   into the Venture Pipeline
```

## Mission tracks → where they live

| Mission track | Module home | Sprint | Prerequisites (existing) |
|---|---|---|---|
| 1. Rapid AI application development | MOD-07 (exists) | SPR-01 Ship an AI Tool | MOD-01, 02, 07 |
| 2. Loop Engineering | **MOD-09 (new)** | SPR-02 Self-Repairing Coding Loop | MOD-01, 06 |
| 3. Building custom agents | MOD-02 (exists) | SPR-03 Repo Onboarding Agent | MOD-02, 06 |
| 4. Multi-agent workflows | MOD-03 (exists) | SPR-04 Agent Project Team | MOD-03, 09, 10 |
| 5. Knowledge graphs | **MOD-11 (new)** | SPR-05 Personal Knowledge Graph | MOD-04, 11 |
| 6. Memory & user-owned databases | MOD-04 (exists) + MOD-11 | SPR-06 Memory Vault | MOD-04, 11 |
| 7. Small task-specific models | **MOD-10 lesson + sprint** | SPR-07 Train a Tiny Classifier | MOD-10 |
| 8. Personal agents (Hermes/OpenClaw) | **MOD-12 (new)** | SPR-08 Personal Agent Runtime | MOD-02, 12 |
| 9. Email automation | **MOD-13 (new)** | SPR-09 Inbox Intelligence | MOD-13, 06 |
| 10. Calendar/location/wearable | MOD-13 | SPR-10 Context-Aware Day Planner | MOD-13, SPR-09 pattern |
| 11. API & tool orchestration | MOD-13 | SPR-11 Calculator & API Manager | MOD-02, 13 |
| 12. Research-to-video | MOD-08 m8l3 (exists) | SPR-12 Research-to-Video Pipeline | MOD-06, 08 |
| 13. Interactive 3D websites | MOD-08 m8l2 (exists) | SPR-13 Interactive 3D Site | MOD-07, 08 |
| 14. Open-source engineering | **MOD-14 (new)** | SPR-14 First Meaningful OSS Contribution | MOD-01, 06 |

## Reused patterns across sprints

- **4-part briefing** (MOD-01) opens every sprint's build.
- **Builder→reviewer verification** (MOD-06) is every sprint's test phase.
- **Mock-first adapters** (SPR-09/10/11) share one `providers.js` adapter pattern.
- **Approval gate UI pattern** (SPR-08/09/10): propose → explain → human approves → apply.
- **Eval harness** (MOD-10 / SPR-02) reappears in SPR-04 (compare team vs solo) and SPR-07 (model eval).
- Every sprint ends with a Venture Pipeline card (MOD-08 identity).

## Duplication avoided

- 3D and video stay owned by MOD-08 lessons; sprints only add the guided build.
- Memory: MOD-04 = markdown memory for *operating* agents; MOD-11/SPR-06 = structured, queryable, user-owned storage for *applications*. Cross-linked, not overlapping.
- No new "prompting" or "agent basics" content — new modules assume MOD-01→06.
