# Phase 3: golden path, spec-driven evaluation, tested starters, new modules

Branch `claude/pensive-albattani-56a877` (13 commits, incl. the Phase 2 base commit
1793447 that this phase started by making durable). Plan: docs/PHASE3_PLAN.md ·
progress log: docs/PHASE3_STATE.md · decisions: D20–D24.

## What shipped

- **A — content gaps closed:** m13l1 step-by-step OAuth walkthrough (Google-docs-verified
  facts: 7-day Testing token expiry, restricted-scope class), m10l1 worked LLM-as-judge
  example (rubric → judge → human-label validation → biases), m9l2 worked cost-cap loop.
- **B — all 34 legacy lessons** now carry PRACTICE DRILL + KNOWLEDGE CHECK. Haiku draft
  drills were rejected wholesale (they duplicated each lesson's BUILD) and redone by
  Sonnet under explicit BUILD-avoidance; every block reviewed.
- **D/E/F — the golden path** (SPR-01→15→17→02→19→20) on home + sprint pages, compound
  "build on your last artifact" callouts, `#/portfolio`, and a two-tier certificate
  (FUNDAMENTALS / FULL BUILDER) that is loudly self-attested on its own face.
- **G — every sprint (29/29)** has a machine-checkable SPEC and an EVALUATE WHAT YOU
  SHIPPED section that walks it, plus a MARK AS VERIFIED control (`:verified` flag,
  distinct from `:shipped`). Security properties are dedicated spec lines.
- **H — two new modules:** m25 Spec-Driven Development (Stage 1) and m26 Frameworks
  (optional, Stage 4; LangChain/LangGraph/LlamaIndex mapped 1:1 onto m9/SPR-19
  primitives). 26 modules / 65 lessons total.
- **C — tested starter monorepo** (public): github.com/numbpun/agentic-mentor-starters,
  linked as TESTED STARTER fallbacks from the five flagship sprints (D20, conscious
  partial reversal of D7).
- **I — verified companion videos/courses:** 8 video IDs + 2 official courses embedded;
  zero unverified URLs; registry at 135 entries.

## Honest per-area completion state

| Area | State |
|---|---|
| Site content + features (A,B,D,E,F,G,H,I) | fully implemented, browser-verified (route sweep green, zero console errors, 375px clean, ?v=12) |
| Starters spr-02, spr-26 | happy paths EXECUTED end to end |
| Starter spr-05 | extraction executed (13 nodes/8 edges w/ provenance); canvas viewer code-reviewed, not visually exercised |
| Starter spr-19 | all failure paths executed; with-Ollama path design-verified (no Ollama on build machine) |
| Starter spr-29 | 7/7 headless responder cases green; browser flow code-reviewed, not click-tested |
| Video registry entries | titles fetch-verified; channel attribution not scrape-verifiable (flagged official:false + warnings) |
| Learner-run timebox validation | NOT done — remains the top open item (KNOWN_ISSUES #1) |

## Process notes

Spec-driven throughout (docs/specs/*.md written before each build). Four background
agents died on session limits mid-phase; recovery per the resilience protocol is
documented in PHASE3_STATE/HANDOFF. Continuity docs are resume-ready for any model.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
