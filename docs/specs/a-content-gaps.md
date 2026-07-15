# SPEC A — Named content gaps (m13 OAuth, m10 judge, m9 cost-cap)

Author: orchestrator (quality-critical — no delegation). Target file: `data.js` only,
plus registry entries in `resources.js`. One commit per gap. Contract:
`docs/phase2-authoring-contract.md` (no backticks/dollar-brace, escape `<` in pre,
existing CSS classes, verified URLs only).

## A1 — m13l1: OAuth walkthrough (KNOWN_ISSUES #4)

**Placement:** new `<h3>` walkthrough section appended to the m13l1 brief (after the four
disciplines), because the walkthrough operationalizes discipline #2 (read-only scopes).
Existing brief/build/proof text preserved; proof gains one walkthrough item.

**Must contain, in order:**
1. Numbered console-to-call walkthrough in `.code-wrap` steps: Google Cloud project →
   enable Gmail API → OAuth consent screen (External + test users) → scopes
   (gmail.readonly ONLY) → OAuth client ID (Desktop app) → run the auth flow → token →
   first read-only call (list message ids). Concrete, copy-able, but pointing at live
   console labels rather than asserting pixel-level UI.
2. Real gotchas, each named: unverified-app warning screen (expected, click through for
   your own test app), testing-status refresh-token expiry (~7 days), test-user
   allowlist (must add yourself), redirect-URI mismatch error, asking for write scopes
   "while we're at it" (scope creep — refused by design).
3. Security callout (`.callout danger`): token files are credentials — never commit
   token.json / credentials.json, .gitignore first, revoke at myaccount.google.com when
   done, logs redact tokens.
4. Troubleshooting `.tbl`: symptom / likely cause / fix — access_blocked, invalid_grant
   (expired testing token), redirect_uri_mismatch, 403 insufficient scopes.
5. PRACTICE DRILL callout: run the walkthrough to the first successful read-only call,
   then deliberately revoke access and watch the failure mode.
6. KNOWLEDGE CHECK callout: 2–3 applied Qs with inline `.dim` answers (scope ladder,
   why read-only first, what testing status limits).

**Acceptance:** every claimed Google-console fact either verified via WebFetch today or
phrased as "check the live console"; all new URLs registered in resources.js with
dateChecked; node --check passes; voice indistinguishable from surrounding lesson.

## A2 — m10l1: worked LLM-as-judge example

**Placement:** new section in m10l1 brief directly after the three-grader table (the
"model grader" row is the hook). Existing text preserved.

**Must contain:** a single worked example carried through four artifacts:
1. Rubric (`.code-wrap`): 3 binary criteria for a concrete task (grading summaries) —
   binary beats 1–10 scales, stated why.
2. Judge prompt (`.code-wrap`): rubric embedded, output format JSON verdict per
   criterion + one-line evidence; judge model ≠ judged model (m6l2 rule cited).
3. A sample scoring run: input, output, judge verdict — shown honestly with one
   disagreement.
4. Validation vs human labels: label 20 cases yourself, compute agreement rate; ship the
   judge only above a stated threshold (~85–90%); re-validate when the rubric changes.
   Known judge biases named: position bias, verbosity bias, self-preference.
5. PRACTICE DRILL: build the 20-label agreement check against your m10l1 eval.
6. KNOWLEDGE CHECK: 2–3 applied Qs, `.dim` answers.

**Acceptance:** the example is runnable-in-principle end to end (no invented tool
syntax); registry entries for any new URL; node --check passes.

## A3 — m9l2: worked cost-cap code example

**Placement:** new section in m9l2 brief after the budget table ("Budgets" is the hook).
Existing text preserved.

**Must contain:**
1. Vanilla-Node worked example (`.code-wrap`, ~25 lines, no npm): a loop wrapper that
   reads usage tokens from each API response, accumulates against MAX_TOKENS_RUN,
   hard-stops BEFORE the next call when the budget would be exceeded, checkpoints state
   to disk, and emits an escalation report (spent, attempts, last state, the question
   for the human). Pseudocode-level API call kept provider-neutral (usage fields named
   as "the usage block your provider returns").
2. The three-line design rationale: budget checked pre-flight not post-hoc; abort is a
   SUCCESS state for the loop contract; escalation report format = m9l2's escalation
   section made executable.
3. PRACTICE DRILL: set an absurdly low cap and watch the loop abort cleanly with a
   readable report.
4. KNOWLEDGE CHECK: 2–3 applied Qs, `.dim` answers.
5. Because m9 is excluded from item B: m9l1 and m9l3 also gain one PRACTICE DRILL + one
   KNOWLEDGE CHECK each (template per docs/specs/b-legacy-drills.md), authored by the
   orchestrator in the same commit.

**Acceptance:** code block is syntactically plausible JS (mentally executable), no
backticks/dollar-brace inside content (use string concatenation in the sample code —
NOT template literals), node --check passes.

## Shared definition of done

- All three lessons keep existing content byte-for-byte except deliberate additions.
- PRACTICE DRILL + KNOWLEDGE CHECK present in every touched lesson (m13l1, m10l1, m9l1,
  m9l2, m9l3) → these are marked SKIP for item B's Haiku agents.
- PHASE3_STATE.md + PHASE3_HANDOFF.md updated; one commit per gap (A1, A2, A3).
