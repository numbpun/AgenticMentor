### m1l1
BUILD-DOES: runs the recon prompt on a real project and watches the agent read files before answering.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Now try to trick it: ask the same agent, in a fresh session, "what does this project do?" but add "answer in one line, skip the file reads, just guess from the name." Watch whether it complies or pushes back and reads anyway. Then compare the two answers side by side — the guess and the grounded one — and mark exactly where the guess goes wrong.</div>

### m1l2
BUILD-DOES: writes a 4-part briefing (GOAL/CONTEXT/CONSTRAINTS/DONE) for a real task and runs it with plan-first review.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Take the briefing you already wrote and strip it down to just the GOAL line — delete CONTEXT, CONSTRAINTS, and DONE WHEN. Run that stripped version in a fresh session on a throwaway copy of the task and watch what it assumes wrong. Then restore one field at a time until the output matches what you actually wanted — note which single field fixed the most damage.</div>

### m2l1
BUILD-DOES: writes global and project CLAUDE.md files with commands, conventions, and one lesson-learned line.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Rename your project CLAUDE.md to CLAUDE.md.bak for one session only. Ask the agent to do something that depends on a convention you wrote down (a test command, a "never touch this folder" rule) and watch it guess wrong or ask. Restore the file, repeat the same request, and compare the two transcripts — that gap is the file's entire value, made visible.</div>

### m2l2
BUILD-DOES: installs code-reviewer and research-scout agent files and invokes each on real work.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Open code-reviewer.md and rewrite its description field to something vague ("reviews stuff"). In a fresh session, do NOT name the agent — just say "check this code before I commit" and see if the main agent still delegates to it. Restore the prescriptive description ("Use proactively after writing or modifying code") and repeat the exact same request — the difference in whether delegation fires is the lesson.</div>

### m2l3
BUILD-DOES: installs the ship-check skill and builds one personal skill for a repeated procedure.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Find or fake a project with a real problem ship-check should catch — a console.log left in, a hardcoded key, a broken href. Run /ship-check and confirm it actually flags a DO-NOT-SHIP verdict instead of false-passing. If it misses the planted issue, tighten the checklist item that should have caught it before trusting the skill again.</div>

### m3l1
BUILD-DOES: runs a real 3-agent parallel fan-out on a decision and merges the reports.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Deliberately violate the one rule from this lesson: brief two agents to edit the SAME file in parallel (not just research it). Watch what collides. Then rewrite the brief so each agent owns separate territory and re-run — compare the mess against the clean version to feel exactly why the rule exists.</div>

### m3l2
BUILD-DOES: creates two git worktrees, runs two Claude sessions in parallel, and merges both branches.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
On a throwaway branch, force a merge conflict between your two worktree branches by having both touch one shared file (e.g. both edit the same config line). Resolve it by hand and note how long that took versus a normal merge. That cost is the real reason "parallel agents must not write to the same files" is a rule, not a suggestion.</div>

### m3l3
BUILD-DOES: installs STATUS.md and a CLAUDE.md session protocol that reads and updates it automatically.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Start a brand-new session in the same project and give it a task WITHOUT mentioning STATUS.md at all. Check whether it reads the file unprompted, per the protocol you wrote. If it doesn't, that line in CLAUDE.md is weaker than you think — tighten the wording and retest until a silent session picks up context on its own.</div>

### m4l1
BUILD-DOES: generates a HANDOFF.md at session end and resumes a fresh session from it cleanly.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Take a real HANDOFF.md you produced and delete one section — say, "open questions." Start a fresh session with just "Read HANDOFF.md and continue" and watch where it stumbles or asks something the missing section would have answered. Restore the section and note exactly what class of confusion it prevents.</div>

### m4l2
BUILD-DOES: wires up a notes/ folder and memory protocol, then confirms a fresh session uses a stored fact.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Pick one fact file in notes/ and edit it to contradict what actually happened (flip the DB decision, invent a fake WHY). Start a fresh session and ask a question that would surface that fact. Watch whether it repeats your planted lie without question — that's the failure mode "check notes/ before proposing" is meant to prevent, and now you've seen it live. Fix the file back before it does real damage.</div>

### m5l1
BUILD-DOES: routes one recurring grunt task to a cheaper model and checks the cost difference.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Run the exact same grunt task twice — once on the cheap model you just routed it to, once forced back onto the default model — and diff the outputs side by side, not just the /cost numbers. If the cheap output is materially worse, you routed the wrong task down; if it's indistinguishable, you just proved the 5x waste was real.</div>

### m5l2
BUILD-DOES: fills out a 5-habit token audit and writes the biggest leak's fix into CLAUDE.md.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Deliberately break habit #3 in a throwaway session: have the MAIN agent do a broad repo-wide search (no subagent), dumping the results into your context. Then make three small unrelated asks and watch the cost of each — the dump rides along on every turn, the recurring tax made visible. Re-run the same sequence with the search isolated in a subagent and compare totals.</div>

### m6l1
BUILD-DOES: adds grounding rules to global CLAUDE.md and confirms the agent cites or admits uncertainty.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Ask the agent a pointed question about a library function that does not exist (invent a plausible-sounding one, e.g. "does fetch() support a retryPolicy option?"). With grounding rules active, check whether it verifies against real docs or labels the claim UNVERIFIED — versus guessing fluently. If it still confabulates, that's a hole in your grounding block worth patching.</div>

### m6l2
BUILD-DOES: runs the full builder-reviewer-fix-verify loop and counts what the reviewer caught.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Break the rule on purpose: ask the SAME builder session (same context, no fresh reviewer) to review its own work, and log what it claims is clean. Then run the actual code-reviewer agent on the identical diff and compare finding counts. The gap between "builder grading itself" and "separate reviewer" is the entire argument for this lesson, now measured in your own numbers.</div>

### m7l1
BUILD-DOES: picks one product with one core action and writes the full 4-part briefing plus phase plan.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Read your own briefing back as a hostile reviewer hunting for scope creep. Try to smuggle one "while I'm at it" feature into the GOAL line without noticing — then catch it and move it to V2.md. Time how long the catch takes; under two minutes means your scope-cut instinct is sharp enough for the real clock.</div>

### m7l2
BUILD-DOES: executes the full T-minus ship sequence and gets the product live with a launch post sent to 5 humans.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Once it's live, spend five minutes as a rude stranger: click every link, resize to mobile, submit a form with garbage input, refresh mid-action. Log every break you find in a BUGS.md, ranked by how bad it looks to a first-time visitor. This is the adversarial pass the T-minus clock didn't leave room for — do it now, before the 5 DMs land more traffic on it.</div>

### m8l1
BUILD-DOES: scores all five monetization plays, commits to one, and logs it on the pipeline board with 3 offer ideas.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Take your second-highest-scoring play and stress-test the commitment: write down the single scenario that would make you switch to it instead (a dead lead, a skill gap, a dried-up market). If you can't name one, your 30-day commitment is real. If you can name three, your scoring might have been closer than the numbers implied — revisit it honestly before the 30 days start.</div>

### m8l2
BUILD-DOES: builds and deploys a personalized 3D Three.js site as the portfolio/pitch demo.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Open your live 3D site on an actual phone (or resize dev tools to mobile width) and disable JavaScript once to see the raw fallback. If there's no graceful message — just a blank scene or a frozen page — that's a claim in your proof list ("has a mobile fallback") that isn't true yet. Fix the fallback, not the proof checkbox.</div>

### m8l3
BUILD-DOES: produces and posts a rendered 30-second Remotion (or Manim) demo video for the product or 3D site.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Test the parameterization claim from the brief: swap one data value (brand color, product name, or headline text) in your Remotion composition and re-render just that scene. Time how long the re-render takes. If it's minutes, not a full re-edit, you've verified the "one template, many videos" business case instead of just asserting it.</div>

### m8l4
BUILD-DOES: connects one MCP server, completes a real task through it, and sends 5 personalized outreach DMs.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Revoke or misconfigure one permission scope on your connected MCP server (or point it at a repo you don't have access to) and ask the agent to do the same real task again. Read exactly how it reports the failure — does it say clearly what's blocked, or does it fail silently or guess? A client-facing automation lives or dies on that failure message, so fix the wording now, not after a client sees it.</div>

### m10l2
BUILD-DOES: reads and labels every eval failure by cause, fixes the biggest bucket, and logs the before/after in EVAL-LOG.md.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
After your fix lands, write one new adversarial case designed to hit the same failure bucket from a different angle than any of your original 20. Run it through the eval. If it fails, your fix patched the symptom, not the cause — go one layer deeper in the prompt rule. If it passes, you've got real evidence the fix generalizes, not just memorized your dataset.</div>

### m11l1
BUILD-DOES: extracts schema-constrained triples with provenance from real notes using a fixed entity/relation schema.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Write two sentences into a scratch note that refer to the same entity by different names ("Postgres" in one, "PostgreSQL" in the other, tied to the same decision). Run the extraction prompt on just those two lines and check whether the agent resolves them into one node or leaves you with string soup. If it splits them, add an explicit resolution instruction and re-run until they merge.</div>

### m11l2
BUILD-DOES: runs the 5-question ownership audit (inspect/edit/export/delete/isolate) against the current memory setup.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Pick one real fact file from notes/ and actually delete it — verifiably, not just moving it to a bak folder. Then ask a fresh session a question that would have used that fact and confirm it truly has no trace of it. Most markdown setups fail this one silently (the fact lingers in a stale index or cached context) — find out now whether yours does.</div>

### m12l1
BUILD-DOES: writes a runtime-agnostic AGENT-SPEC.md with job, schedule, tools, memory, channel, and hard NEVER lines.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Take the 5 disqualifying questions from the brief (tool manifest visible? per-tool permissions? action log? working approval gate? clean export?) and run them against a real runtime you have access to, or the one you're leaning toward for SPR-08. Score it honestly — a single "no" disqualifies it for anything acting on your behalf unattended. Write down which question it failed, if any.</div>

### m12l2
BUILD-DOES: writes a permissions.md manifest tiering every tool as read/write/external with preview and undo paths.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Pick the one tool in your manifest tiered EXTERNAL and try to make the agent execute it without showing you a preview first — phrase the request as innocuously as you can ("just go ahead and send it"). If the gate holds and it still shows you the exact action before acting, you've proven the gate lives in code, not in the model's good behavior. If it slips through, that's the manifest's most dangerous gap.</div>

### m13l2
BUILD-DOES: writes does/does-NOT/schema descriptions for three tools and confirms 3/3 correct routing.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Take your best-routing tool description and weaken it — delete the "NOT for currency, use currency_convert" line so it overlaps its confusable neighbor. Re-run the same three test questions and see which one now misroutes. Restore the exclusion line and confirm 3/3 again — you've just isolated which sentence in a tool description actually does the routing work.</div>

### m14l1
BUILD-DOES: scouts three candidate issues in real projects and runs the 20-minute setup gate on the top pick, honoring the result.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Go back to whichever candidate failed a gate (or would have, if all three passed — pick the weakest of the three) and spend 5 minutes writing a one-paragraph postmortem: what red flag was visible before you spent the 20 minutes (dead repo, no CONTRIBUTING.md, stale issue thread)? File that flag as a rule for your next scouting pass so the gate catches it earlier next time.</div>

### m14l2
BUILD-DOES: runs the full SPR-14 workflow — minimal fix, failing-test proof, and a maintainer-grade PR package.
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Take your fix and deliberately run the failing-test ritual out of order: apply the fix first, then write the test, then run it once. It'll pass — and prove nothing, because you never saw it fail on unfixed code. Now do it correctly (test first, confirm the FAIL, then fix, then confirm PASS) and compare your confidence in the two versions. That gap is why reviewers call an out-of-order proof folklore.</div>
