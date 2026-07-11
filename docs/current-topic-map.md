# Current Topic Map (before extension)

All content lives in `data.js` (`MODULES`) and `labs.js` (`LabRenderers`).

## Modules

| Module | Lessons | Topics covered | Artifacts the user keeps |
|---|---|---|---|
| MOD-01 Agent Fundamentals | m1l1 what an agent is · m1l2 briefing an agent | agent = LLM+tools+loop; workflows vs agents; GOAL/CONTEXT/CONSTRAINTS/DONE briefing; plan-then-execute | Briefing template, first commanded mission |
| MOD-02 Create Your Own Agents | m2l1 CLAUDE.md · m2l2 subagents · m2l3 skills | memory hierarchy of CLAUDE.md; subagent file anatomy (frontmatter, tools, model); skills as SOPs | Global+project CLAUDE.md, code-reviewer + research-scout agents, ship-check skill |
| MOD-03 Parallel Orchestration | m3l1 orchestrator-worker · m3l2 git worktrees · m3l3 tracking | fan-out patterns; parallel vs sequential; worktrees; STATUS.md control tower | 3-agent fan-out, 2 parallel worktrees, STATUS.md |
| MOD-04 Memory & Context | m4l1 context=RAM files=disk · m4l2 memory system | context window mechanics; handoffs; facts-not-transcripts memory in notes/ | HANDOFF.md flow, notes/ memory protocol |
| MOD-05 Token Economy | m5l1 where money goes · m5l2 frugal protocol | pricing tiers; prompt caching; 5 cost habits | Down-routed task, token audit |
| MOD-06 Anti-Hallucination Protocol | m6l1 grounding · m6l2 verifier pattern | grounding rules; cite-or-admit; builder/reviewer adversarial loop; verification ladder | Grounding block in CLAUDE.md, full verify loop run |
| MOD-07 Ship in 3 Hours | m7l1 T-minus playbook · m7l2 deploy+announce | scope-cutting; static-first; phase clock; deploy (Vercel/Netlify/Pages); launch post | A LIVE product URL + launch post |
| MOD-08 Monetization Playbooks ★ | m8l1 map · m8l2 3D websites · m8l3 video · m8l4 MCP + first client | 5 revenue plays; pricing laws; Three.js pitch sites; Remotion/Manim; MCP connections; outreach protocol | Demo assets, pipeline board, 5 sent DMs |

## Labs

| Lab | Type | Tied to |
|---|---|---|
| LAB-A Orchestration Simulator | watch-only illustration | MOD-03 |
| LAB-B Token Calculator | utility | MOD-05 |
| LAB-C Ship Timer | utility | MOD-07 capstone |
| LAB-D Venture Pipeline | utility/tracker | MOD-07/08 |

## Coverage gaps vs the extension mission

Not covered anywhere today: loop engineering as a discipline; systematic agent evaluation;
knowledge graphs; user-owned databases / memory vaults beyond markdown notes; small task-specific
models; persistent personal agent runtimes (Hermes/OpenClaw); email automation; calendar/location/
wearable automation; API & tool orchestration as engineering; research-to-video pipelines
(m8l3 touches video as a business, not a workflow); guided open-source contribution; and — most
importantly — **guided 2–3 hour project pages** for any of it.
