# SPEC E — Progressive build + portfolio

## Progressive build (Anthropic Academy pattern)

Golden-path sprints 2–6 gain an optional `compound` field (HTML string) rendered by
renderSprint as a callout-style section "BUILD ON YOUR LAST ARTIFACT" directly after
the sprint's why/demo header block. Each states: which prior golden artifact to reuse,
the concrete hook (file/config/pattern), and the fallback ("no prior artifact? start
fresh — nothing below depends on it"). Compounding is OPTIONAL by design — sprints
stay standalone (learners can enter anywhere; the path compounds, the sprints don't
require it).

Planned hooks (final wording at authoring time):
- ai-landing ← ai-tool: the landing page markets the CLI tool you shipped in SPR-01.
- local-utility ← ai-landing: summarize your own project docs/copy as first test corpus.
- coding-loop ← local-utility: the loop's target repo is your SPR-17 utility (add a
  feature under budget discipline).
- doc-search ← local-utility: index the documents your utility summarized; reuse its
  Ollama client/config pattern.
- hermes-cli ← doc-search: wrap doc-search as a skill the persistent agent can call.

## Portfolio (#/portfolio)

New route + renderer in app.js: assembles from localStorage (no new keys) every sprint
with `sprintId:shipped` (and `:verified` once G lands, shown as a distinct badge).
Card per artifact: code, title, ships line, pattern banked, golden-path step number if
applicable, ship/verify state. Header: counts + readiness tie-in. Empty state: points
at SPR-01. Linked from the rail (OPS section) and the home golden-path strip.

## Acceptance

- `compound` absent → renderSprint output byte-identical to today (D16 tolerance rule).
- Portfolio renders with 0, some, and all sprints shipped (test all three via UI).
- No new localStorage keys; zero console errors; mobile clean.
