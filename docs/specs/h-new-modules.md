# SPEC H — New modules: m25 Spec-Driven Development, m26 Frameworks

New file `mod-methods.js` (standard push pattern: MODULES/LESSON_SPRINTS/RESOURCES; no
new sprints this phase). STAGES edits in data.js: m25 appended to stage s1 modules;
m26 appended to stage s4 modules with optional:true. Recorded as D24.

## m25 — Spec-Driven Development (Stage 1, required; prereqs ["m7"]; ~1 HR)

The methodology this platform itself is built with: write the contract first, have AI
build to it, evaluate against it. 2 lessons.

- **m25l1 "The spec is the steering wheel"** — why vibes-driven prompting plateaus;
  what a buildable spec contains (observable outcomes, constraints, non-goals,
  acceptance checks); the spec→build→evaluate loop vs prompt-and-pray; specs as the
  unit of delegation (what you hand an agent, a subagent, or a teammate). BUILD:
  write a one-page spec for something you'll build this week, with 5 machine-checkable
  acceptance lines. Cross-ref: m2 (CLAUDE.md as standing spec), m9 (done-conditions),
  m10 (evals = specs for behavior).
- **m25l2 "Build to the spec, evaluate against it"** — turning spec lines into the
  agent briefing; scope discipline (MUV = the spec's MUST column); the EVALUATE step
  as spec-checking (this is exactly the "EVALUATE WHAT YOU SHIPPED" section every
  sprint now carries — teach the connection explicitly); when to change the spec vs
  the build (spec drift is a decision, not an accident — cite this repo's DECISIONS
  pattern). BUILD: run one golden-path sprint milestone spec-first.

Full contract depth: drill + check per lesson, one troubleshooting table (symptom:
"agent built something else" → cause: spec described activity not outcome, etc.),
security note (specs are where approval gates get written down BEFORE code exists).

## m26 — Frameworks: Graduating from Primitives (Stage 4, optional:true; prereqs ["m9","m11"]; ~1.5 HRS)

Frame: you built loops/RAG from scratch (m9, SPR-19) — frameworks package those exact
patterns; adopt one when its abstractions match patterns you already understand, not
instead of understanding them. 2 lessons.

- **m26l1 "LangChain & LangGraph"** — what each actually is (components/integrations
  vs graph-shaped agent runtimes); mapping: LangGraph nodes/edges/state ↔ m9's loop
  junctions; checkpointing ↔ m9l2 checkpoints; when a framework earns its complexity
  (multi-step state, persistence, streaming, team conventions) and when it's overhead
  (single loop, one tool, clarity matters). Honest costs: abstraction debugging,
  version churn, lock-in.
- **m26l2 "RAG with frameworks"** — SPR-19's hand-rolled pipeline (chunk → embed →
  store → retrieve → cite) mapped 1:1 onto LangChain and LlamaIndex equivalents;
  what the frameworks add (loaders, splitters, retrievers, integrations) and what
  stays yours (chunking strategy, eval, grounding discipline from m6/m10).

All framework facts verified against official docs via WebFetch at authoring time;
every URL registered (official: true for langchain.com/llamaindex.ai docs). Drill +
check per lesson; troubleshooting table (version pin confusion, import path churn);
hardware/cloud note not needed (not local-AI).

Authoring: Sonnet drafts both modules to this spec (draft file
docs/phase3-drafts/h-modules.md, same hard character rules as spec B, code blocks in
.code-wrap pre with < escaped before letters); orchestrator verifies facts/URLs,
rewrites for voice, merges into mod-methods.js, wires STAGES + index.html script tag,
bumps ?v.

## Acceptance

- Both modules render; nav/home show m25 in stage 1, m26 in stage 4 (OPTIONAL chip);
  prev/next flows through them per STAGES order; node --check clean; registry entries
  pushed; CURRENT_CURRICULUM.md updated (26 modules / 65 lessons); D24 recorded.
