# Extension Opportunities

Ranked by fit with the existing product and the 2–3-hour-ship goal.

## 1. A Shipping Sprint content type (the keystone)

The site has lessons (learn + small build) and labs (tools) but no **guided project** format.
Adding a third content type — `SPRINTS` in a new `sprints.js`, rendered like lessons with the
existing design language — unlocks every topic in the mission without redesigning anything:

- Data-driven template (ship target, why, demo, time budget, MUV, architecture, starter, milestones with checkpoints, tests, ship step, understand, improve).
- Checkpoints reuse `.proof-item` interaction; completion state in localStorage like lessons.
- Nav gets a `SHIPPING SPRINTS` section between TRAINING MODULES and the tools.
- Sprint pages cross-link prerequisite modules; module lessons link forward to sprints.

## 2. New training modules that slot after MOD-06

The existing MOD-01→06 are exactly the prerequisites for deeper agent engineering. Natural
extensions (same lesson shape): Loop Engineering, Agent Evaluation, Knowledge Graphs & User-Owned
Data, Personal Agent Runtimes, Integrations, Open-Source Operator. MOD-07/08 remain the "ship and
earn" capstones; new modules feed more things to ship and sell.

## 3. Reposition labs honestly

Rename the nav section to `OPS TOOLS` (they are tools) and retire LAB-A's pretense by pointing it
at the multi-agent sprint. Keep calculator/timer/pipeline untouched — they're good.

## 4. Small mechanical fixes while extending

- Hero stats/count derive from data (`MODULES.length`, `SPRINTS.length`) instead of hardcoded text.
- Sprint progress joins the readiness meter (weighted), so shipping counts toward "Operator Readiness."
- Reset button also clears sprint state.

## 5. Monetization tie-in (identity preservation)

Every sprint ends with a "ship it" step and most add a Venture Pipeline card suggestion — keeping
the site's $0→$1 personality wired through the new content.

## Explicitly rejected

- A separate "courses" area, dashboards, or docs portal — would fork the product identity.
- Backend/accounts/DB — violates the static zero-infrastructure thesis.
- More animated simulations — the audit shows they're the weakest content.
- Framework migration — no blocker exists; vanilla JS handles this scale fine.
