# SPEC C — Tested starter repos (partial reversal of D7 → D20)

D7 said: scaffold prompts, no hosted starters. Reversal rationale (user-approved):
the 5 fragile flagships need a KNOWN-GOOD fallback when the learner's scaffold run
goes sideways; the scaffold prompt remains the primary path (it teaches the tool),
the repo is the tested alternative. Both are linked from each sprint's starter
section.

## Hosting

Public monorepo `numbpun/agentic-mentor-starters`, one self-contained folder per
sprint; root README lists the five with one-line descriptions + a "these are
skeletons, not solutions" note. Each folder: README (run steps, expected output,
which sprint milestones it corresponds to), the skeleton code, test-data where the
sprint specifies it. MIT license.

## The five starters (scope = the sprint's SETUP/scaffold output, NOT the full build)

| Folder | Sprint | Skeleton contents | Happy path (must run) |
|---|---|---|---|
| spr-02-coding-loop | SPR-02 (sprints.js) | loop runner w/ done-check + budget stubs, sample target task | node run.js completes the sample task loop with budget trace printed |
| spr-05-knowledge-graph | SPR-05 (sprints.js) | triple store (JSON), extractor stub, canvas graph viewer | node extract.js sample.md produces triples; viewer renders them locally |
| spr-19-doc-search | SPR-19 (mod-local.js) | chunker, Ollama embed+search client, cite-or-refuse answerer | with Ollama running: node index.js docs/ then node ask.js question returns cited answer; without Ollama: clean actionable error |
| spr-26-local-jarvis | SPR-26 (mod-voice.js) | pipeline scaffold STT→LLM→tools→TTS with TEXT-MODE mock path | node jarvis.js --text "what time is it" runs the full pipeline in text mode (no audio hardware needed) |
| spr-29-voice-cs | SPR-29 (mod-voice.js) | browser page + grounding docs + disclose/escalate/log skeleton, MOCK responder | open index.html, type a question: disclosure line, grounded mock answer, escalation on out-of-scope |

Zero npm dependencies (matches curriculum ethos) unless the sprint's own arch says
otherwise; Node 18+. Voice starters: text-mode mock is the tested path; audio deps
stay optional and documented (consent rules from D18 restated in their READMEs).

## Pipeline + honesty

1. Sonnet builds all five under starters-build/ (gitignored in the site repo or built
   in scratch space), one report per starter.
2. Orchestrator EXECUTES each happy path; anything that doesn't run is rejected and
   redone. Execution transcripts summarized in PHASE3_STATE.md and the PR body.
3. Push monorepo; WebFetch the GitHub URLs to confirm public; add links to the five
   sprints' starter sections ("TESTED STARTER — clone this if the scaffold prompt
   fights you") + registry entries (official: false is wrong here — they're OURS;
   mark official: true with publisher agentic-mentor, warnings noting skeleton
   status).
4. Ollama-dependent paths (spr-19) are executed if a local Ollama is available;
   otherwise the no-Ollama error path is the executed proof and the Ollama path is
   flagged "design-verified, not machine-executed here" in the PR body. Honest state
   over green checkmarks.

Recorded as D20.
