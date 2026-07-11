# Subagent Work Map

A single lead agent (this session) owns architectural consistency, all code integration, and final
verification. Specialist responsibilities were executed as focused passes rather than parallel
spawned agents — the codebase is one small static site, and parallel writers on 4 shared files
would collide (the site's own MOD-03 lesson: "parallel agents must not write to the same files").

| Role (from mission) | Executed as | Output |
|---|---|---|
| Product & UX Audit | Lead pass 1: ran app, read all files | `existing-product-audit.md`, `design-language.md`, `current-learning-model.md`, `current-topic-map.md`, `extension-opportunities.md` |
| Curriculum Integration | Lead pass 2 | `existing-and-new-topic-map.md` (prereqs, no-duplication rules), cross-links in `data.js`/`sprints.js` |
| Rapid-Project Designer | Lead pass 3 | Sprint schema + all 14 sprint time budgets/MUVs (`sprints.js`) |
| Agent Systems Architect | Content authorship | MOD-09/10/12, SPR-02/03/04/08 architectures (loops, evals, runtime adapter) |
| Data & Knowledge Architect | Content authorship | MOD-11, SPR-05/06 (graph schema, vault schema, provenance, export/delete) |
| Integrations Engineer | Content authorship | MOD-13, SPR-09/10/11 (mock-first adapters, approval workflows) |
| Creative-Tools Engineer | Content authorship | SPR-12/13 (video pipeline, 3D with perf/mobile/reduced-motion gates) |
| Security & Reliability Reviewer | Review pass over all sprint content | `security-model.md`; injection/permission/approval sections embedded in MOD-13, SPR-08/09/10/14 |
| QA & Shipping Reviewer | Final pass | Route-by-route runtime verification, console check, mobile check, docs cross-check (final report) |

## File ownership during implementation

| File | Owner | Change type |
|---|---|---|
| `data.js` | Lead | Append MOD-09…14; no edits to existing modules except additive sprint links |
| `sprints.js` | Lead | New file |
| `app.js` | Lead | Add sprint route/renderer/nav/home section; keep existing renderers intact |
| `styles.css` | Lead | Append sprint-specific classes using existing tokens |
| `index.html` | Lead | Add one `<script src="sprints.js">` tag |
| `docs/*` | Lead | New files only |
