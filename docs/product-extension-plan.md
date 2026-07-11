# Product Extension Plan

## Goal

Extend AGENTIC MENTOR so a user can go **idea → usable, deployed result in 2–3 hours** across
modern agentic-engineering topics — without changing the product's identity, structure, or design
system.

## What gets added

1. **Shipping Sprints** — a third content type beside modules and labs. Guided 2–3 hour projects
   with: ship target, why-useful, time budget, minimum usable version, architecture, starter
   assets, milestone checkpoints, tests, ship step, "understand what you built," and extensions.
   - New file `sprints.js` (data, mirrors `data.js` style).
   - New renderer `renderSprint()` + route `#/sprint/:id` in `app.js`.
   - New nav section `SHIPPING SPRINTS`; home page gets a sprint grid.
   - Checkpoint + shipped state in localStorage (`am_sprint_v1`), included in readiness meter.
2. **Six new training modules** (MOD-09 … MOD-14) in `data.js`, same lesson shape:
   - MOD-09 Loop Engineering
   - MOD-10 Agent Evaluation
   - MOD-11 Knowledge Graphs & User-Owned Data
   - MOD-12 Personal Agent Runtimes (Hermes / OpenClaw, provider-neutral)
   - MOD-13 Integrations: Email, Calendar & APIs
   - MOD-14 Open-Source Operator
3. **Fourteen Shipping Sprints** (SPR-01 … SPR-14) covering all mission tracks (see
   `existing-and-new-topic-map.md`).
4. **Lab repositioning**: nav section renamed to `OPS TOOLS`; LAB-A's page points to SPR-04 for the
   real thing. No lab is removed.
5. **Mechanical fixes**: data-derived hero counts, reset covers sprint state.

## What does NOT change

- Design system, fonts, colors, layout, rail, routing scheme, voice.
- Existing 8 modules and 20 lessons (only additive cross-links to sprints where natural).
- Labs' functionality.
- Zero-build static architecture. No new dependencies (per user's global rule: none added without asking; none are needed).

## Security posture baked into content

All integration sprints (email, calendar, runtimes, open source) are **mock-first and read-only by
default**, with explicit approval gates before any external mutation, injection-risk education, and
clearly labeled simulated integrations. See `security-model.md`.

## Definition of done

Every route renders without console errors; desktop + mobile verified; every sprint has a 2–3 hour
budget, MUV, tests, and a ship step; existing progress data remains valid (keys unchanged).
