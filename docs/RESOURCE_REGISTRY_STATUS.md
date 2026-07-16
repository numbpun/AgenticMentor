# RESOURCE REGISTRY STATUS — Phase 2 verification (2026-07-11) + Phase 3 batch (2026-07-14)

Method: every distinct URL in the curriculum was checked. Legacy lesson links (below)
were verified by HTTP status (following redirects) plus a relevance review against the
lesson that cites them; topic-critical links (Hermes, OpenClaw, Ollama, F5-TTS licenses)
were additionally content-verified via full fetches. New Phase 2 content (mod-*.js,
sprint resources) embedded only URLs verified the same day; each entry carries
dateChecked. Registry size: see RESOURCES at runtime (#/resources page) — 135 after Phase 3.

## Phase 3 batch (2026-07-14) — 16 new URLs, all content-verified same day

- Google OAuth set (m13l1): gmail quickstart-nodejs, identity/protocols/oauth2 (7-day
  Testing expiry confirmed on-page), gmail api/auth/scopes (readonly = restricted class
  confirmed).
- Frameworks set (m26): docs.langchain.com langchain/langgraph overview + persistence +
  retrieval, github langgraph, developers.llamaindex.ai framework + understanding/rag,
  github llama_index. NOTE: both vendors moved doc domains mid-2026 — old URLs redirect;
  registry warnings capture this. Expect drift here first.
- Starters: github.com/numbpun/agentic-mentor-starters (ours; fetch-confirmed public).
- Courses: DeepLearning.AI spec-driven (free audit confirmed), LangChain Academy
  intro-to-langgraph (free confirmed).
- Videos (8 YouTube IDs): verified by URL fetch — page exists + title on-topic. Channel
  attribution NOT scrape-verifiable; all flagged official:false with an explicit warning.
  This is the weakest verification class in the registry, by design disclosure.

## Legacy lesson URLs (data.js, m1–m14)

| Status | URL | Modules |
|---|---|---|
| 200 | https://www.anthropic.com/engineering/building-effective-agents | m1, m3, m4, m6, m7, m8, m9, m10 |
| 200 | https://anthropic.skilljar.com/claude-code-101 | m1, m4 |
| 200 | https://code.claude.com/docs/en/best-practices | m1, m2, m3, m6, m7, m9 |
| 200 | https://anthropic.skilljar.com/claude-code-in-action | m1, m3, m4 |
| 200 | https://www.deeplearning.ai/courses/claude-code-a-highly-agentic-coding-assistant/ | m1 |
| 200 | https://alexop.dev/posts/claude-code-customization-guide-claudemd-skills-subagents/ | m2 |
| 200 | https://code.claude.com/docs/en/sub-agents | m2, m6 |
| 200 | https://anthropic.skilljar.com/introduction-to-subagents | m2 |
| 200 | https://www.anthropic.com/engineering/multi-agent-research-system | m2, m3, m6, m9 |
| 200 | https://anthropic.skilljar.com/ | m2, m8 |
| 200 | https://code.claude.com/docs/en/skills | m2, m12 |
| 200 | https://git-scm.com/docs/git-worktree | m3 |
| 200 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool | m4, m11 |
| 200 | https://platform.claude.com/docs/en/about-claude/pricing | m5, m10 |
| 200 | https://platform.claude.com/docs/en/build-with-claude/prompt-caching | m5 |
| 200 | https://platform.claude.com/docs/en/build-with-claude/token-counting | m5 |
| 200 | https://code.claude.com/docs/en/quickstart | m7 |
| 200 | https://vercel.com/docs/deployments | m7 |
| 200 | https://app.netlify.com/drop | m7 |
| 200 | https://pages.github.com/ | m7 |
| 200 | https://bruno-simon.com/ | m8 |
| 200 | https://threejs-journey.com/ | m8 |
| 200 | https://threejs.org/manual/ | m8 |
| 200 | https://www.remotion.dev/docs/the-fundamentals | m8 |
| 200 | https://github.com/remotion-dev/remotion | m8 |
| 200 | https://docs.manim.community/en/stable/tutorials/quickstart.html | m8 |
| 200 | https://www.youtube.com/watch?v=rUsUrbWb2D4 | m8 |
| 200 | https://code.claude.com/docs/en/mcp | m8 |
| 200 | https://github.com/modelcontextprotocol/servers | m8 |
| 200 | https://modelcontextprotocol.io/docs/develop/build-server | m8, m13 |
| 200 | https://anthropic.skilljar.com/introduction-to-model-context-protocol | m8 |
| 200 | https://hamel.dev/blog/posts/evals/ | m10 |
| 200 | https://www.promptfoo.dev/docs/intro/ | m10 |
| 200 | https://graphacademy.neo4j.com/ | m11 |
| 200 | https://microsoft.github.io/graphrag/ | m11 |
| 200 | https://www.sqlite.org/docs.html | m11 |
| 200 | https://datasette.io/ | m11 |
| 200 | https://modelcontextprotocol.io/ | m12 |
| 200 | https://simonwillison.net/series/prompt-injection/ | m12, m13 |
| 200 | https://owasp.org/www-project-top-10-for-large-language-model-applications/ | m12 |
| 200 | https://developers.google.com/gmail/api/guides | m13 |
| 200 | https://developers.google.com/calendar/api/guides/overview | m13 |
| 200 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview | m13 |
| 200 | https://opensource.guide/how-to-contribute/ | m14 |
| 200 | https://github.com/firstcontributions/first-contributions | m14 |
| 200 | https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests | m14 |

## Broken links found & fixed

- `https://platform.claude.com/docs/en/pricing` (m5l1, m11l1) returned **404** → replaced in data.js with `https://platform.claude.com/docs/en/about-claude/pricing` (verified 200).
- 2026-07-13 (merge, D19): the same dead path was also mentioned as **prose** in `labs.js`
  (LAB-B token calculator caption) — now points at `/docs/en/about-claude/pricing`. An
  independent re-check of the legacy URL pool on 2026-07-13 confirmed all still return 200.

## Notes

- All other 46 distinct legacy URLs returned 200 (after redirects).
- Community resources (simonwillison.net, hamel.dev, alexop.dev, bruno-simon.com, threejs-journey.com, YouTube, firstcontributions, opensource.guide) are flagged `official: false` in the registry with a community warning.
- Known license cautions recorded in the registry: F5-TTS pretrained models are CC-BY-NC (code is MIT); Piper voices carry per-voice licenses; Ollama model licenses vary per model; Remotion has company license terms; Open-Meteo is free for non-commercial use.
- Fast-moving install commands (Hermes, OpenClaw, Ollama) are deliberately referenced to their live READMEs rather than frozen into content, per the authoring contract.
