# ARCHITECTURE

## Framework

None. Vanilla ES5/ES6 JavaScript, no build step, no npm, no dependencies. One IIFE in `app.js`
owns all behavior. Content is data: plain JS arrays of objects with HTML-string fields, loaded via
classic `<script>` tags in `index.html` (order matters: `data.js` → `resources.js` →
`sprints.js` → `mod-design.js` → `mod-local.js` → `mod-persistent.js` → `mod-infra.js` →
`mod-voice.js` → `labs.js` → `app.js`). The `mod-*.js` files push into the same
`MODULES`/`SPRINTS`/`LESSON_SPRINTS`/`RESOURCES` globals; **render order everywhere comes
from `STAGES` (defined in data.js), never from array order.**

## Files

| File | Role | Key symbols |
|---|---|---|
| `index.html` | Shell: rail + `#viewport`, fonts, script tags with `?v=N` cache-busting | — |
| `app.js` | Router, nav, progress, page renderers, widgets | `route()`, `render()`, `renderHome/Module/Lesson/Sprint/Lab()`, `renderNav()`, `renderProgress()`, `enhanceCodeBlocks()` |
| `data.js` | Core curriculum + canonical path | `MODULES` (m1–m14), `LABS` (4, LAB-A retired), `STAGES` (10) |
| `resources.js` | Central resource registry | `RESOURCES` (registry entries w/ official flags, dateChecked) |
| `mod-*.js` | Phase 2 curriculum (design/local/persistent/infra/voice) | push m15–m24 + SPR-15..29 |
| `sprints.js` | Legacy projects (deepened) | `SPRINTS` (SPR-01..14 w/ meta/troubleshoot/resources), `LESSON_SPRINTS` |
| `labs.js` | Lab implementations | `LabRenderers` = `{sim, calc, timer, pipeline}` |
| `styles.css` | Entire design system (see `DESIGN_SYSTEM.md`) | CSS custom properties in `:root` |

## Routing

Hash-based, parsed in `app.js:route()`:

- `#/` home · `#/mod/:modId` · `#/lesson/:modId/:lessonId` · `#/lab/:labId` · `#/sprint/:sprintId` · `#/sprints` (index by stage) · `#/resources` (filterable registry)
- Unknown → home (silent fallback). `hashchange` triggers full re-render of `#viewport` innerHTML;
  nav and progress re-render every navigation. No virtual DOM — pages are template strings.

## Data schemas

```js
// MODULES[i]
{ id:"m9", code:"MOD-09", num:"09", title, blurb, objective, priority?:true,
  lessons: [{ id:"m9l1", title, sub,
              brief: "<html>",
              build: { title, time, html: "<html>" },
              proof: ["checkbox text", ...],
              resources: [{ type:"article|docs|course|video|repo|demo", title, desc, url, src }] }] }

// SPRINTS[i]  (full spec: docs/shipping-sprint-template.md)
{ id:"ai-tool", code:"SPR-01", title, desc, ships, why, demo, timeTotal, mock:bool,
  prereqs:["m1"], time:[["0:00–0:10","PHASE","desc"],...],
  muv:{must:[],nice:[],hardening:[],later:[]},
  arch:"<html>", starter:"<html>",
  milestones:[{name, html:"<html>", check:"observable"}],
  tests:"<html>", ship:"<html>", understand:"<html>", improve:[], pattern }

// LESSON_SPRINTS: { lessonId: sprintId } → NEXT-strip on lesson pages
// LABS[i]: { id, code, title, desc } → implementation in LabRenderers[id]
```

**Authoring hazard:** content fields are JS template-literal HTML — no backticks or `${` inside
content; escape `&`, `<`, `>` inside `<pre>` blocks as needed.

## Components

CSS classes are the component system (`DESIGN_SYSTEM.md`). Reused everywhere: `.mod-card`,
`.lesson-row`, `.phase-label`, `.mission-card`, `.proof-item` (also used for sprint checkpoints),
`.callout`, `.tbl`, `.code-wrap`, `.res-card`, `.milestone`, `.muv-grid`, `.next-sprint`,
`.ship-bar`. `enhanceCodeBlocks()` injects COPY buttons into every `.code-wrap` after each render.

## State management

`localStorage`, loaded into in-memory `Set`s at boot (`loadSet`/`saveSet` in `app.js`):

| Key | Holds |
|---|---|
| `am_done_v1` | cleared lesson ids |
| `am_proof_v1` | checked proof ids (`lessonId:index`) |
| `am_sprint_v1` | sprint checkpoints (`sprintId:index`) + shipped (`sprintId:shipped`) |
| `am_timer_v1` | ship-timer `{startedAt}` |
| `am_pipeline_v1` | venture cards `[{id,text,col}]` |

Readiness % = (done lessons + shipped sprints) / (33 + 14). Reset button clears all five keys.
Writing localStorage directly does NOT update a live page — state flows through the UI handlers.

## APIs

The site calls none (Google Fonts aside). All API usage in the curriculum is content the learner
executes in their own environment.

## Testing

No framework. Procedure (used at tag time, all green):
1. `node --check data.js sprints.js labs.js app.js`
2. Browser console: zero errors/warnings on load and navigation.
3. Route sweep (run in DevTools console):
```js
(async () => { const fails = [];
  const nav = async h => { location.hash = h; await new Promise(r=>setTimeout(r,25)); };
  for (const m of MODULES) { await nav('#/mod/'+m.id);
    for (const l of m.lessons) { await nav('#/lesson/'+m.id+'/'+l.id);
      if (document.querySelector('.viewport h1')?.textContent !== l.title) fails.push(l.id); } }
  for (const s of SPRINTS) { await nav('#/sprint/'+s.id);
    if (!document.getElementById('ship-btn')) fails.push(s.id); }
  for (const l of LABS) { await nav('#/lab/'+l.id);
    if (!document.querySelector('.lab-panel')) fails.push(l.id); }
  console.log(fails.length ? fails : 'ALL ROUTES OK'); })();
```
4. 375px viewport: rail collapses, no horizontal scroll.

## Deployment

Any static host (Vercel / Netlify / GitHub Pages / netlify drop). No build command; publish the
repo root. **Before deploying changed JS/CSS, bump `?v=N` in `index.html`** — python's dev server
and many hosts send weak caching headers and browsers heuristically cache otherwise.

## Local dev

`python3 -m http.server 8123` (also in `.claude/launch.json` as `agentic-mentor`).
