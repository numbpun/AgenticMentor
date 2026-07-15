# SPEC G — Sprint SPEC + EVALUATE WHAT YOU SHIPPED (all 29 sprints)

LangChain Academy pattern: every sprint ends with evaluation against a machine-checkable
spec. This is also the platform's verification-of-completion mechanism, and the payoff
of m25 (spec-driven development).

## Schema additions (renderer tolerates absence, D16 rule)

    spec: [ "S1: node cli.js test-data/meeting.txt prints a summary and
             schema-valid JSON", ... ]        // 4–7 numbered strings
    evaluate: `<html>`                        // the checks section

- `spec` lines are PASS/FAIL observable criteria: a command to run + the output that
  must appear, or a state that must hold. Each derives from MUV MUST items and the
  tests table. VAGUE CRITERIA ARE REJECTED ("works well", "handles errors gracefully"
  → name the command and the observable).
- `evaluate` is an HTML section whose checks literally walk the spec lines: how to run
  each check, what output passes, what failing looks like. Closing line states: all
  spec lines green = you may MARK AS VERIFIED.

## Renderer (app.js)

- New "SPEC — WHAT SHIPPED MUST DO" block (numbered lines, .tbl or list) rendered
  between MUV and architecture; "EVALUATE WHAT YOU SHIPPED" section rendered after
  tests, before ship.
- New control next to MARK AS SHIPPED: "MARK AS VERIFIED — I ran the spec checks";
  writes `sprintId:verified` into am_sprint_v1 (additive; distinct from `:shipped`).
  Verified state shows on the sprint page, #/sprints index, portfolio, certificate.
  Readiness math unchanged (still counts shipped) — verified is a quality layer, not
  a second meter.

## Drafting split (Sonnet; draft files only; orchestrator reviews + splices)

- G1 `docs/phase3-drafts/g-spr01-14.md` — sprints.js sprints.
- G2 `docs/phase3-drafts/g-spr15-19.md` — mod-design.js + mod-local.js sprints.
- G3 `docs/phase3-drafts/g-spr20-29.md` — mod-persistent/infra/voice.js sprints.

Draft format per sprint: "### sprintId", then a spec JS array literal, then the
evaluate HTML block. Same hard rules as spec B: no backticks/dollar-brace, escape <
before letters inside pre, existing CSS classes only (.callout, .tbl, .code-wrap,
.dim). Agents read the real sprint objects first; every spec line must be executable
against what the sprint actually builds (respect mock-first sprints — spec checks run
against the mock path where the sprint is mock:true).

## Acceptance

- All 29 sprints carry spec + evaluate; renderer shows both; verified flag round-trips
  through localStorage and appears in portfolio/cert; old sprints without the fields
  would still render (backward-tolerant code even though all now have them).
- Recorded as D23. CURRENT_PROJECTS.md updated (template gained 2 sections).
