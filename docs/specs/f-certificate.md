# SPEC F — Two-tier certificate (#/certificate)

Hugging Face course pattern: completion recognition, honestly self-attested.

## Tiers

- **FUNDAMENTALS** — all 6 GOLDEN_PATH sprints `:shipped`.
- **FULL BUILDER** — FUNDAMENTALS + at least one capstone: any sprint with
  meta.difficulty === "ADVANCED" `:shipped` (currently local-jarvis, own-voice,
  voice-cs — computed from data, never hardcoded).

Once G lands: a tier is upgraded visually ("VERIFIED" accent) when the qualifying
sprints are `:verified`, not just `:shipped` — copy explains the difference.

## Page behavior

- Progress view when unearned: which steps remain for each tier (links).
- Earned: learner types a display name (localStorage `am_cert_name_v1` — the ONE new
  key this phase; additive, reset button must clear it too), an SVG badge renders
  in-page (existing design tokens: colors/typography from styles.css custom
  properties), DOWNLOAD button serializes the SVG to a file (Blob + anchor download,
  vanilla).
- **Honesty requirement (non-negotiable copy):** the certificate states on its face
  "self-attested — based on the learner's own completion marks" and the page explains
  there is no server, no identity check, and no cryptographic verification. It is a
  personal milestone artifact, not a credential.

## Acceptance

- Tier logic computed from GOLDEN_PATH + SPRINTS meta at render time.
- Reset (existing button) clears cert name; no other key changes.
- SVG downloads and re-opens standalone in a browser; 375px clean; zero console errors.
- Recorded as D22.
