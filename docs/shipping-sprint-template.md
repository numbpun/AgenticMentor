# Shipping Sprint Template (content + data schema)

## Page structure (rendered by `renderSprint()` in `app.js`)

1. **WHAT YOU'LL SHIP** — one concrete sentence + why it's useful + final demo description.
2. **TIME BUDGET** — phase table totaling 2–3 hours (`.tbl`, amber clock column).
3. **MINIMUM USABLE VERSION** — MUST / NICE / HARDENING / LATER lists.
4. **ARCHITECTURE** — smallest suitable design, shown as an ASCII/code diagram + why chosen.
5. **STARTER SETUP** — file tree, scaffold prompt for the user's agent, mock data, env template, first command.
6. **BUILD — MILESTONES** — 4–6 milestones, each with instructions + an observable result; each is a clickable checkpoint.
7. **TEST IT** — normal / edge / failure cases with expected output + known limitation + definition of done.
8. **SHIP IT** — exact deploy/run/install/export commands. Final "SHIPPED" checkpoint.
9. **UNDERSTAND WHAT YOU BUILT** — the architectural decisions and transferable pattern.
10. **IMPROVE IT** — optional extensions (maps to LATER).

## Data schema (`sprints.js`)

```js
{
  id: "ai-tool",            // route #/sprint/ai-tool
  code: "SPR-01",
  title: "Ship an AI Tool",
  desc: "one-line card blurb",
  ships: "One sentence: the concrete thing that exists at the end.",
  why: "The realistic user/business need.",
  demo: "What the finished thing visibly does.",
  time: [["0:00–0:10","UNDERSTAND","..."], ...],   // phases, totals 2–3h
  prereqs: ["m1","m2"],      // module ids → rendered as links
  muv: { must: [], nice: [], hardening: [], later: [] },
  arch: `<html>`,            // architecture section (diagram + rationale)
  starter: `<html>`,         // setup: files, scaffold prompt, mock data
  milestones: [ { name, html, check: "observable result" }, ... ],
  tests: `<html>`,           // normal/edge/failure + limitation + done
  ship: `<html>`,            // exact commands
  understand: `<html>`,
  improve: [ "extension", ... ],
  pattern: "The reusable pattern learned, one sentence.",
  mock: true                 // renders the MOCK-DATA badge when integrations are simulated
}
```

## Interaction rules

- Milestone `check` items + the final SHIPPED item use the `.proof-item` interaction; state stored
  in `am_sprint_v1` as `sprintId:index` / `sprintId:shipped`.
- A sprint is **complete** when its SHIPPED checkpoint is checked; complete sprints count in the
  rail readiness meter and show `◉ SHIPPED` in nav.
- Mocked integrations render an explicit `MOCK DATA — CLEARLY LABELED` badge.

## Anti-patterns (never in a sprint)

Long theory walls, fake terminal output, decorative simulation, non-functional buttons, quizzes
before building, >30 min of setup, unmockable external dependencies, projects that can't finish in
one focused session.
