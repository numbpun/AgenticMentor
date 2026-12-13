# FULL MODULE AUDIT — Phase 2 reconstruction (2026-07-11)

Audit of every module in `data.js` (`MODULES`, 14 entries) prior to reconstruction.
Columns: origin (ORIG = pre-extension, NEW = added in the 14-sprint extension), route,
concepts, implied prereqs, connected sprints, overlap, gaps, depth, exercises, usefulness,
and the **action taken in this reconstruction** (see `module-migration-map.md` for the
target position).

Legend for depth — **Deep**: tables, callouts, complete copy-paste builds; **Solid**:
complete but leaner. All lessons follow BRIEF → BUILD → PROOF → RESOURCES; every lesson has
exactly one hands-on BUILD plus a PROOF checklist (its knowledge check).

| ID | Title | Origin | Route | Concepts taught | Implied prereqs | Sprints | Overlap | Missing knowledge | Depth | Usefulness | ACTION |
|---|---|---|---|---|---|---|---|---|---|---|---|
| m1 | Agent Fundamentals | ORIG | #/mod/m1 | Agent anatomy, loop, workflows-vs-agents, 4-part briefing, plan mode | none | SPR-01/02/14 | none | Tool-use mechanics beyond Claude Code | Deep | High — canonical entry to agents | **Keep + Move** to Stage 3 (Agent Foundations); no longer the global entry point |
| m2 | Create Your Own Agents | ORIG | #/mod/m2 | CLAUDE.md, subagents, skills | m1 | SPR-03, SPR-11 | m12 (skills-as-primitive — intentional bridge) | v0/Lovable-class builders; design briefs | Deep | High | **Keep + Move** to Stage 3, after m1 |
| m3 | Parallel Orchestration | ORIG | #/mod/m3 | Orchestrator-worker, worktrees, tracking | m1, m2 | SPR-04 | LAB-A illustrates m3l1 (lab retired from nav) | Multi-agent evaluation | Deep | Medium-high; not needed by beginners | **Keep + Move + Convert to optional branch** of Stage 3 |
| m4 | Memory & Context | ORIG | #/mod/m4 | RAM/disk model, markdown memory system | m1 | SPR-05, SPR-06 | m11 (markdown memory v1 → structured store v2) | Embeddings, vector retrieval | Deep | High | **Keep + Move** to Stage 4 head; add explicit v1→v2 bridge text to m11 |
| m5 | Token Economy | ORIG | #/mod/m5 | Pricing, caching, frugal protocol | m1 | LAB-B | none | Local-model cost tradeoff (now covered in Stage 2) | Deep | High | **Keep + Move** to Stage 3 (cost control belongs with loop engineering) |
| m6 | Anti-Hallucination Protocol | ORIG | #/mod/m6 | Grounding, verifier pattern | m1 | SPR-02 | none | none | Deep | High — used by every sprint TEST phase | **Keep + Move** to Stage 3, directly after m2 |
| m7 | Ship in 3 Hours | ORIG | #/mod/m7 | T-minus playbook, deploy+announce | m1–m6 (stated) | SPR-01 | SPR-01 is guided version of its capstone | How to use the platform itself; project selection; local-vs-cloud choice | Deep | Very high — this is the product promise | **Rewrite + Move to Stage 0** as the orientation module; new first lesson (start-here / scoping / path usage); prereqs dropped to none |
| m8 | Monetization Playbooks | ORIG | #/mod/m8 | Monetization map, 3D sites, video, MCP+client | m7 | SPR-11/12/13, LAB-D | m8l2/l3 teach business side of SPR-13/12 builds | none | Deep | High for the earn goal | **Keep + Move** to Stage 9 (Advanced & Earn) |
| m9 | Loop Engineering | NEW | #/mod/m9 | Agent loop, budgets, escalation, observability | m1, m6 | SPR-02, SPR-04 | none | Worked cost-cap example (SPR-02 improve item) | Deep | High | **Keep + Move** into Stage 3 canonical sequence (was appendix) |
| m10 | Agent Evaluation | NEW | #/mod/m10 | Evals as tests, error analysis | m6 | SPR-07 | none | LLM-as-judge worked example | Deep | High | **Keep + Move** into Stage 3 |
| m11 | Knowledge Graphs & User-Owned Data | NEW | #/mod/m11 | Triples, provenance, retrieval, ownership | m4 | SPR-05, SPR-06 | m4 (deliberate v1→v2) | Hybrid graph+vector QA; local embeddings (Stage 2/4 now cover) | Deep | High | **Keep + Move** to Stage 4 after m4; overlap resolved by explicit bridge framing |
| m12 | Personal Agent Runtimes | NEW | #/mod/m12 | Runtime anatomy, permissions, sandboxing | m2, m4 | SPR-08 | m2 (skills — bridge); previously carried the ONLY Hermes/OpenClaw mention (conceptual, no links) | Hermes/OpenClaw concrete coverage; scheduling; messaging; recovery; observability | Solid | High but incomplete | **Keep + Move + Expand context**: sits in Stage 5 between new m19 (persistent-agent concepts) and new m20/m21 (Hermes, OpenClaw); lesson text updated to hand off to the new modules |
| m13 | Integrations: Email, Calendar & APIs | NEW | #/mod/m13 | Personal-data discipline, injection defense, orchestration | m2, m6 | SPR-09/10/11 | none | Step-by-step OAuth walkthrough (still a gap — recorded) | Deep | High | **Keep + Move** to Stage 8 (after persistent agents + security foundations, per mission) |
| m14 | Open-Source Operator | NEW | #/mod/m14 | Repro, minimal fix, PR discipline | m1, m6 | SPR-14 | none | none | Solid | Medium-high | **Keep + Move + Convert to optional** in Stage 9 |

## Modules missing entirely (added in this reconstruction)

| New ID | Title | Fills mission requirement |
|---|---|---|
| m15 | AI-Assisted Product Design (Claude Code workflow) | AI-assisted website/app design; building websites with Claude Code |
| m16 | AI App Builders (v0 / Lovable / Bolt) | Builder tools comparison; prototype-vs-product tradeoffs |
| m17 | Local Models & Ollama Fundamentals | Ollama, local-model fundamentals, hardware pathways |
| m18 | Choosing & Using Local Models | Model selection, local APIs, structured output, embeddings, local-vs-cloud |
| m19 | Persistent Agents | What persistence is, why/why not, conversion practice |
| m20 | Hermes Agent | Full Hermes sequence (CLI, skills, memory, profiles, gateway, cron, messaging) |
| m21 | OpenClaw | OpenClaw sequence + honest Hermes/OpenClaw/custom comparison |
| m22 | VPS & Secure Remote Access | VPS, SSH/Tailscale, serving apps, secrets, backups |
| m23 | Voice AI & Local Voice | Voice pipeline, local STT/dictation, local TTS, voice consent/personas |
| m24 | Real-Time Voice & Customer Service | WebRTC/telephony, Pipecat/LiveKit, CS agents, disclosure |

## Labs (ops tools)

| Lab | Status | Action |
|---|---|---|
| LAB-A Orchestration Simulator | Watch-only illustration, superseded by SPR-04 | **Deprecate**: removed from nav/home; route `#/lab/sim` still renders with a deprecation note pointing to SPR-04 |
| LAB-B Token Calculator | Working utility (m5) | Keep |
| LAB-C Ship Timer | Working utility (m7 + all sprints) | Keep |
| LAB-D Venture Pipeline | Working kanban (m8) | Keep |

## Cross-cutting gaps found (addressed structurally)

1. No stage grouping anywhere in UI — nav and home were flat lists in array order. → STAGES.
2. No prerequisite navigation — prereqs existed only in prose and sprint arrays. → module `prereqs` chips + position strip.
3. No sprint-level resources, difficulty, cost, OS, or hardware metadata. → sprint `meta` + `resources` + `troubleshoot` fields.
4. No central resource registry. → `resources.js` + `#/resources` page.
5. 29 sprints would overwhelm the nav rail. → `#/sprints` index page grouped by stage; rail shows stages.
