# NEXT PHASE — Curriculum Reconstruction & Deepening

Recorded 2026-07-11 at tag `pre-curriculum-reconstruction`. **STATUS UPDATE (later same
day): items 1, 3, 4, 5, and 6 are DONE; item 2 partially (troubleshooting/resources/meta
added to all sprints; end-to-end human execution + stopwatch timeboxing still open); item
7 done for new content (drills + troubleshoot everywhere), PROOF-only in legacy lessons.**
See docs/module-migration-map.md and the Phase 2 decisions D13–D18. Preserve the design system, the 2–3-hour
promise, the Shipping Sprint template, and the security posture (`DECISIONS.md`) throughout.

**MERGE NOTE (2026-07-13):** this branch is Phase 2 plus the software fixes from a parallel
session (404 page, keyboard-accessible checkboxes, collapsible nav stage groups, z-index
tokens, labs.js pricing prose fix) — see D19. Remaining open work: item 2's human end-to-end
sprint execution with stopwatch timings, legacy-lesson exercise upgrades (item 7), and a full
accessibility audit.

## 1. Reconstruct old + new modules into ONE canonical learning path
The core structural task (D4). Today's order is "original MOD-01–08, appended MOD-09–14," which
puts the ship/earn capstones mid-list. Reconstruction should produce a single coherent progression
(e.g. Foundations → Engineering Depth → Integrations → Ship & Earn → Specializations), reflected in:
module ordering/renumbering or explicit stage grouping in nav + home, prerequisites made
navigable, deduplicated overlaps (m4↔m11 memory, m2↔m12 skills), and LAB-A's fate decided.
Constraint: existing users' localStorage ids (`m1l1`-style) should keep working or be migrated
deliberately.

## 2. Deepen every flagship project
Execute each sprint end to end; fix instructions where they break; record real completion times
against the published budgets; add troubleshooting blocks ("if the scaffold produces X, do Y");
consider shipping tested starter files where agent-scaffolding proves too fragile
(revisits D7 with evidence). Flagships first: SPR-01, 02, 06, 09.

## 3. Verified resource registry
Add verified GitHub repositories, documentation, and tutorials to every module AND sprint
(sprints currently have none). Every link checked (HTTP + skim), dated, and recorded in
`RESOURCE_REGISTRY_STATUS.md`. No invented URLs (D9 stands).

## 4. Substantial Hermes Agent and OpenClaw coverage
Replace the conceptual-only treatment (D9) with: what each actually is, verified links/repos,
install + first-agent walkthroughs, how each maps onto the SPR-08 adapter interface
(implement at least one real adapter), and an honest comparison against the DIY runtime.

## 5. Persistent-agent modules
Expand MOD-12 beyond anatomy/permissions: scheduling patterns, channels (chat/email front-ends),
long-running memory hygiene, monitoring/alerting on unattended agents, cost control over weeks.

## 6. New topic tracks to add (each needs modules and/or sprints through the quality filter)
- **AI-assisted website design** — beyond 3D: full design workflows with agents (brief → moodboard → build → polish).
- **Ollama and local models** — install, model selection, quantization basics, when local beats API; wire a local model into existing sprints (SPR-07's cascade, SPR-09's classifier).
- **Local "Jarvis"** — always-on local assistant combining runtime (SPR-08), local models, and voice.
- **Offline dictation** — local speech-to-text (e.g. Whisper-class models), wired into daily workflows.
- **Local voice systems** — TTS/STT pipelines, wake words, latency budgets.
- **VPS and remote infrastructure** — renting a box, hardening basics, deploying agents/runtimes off-laptop, cost math.
- **Browser customer-service agents** — website chat agents grounded on business data, with escalation and injection defenses.
- **Telephony customer-service agents** — voice-call agents (STT→agent→TTS), telephony providers, compliance and consent basics.

All must obey: 2–3 hour sprints, mock-first where services cost money, approval gates on
anything outward-facing, clearly labeled simulations.

## 7. More hands-on exercises and troubleshooting
Per lesson: at least one additional exercise beyond the BUILD. Per sprint: a troubleshooting
section (top 3–5 real failure modes with fixes). Consider a shared "when agents go wrong"
diagnostic page.

## Suggested order of attack
1. Reconstruction (item 1) — everything else lands into the new structure.
2. Resource registry + link verification (item 3) — cheap, unblocks 4.
3. Flagship deepening (item 2) — establishes the tested-project bar.
4. Hermes/OpenClaw + persistent agents (items 4–5).
5. New tracks (item 6), prioritized by the existing quality filter (`project-prioritization.md`).
6. Exercises/troubleshooting rolls in continuously with each touched unit.

## Do-not list (carry-over constraints)
No redesign, no framework, no dependencies without asking the user, no unverified links, no
auto-send/apply/publish/submit anywhere, bump `?v=N` on every JS/CSS change.
