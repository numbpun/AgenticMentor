# Rapid-Shipping Framework

The product principle every unit must satisfy: **usable result in 2–3 hours.**

## The nine questions (quality gate for any new unit)

1. What useful thing will the user build?
2. Why would someone use it?
3. What is the smallest version that works?
4. Can it be completed in 2–3 hours?
5. What is pre-built/templated/simplified?
6. What must the user understand before starting?
7. How will the user know it works?
8. How is it deployed/shared/reused?
9. What can they build next with the same pattern?

A sprint that can't answer all nine doesn't ship. (See `project-prioritization.md` for scores.)

## The sprint clock

Every sprint publishes a time budget totaling 120–180 min in the shape:

| Phase | Typical | Purpose |
|---|---|---|
| UNDERSTAND | 10 min | Problem + final demo + MUV |
| ARCHITECT | 15 min | Smallest suitable architecture, chosen out loud |
| SETUP | 15–20 min | Starter files, mock data, env — one command where possible |
| CORE BUILD | 50–70 min | Milestones, each observable |
| TEST | 15–20 min | Normal + edge + failure case |
| SHIP | 15–20 min | Deploy / run / install / export |
| EXTEND | 10 min | What's next with the same pattern |

## MUV discipline

Every sprint separates: **MUST** (the sprint), **NICE** (only after MUST works), **HARDENING**
(production concerns, listed honestly, out of scope), **LATER** (extensions). Users are told to
stop adding until MUST passes its tests.

## Starter assets policy

Boilerplate is the enemy of the 3-hour ship. Each sprint provides, in-page and copy-pasteable:
minimal file tree, a scaffold prompt for the user's agent (the site's native "starter repo"
mechanism — the agent generates the starter in minutes), mock data, and env templates. External
services are mocked by default with a clearly labeled `MOCK` adapter and a documented path to the
real integration.

## Checkpoints

5–7 per sprint, each an observable state ("app starts", "core input works", "failure case
handled", "deployed"). Rendered as clickable checkpoint items (same interaction as lesson proofs),
persisted per-sprint. Final checkpoint = SHIPPED, which marks the sprint complete in the readiness
meter.

## Verification (non-negotiable sections)

Each sprint's TEST phase includes: one realistic input with expected output, one edge case, one
failure test (what should happen when things go wrong), a known limitation stated honestly, and a
definition of done.

## Ship step

One of: deploy (static host), run locally as a tool, install (CLI/skill), export (file/data),
connect (to another tool/agent), or submit (PR — human-reviewed). Never "you could deploy this."
Always specific commands.
