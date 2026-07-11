# RESOURCE REGISTRY STATUS

State of external resources (links, repos, tutorials) referenced by the curriculum, as of the
`pre-curriculum-reconstruction` tag.

## Summary

- **Where resources live:** every lesson has a `resources` array (2–4 entries) in `data.js`,
  rendered as `.res-card` links. **Sprint pages have zero resource cards** — by design gap, to be
  fixed in NEXT_PHASE item 3.
- **Verification status: NONE are programmatically verified.** URLs were chosen from well-known,
  stable sources during authoring; no link checker has run; no content has been re-skimmed for
  currency. Treat every link as "plausible, unverified."

## Inventory by source domain (lesson resources)

| Domain | Used for | Risk |
|---|---|---|
| anthropic.com/engineering | Building Effective Agents, multi-agent research system | Low — stable essays |
| code.claude.com/docs | Claude Code best practices, subagents, skills, MCP | Medium — doc paths get reorganized |
| platform.claude.com/docs | Pricing, caching, token counting, memory tool, tool use | Medium — paths + prices drift |
| anthropic.skilljar.com | Free official courses (101, In Action, subagents, MCP) | Low–medium |
| deeplearning.ai | Claude Code course | Low |
| hamel.dev | Evals + error analysis essay | Low |
| promptfoo.dev | Eval harness docs | Low |
| graphacademy.neo4j.com, microsoft.github.io/graphrag | Graph learning | Low |
| sqlite.org, datasette.io | User-owned data | Low |
| simonwillison.net | Prompt injection series | Low |
| owasp.org | LLM Top 10 | Low |
| developers.google.com | Gmail + Calendar API guides | Medium — Google reshuffles docs |
| opensource.guide, github.com (first-contributions, servers, remotion), docs.github.com | OSS + tools | Low |
| threejs.org, threejs-journey.com, bruno-simon.com | 3D | Low |
| remotion.dev, docs.manim.community, youtube.com (one Manim tutorial) | Video | Medium (YouTube link most fragile) |
| vercel.com, netlify.com, pages.github.com, git-scm.com | Deploy/git | Low |
| alexop.dev | Community customization guide | Medium — personal blog |

Also referenced inside sprint *content* (not as resource cards): frankfurter.app and open-meteo
(suggested free APIs in SPR-11 — unverified availability), `npx create-video` (Remotion, SPR-12),
`gh` CLI (SPR-14), Node 22+ `node:sqlite` (SPR-06).

## Known holes

1. **No sprint-level resources** — every sprint needs 2–4 verified links (repo to study, official
   docs, one tutorial) after link verification.
2. **Hermes Agent / OpenClaw: zero links anywhere** (deliberate, D9). The registry work must
   locate + verify their canonical repos/docs before any coverage is written.
3. **Prices/model names in MOD-05 and LAB-B** are point-in-time (Haiku 4.5 / Sonnet / Opus 4.8 at
   $1/$5, $3/$15, $5/$25 per MTok); lessons tell users to verify live, but the numbers should be
   re-checked each major revision.
4. **No registry file yet** — when verification runs, record results here as a table:
   url | first-verified | last-verified | status | used-by (lesson/sprint ids).

## Verification procedure (for the next session)

1. Extract all URLs: `grep -oE 'https?://[^"]+' data.js sprints.js | sort -u`
2. HTTP-check each (curl -sIL, follow redirects, record final status/URL).
3. Skim each 200 for topical match with its `desc`.
4. Replace or drop dead/drifted links; update this file's inventory + add the registry table.
5. Then add per-sprint resource cards (requires a small `resources` field + renderer addition —
   trivial, mirrors lesson rendering).
