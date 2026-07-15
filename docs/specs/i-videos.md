# SPEC I — Verified hands-on companion videos

Rule zero: NEVER invent a URL (D9). Only embed video IDs a subagent has verified via
fetch/search THIS phase. Titles/dates recorded are search metadata, flagged as such.

## Candidate map (known-good IDs from the mission brief — still re-verified before embedding)

| IDs | Topic | Target placements |
|---|---|---|
| g8fMRuGR5z0, UuepzspChuQ, HwzqfXldKlU | RAG | m11 lessons / SPR-19 resources / m26l2 |
| oUBgqzcV1qw, bZzyPscbtI8 | agents from scratch | m1/m2 lessons / SPR-02 resources |
| UtSSMs6ObqY, fU38n-CH7ds | Ollama | m17 lessons / SPR-17 resources |
| uFO9EAPINWo | Claude Code | m7/m15 lessons |

Fresh search needed (nothing confirmed): LangChain/LangGraph intro (→ m26l1),
spec-driven development (→ m25).

## Verification protocol (Sonnet agent)

For each ID: fetch the YouTube watch URL; confirm it resolves to a real, public,
on-topic video; record title, channel, approximate date, and a one-line content match
verdict. Reject: private/removed, off-topic, pure hype (no hands-on content). For
fresh searches: prefer official channels (LangChain) or high-signal practitioners;
same verification; max 2 per topic. Output: docs/phase3-drafts/i-videos.md table.

## Embedding (orchestrator)

- resources entries of type "video" in the mapped lessons/sprints (2–3 max per
  placement; don't flood), desc notes "title/date per search metadata".
- Registry entries in resources.js: category "tutorial", official per channel,
  warnings: ["Video content drifts; verified <date> by URL fetch, not full watch."].

## Acceptance

Every embedded URL appears in the agent's verification table; zero unverified links;
lessons render; registry updated; RESOURCE_REGISTRY_STATUS.md notes the batch.
