# CURRENT PROJECT AUDIT — Shipping Sprints before Phase 2 deepening (2026-07-11)

All 14 sprints in `sprints.js` already carry the full 12-section template (target, time budget,
MUV, architecture, starter, 5 milestones + checkpoints, tests, ship, understand, improve,
pattern). The mission's "projects are too abstract" critique applies here as **missing
metadata, missing troubleshooting, missing verified resources, and untested commands** — not
missing structure. Audit + deepening action per sprint:

| Code / id | Concreteness before | Gaps found | Deepening action (Phase 2) |
|---|---|---|---|
| SPR-01 `ai-tool` | Full guide; Vercel steps unverified | No troubleshooting; no resources; no difficulty/cost/OS metadata | Add meta + troubleshoot + verified resources (flagship) |
| SPR-02 `coding-loop` | Full guide; SDK wiring left open | Same + Node version assumption unstated | Add meta + troubleshoot + resources (flagship) |
| SPR-03 `onboarding-agent` | Strongest as-written; complete agent file embedded | Same | Add meta + troubleshoot + resources |
| SPR-04 `agent-team` | Full guide | /cost-based measurement fragile | Add meta + troubleshoot + resources |
| SPR-05 `knowledge-graph` | Full guide; canvas layout risky | Needs SVG-list fallback note in troubleshooting | Add meta + troubleshoot (incl. fallback) + resources (flagship) |
| SPR-06 `memory-vault` | Full guide; Node 22+ `node:sqlite` | Version check should be a troubleshoot entry | Add meta + troubleshoot + resources (flagship) |
| SPR-07 `tiny-model` | Full guide; gradient-descent step risky | Riskiest learner step needs troubleshoot | Add meta + troubleshoot + resources |
| SPR-08 `personal-runtime` | Adapter interface only — Hermes/OpenClaw adapters were vapor | This was the biggest abstractness offender | Add meta + troubleshoot + resources; Stage 5 modules (m19–m21) + 4 new persistent sprints now provide the REAL Hermes/OpenClaw builds; SPR-08 reframed as the build-your-own-runtime path |
| SPR-09 `inbox-intel` | Full guide, mock mailbox | Real Gmail/OAuth path still descriptive only (recorded gap) | Add meta + troubleshoot + resources (flagship) |
| SPR-10 `day-planner` | Full guide, mock providers | Timezone deferred (fine, labeled) | Add meta + troubleshoot + resources |
| SPR-11 `api-manager` | Full guide | Suggested free APIs unverified | Verify frankfurter/open-meteo in resources; troubleshoot |
| SPR-12 `research-video` | Full guide; Remotion real dep | Version drift risk | Add meta + troubleshoot + resources |
| SPR-13 `site-3d` | Full guide | Three.js import-map unpinned | Pin advice in troubleshoot; resources |
| SPR-14 `oss-contribution` | Full guide | Depends on `gh` CLI + issue availability | Add meta + troubleshoot + resources |

## New sprints added in Phase 2 (15)

| Code / id | Stage | Outcome |
|---|---|---|
| SPR-15 `ai-landing` | 1 | AI-designed product landing page, deployed, with design tokens + before/after |
| SPR-16 `ui-rescue` | 1 | Deliberately inconsistent starter UI → audited, rule-driven, consistent product |
| SPR-17 `local-utility` | 2 | Private local document summarizer/extractor on Ollama with latency + cloud comparison |
| SPR-18 `model-router` | 2 | Local model router (classify/generate/embed/code) across small models |
| SPR-19 `doc-search` | 4 | Local document search: embeddings + vector retrieval + grounded answers, fully offline |
| SPR-20 `hermes-cli` | 5 | Working Hermes install, one profile, one custom skill, project context, visible trace |
| SPR-21 `hermes-briefing` | 5 | Persistent daily-briefing agent on Hermes cron + gateway, logged, disable-able |
| SPR-22 `openclaw-assistant` | 5 | Safe OpenClaw personal assistant: one workspace/agent/channel, read-only skill, approvals |
| SPR-23 `openclaw-workflow` | 5 | Scheduled OpenClaw personal workflow (morning brief) with state, logs, stop control |
| SPR-24 `agent-server` | 6 | Personal agent server on VPS/spare box: boot-persistent, Tailscale-reachable, logged, backed up |
| SPR-25 `model-gateway` | 6 | Private remote local-model gateway over Tailscale (never public/unauthenticated) |
| SPR-26 `local-jarvis` | 7 | Local voice assistant: local STT → Ollama → 2+ safe tools → local TTS, transcript, kill switch |
| SPR-27 `dictation` | 7 | Offline push-to-talk dictation to clipboard (whisper-class local model) |
| SPR-28 `own-voice` | 7 | Authorized personal voice model (own recordings only) + persona controls, consent + deletion docs |
| SPR-29 `voice-cs` | 7 | Browser voice customer-service agent, KB-grounded, escalating, AI-disclosing; phone path documented |

## Honest caveats carried forward

- Sprint instructions are design-reviewed, not end-to-end executed by a human learner this
  session. Time budgets are estimates validated against setup burden, not stopwatch runs.
- Agent-scaffolded starters (D7) remain the starter mechanism; troubleshooting sections now
  cover the top scaffold failure modes.
- Sprints marked MOCK need no credentials; real-data paths are labeled and approval-gated.
