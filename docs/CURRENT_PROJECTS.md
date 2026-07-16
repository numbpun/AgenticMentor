# CURRENT PROJECTS — Shipping Sprint inventory (post Phase 3, 2026-07-14)

29 sprints, all on the full template (target, time budget, MUV, architecture-with-rationale
+ default stack + alternative, agent-scaffold starter + repo plan, 5–8 milestones with
commands/expected-output/checkpoints, tests incl. failure/recovery, **troubleshoot table**,
ship step, understand, improve, pattern, **verified resources with official flags +
checked dates**, **meta chips**: difficulty / cost / LOCAL-CLOUD-HYBRID / OS / hardware).
Phase 3 added to every sprint: a **SPEC** (numbered pass/fail criteria derived from MUV
MUST + tests + milestone checks; security properties are their own lines) and an
**EVALUATE WHAT YOU SHIPPED** section whose checks walk the spec — backed by a MARK AS
VERIFIED control writing `sprintId:verified` (distinct from self-attested `:shipped`, D23).
Golden-path sprints carry a **compound** "build on your last artifact" callout (D21).
Rendered by `renderSprint()`; indexed by stage at `#/sprints`.

## Legacy sprints SPR-01..14 (deepened this phase)

All 14 gained meta + troubleshoot + resources. Content otherwise untouched except SPR-08's
pointer to the new real runtimes. Known per-sprint risks now live in each troubleshoot
table (Node 22+ for SPR-06, canvas fallback for SPR-05, /cost fallback for SPR-04, mock
fallback for SPR-11's public APIs, etc.). The broken pricing URL (m5/m11) was found and
fixed during link verification.

## New sprints (Phase 2)

| Code / id | Stage | Outcome | Mock? | Meta |
|---|---|---|---|---|
| SPR-15 ai-landing | 1 | AI-designed landing page, deployed, tokens + before/after | no | BEG/FREE/CLOUD |
| SPR-16 ui-rescue | 1 | Inconsistent starter UI → audited, rule-driven product | no | BEG/FREE/CLOUD |
| SPR-17 local-utility | 2 | Private doc summarizer/extractor on Ollama, latency-measured | no | INT/FREE/LOCAL |
| SPR-18 model-router | 2 | Task-classifying local model router with tuned routing table | no | INT/FREE/LOCAL |
| SPR-19 doc-search | 4 | Offline semantic search + grounded cited answers over own notes | no | INT/FREE/LOCAL |
| SPR-20 hermes-cli | 5 | Hermes install + isolated profile + tested custom skill + trace audit | no | INT/HYBRID |
| SPR-21 hermes-briefing | 5 | Cron daily briefing: fresh-session prompt, audit files, kill switch | yes | INT/HYBRID |
| SPR-22 openclaw-assistant | 5 | Fenced OpenClaw assistant: 1 channel, allowlist, approvals, revocation drill | no | INT/HYBRID |
| SPR-23 openclaw-workflow | 5 | Scheduled workflow w/ explicit state, sentinel failures, security review | yes | INT/HYBRID |
| SPR-24 agent-server | 6 | Tailnet-only VPS/spare-box server: systemd, secrets, backups, reboot-proof | no | INT/VPS $5 |
| SPR-25 model-gateway | 6 | Ollama served over tailnet only, not-public proof, latency measured | no | INT/FREE/LOCAL |
| SPR-26 local-jarvis | 7 | Push-to-talk local voice assistant: STT→Ollama→2 safe tools→TTS | no | ADV/FREE/LOCAL |
| SPR-27 dictation | 7 | Offline push-to-talk dictation → clipboard, no audio stored | no | INT/FREE/LOCAL |
| SPR-28 own-voice | 7 | Authorized personal voice (own recordings), consent + tested deletion | no | ADV/FREE/LOCAL/GPU |
| SPR-29 voice-cs | 7 | Browser voice CS agent: disclose/ground/escalate/log; phone documented | yes | ADV/HYBRID |

## Cross-linking

34 lesson→sprint strips (`LESSON_SPRINTS`); module pages list sprints by `prereqs`; sprint
pages show stage, meta chips, prereq links, and next-sprint in canonical order.

## Shared caveats (honest)

- Sprints are guided builds; starters remain agent-scaffold prompts (D7). Instructions are
  design-reviewed and fact-verified where external tools are involved, but **not executed
  end-to-end by a human learner this phase** — time budgets are estimates. Timebox
  validation by real runs remains open work.
- Hermes/OpenClaw sprints quote only commands verified against official docs 2026-07-11;
  install one-liners deliberately defer to the live READMEs (fast-moving projects).
- Mission scope consciously trimmed: Hermes sprints 3/5 and OpenClaw sprints 2/3 from the
  Phase 2 brief are folded into SPR-20..23 as NICE/IMPROVE items rather than standalone
  sprints (multi-profile, skill-learning-with-tests, multi-agent isolation, read-only ops
  agent) — recorded here so nobody mistakes it for accidental omission.
