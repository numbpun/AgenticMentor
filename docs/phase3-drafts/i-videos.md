# Item I — video verification record (orchestrator-run, 2026-07-14)

The original verification agent died on a session limit before writing output; the
orchestrator re-ran the protocol directly. Method: WebFetch of each watch URL (title
extraction + on-topic verdict). YouTube blocks channel/date scraping — titles below are
the search metadata the spec allows; channel attribution is honestly recorded as
unverifiable, and every YouTube embed is flagged official:false with a registry warning.

| id | verified | title (page-extracted) | topic match | placed |
|---|---|---|---|---|
| g8fMRuGR5z0 | yes | RAG Tutorial with Ollama and ChromaDB! | RAG hands-on ✓ | SPR-19 resources |
| UuepzspChuQ | yes | RAG Basics Explained / Local RAG Setup: Ollama + ChromaDB | RAG ✓ | SPR-19 resources |
| HwzqfXldKlU | yes | LangChain Project 3: Build a Local PDF Chat (RAG) | LangChain RAG ✓ | m26l2 resources |
| oUBgqzcV1qw | yes | Building an AI Agent From Scratch in Python | agents-from-scratch ✓ | m1l1 resources |
| bZzyPscbtI8 | yes | Building AI Agents in Pure Python — Beginner Course | agents ✓ | SPR-02 resources |
| UtSSMs6ObqY | yes | Learn Ollama in 15 Minutes | Ollama ✓ | m17l3 resources |
| fU38n-CH7ds | yes | Ollama Tutorial for Beginners (2026) | Ollama ✓ | SPR-17 resources |
| uFO9EAPINWo | yes | Mastering Claude Code — The Complete Visual Breakdown | Claude Code ✓ | m7l1 resources |

Fresh-search additions (fully verified — official publisher pages, content confirmed):

| resource | verified | placed |
|---|---|---|
| DeepLearning.AI "Spec-Driven Development with Coding Agents" (JetBrains; free audit tier confirmed) | yes — course page fetched, syllabus read | m25l1 resources |
| LangChain Academy "Introduction to LangGraph" (free; 55 lessons / 6h confirmed) | yes — course page fetched | m26l1 resources |

Rejected / not embedded: youtube v=29XE10U6ooc (LangChain Academy course announcement
video — the academy course page itself is the better, fully-verifiable resource, so the
video adds nothing); all other search hits (unverified channels, or overlap with picks).

Registry: 10 entries appended to resources.js Phase 3 block, all dateChecked 2026-07-14.
