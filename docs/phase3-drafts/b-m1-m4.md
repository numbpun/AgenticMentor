### m1l1
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Open any real project you own and run the recon prompt from this lesson on it. Watch the agent open files before answering. Then ask it a follow-up about the code WITHOUT letting it read another file — what happens? Compare the two responses: the grounded one cites files; the ungrounded one guesses. That difference IS the loop.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: What is the core difference between an agent and a chatbot? <span class="dim">An agent acts (reads files, runs code, sees real output) before answering; a chatbot only guesses from what you paste in.</span>
Q2: Which part of the agent anatomy determines what it can or cannot do? <span class="dim">Tools. Without access to a file-reader or bash tool, it cannot do those actions.</span>
Q3: Should you use an agent for every task, and why or why not? <span class="dim">No — workflows (fixed steps) are cheaper. Agents suit multi-step tasks where the path is not obvious upfront.</span></div>

### m1l2
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Take a real small annoyance in your code (a missing validation, a UI rough edge, a TODO comment). Write a vague briefing first ("make this better") and run it. Then stop, rewrite using the 4-part template, and run the same task again. Compare the plans: did the structured briefing cut scope, kill ambiguity, or change what the agent proposes? This is the ROI of 30 seconds of clarity.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: What does DONE WHEN answer that the other three parts do not? <span class="dim">How you both know the task worked — a test passes, a behavior runs, something external and verifiable.</span>
Q2: Why does the lesson emphasize stating DONE before delegating? <span class="dim">If you cannot state it, you are not ready. Vague assignments burn both time and credibility.</span>
Q3: What is Plan Mode, and when should you use it? <span class="dim">It shows the agent's strategy before code gets written — catch a wrong approach in 30 seconds, not after 30 minutes of work.</span></div>

### m2l1
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
In your global ~/.claude/CLAUDE.md, add one "lesson learned" line right now about a mistake an agent made recently (or could have made). Something specific like "never install packages without asking" or "always check for hardcoded API keys". Then in the next session, ask an agent to install a package — watch it ask you instead of just doing it. That one line compounded.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Why is CLAUDE.md a file, not an API setting or config flag? <span class="dim">Files are portable and versionable — every project and session reads the same briefing card, no special infra.</span>
Q2: What goes in your global CLAUDE.md vs a project CLAUDE.md? <span class="dim">Global: who you are and your style rules (always read, explain briefly). Project: stack commands, conventions, gotchas specific to this codebase.</span>
Q3: After an agent makes a mistake twice in a row, what should you do? <span class="dim">Add a one-line rule to CLAUDE.md so it does not happen a third time — cheap training.</span></div>

### m2l2
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Install the code-reviewer agent from this lesson to ~/.claude/agents/code-reviewer.md. Then write a deliberately buggy Python function (off-by-one error, unchecked None, etc.) in a file. Run the command "use the code-reviewer agent on this file". The reviewer should spot the bug without you saying what the bug is. Repeat with a second function to confirm the isolation actually works — your main session stays clean while the reviewer does its messy search work.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: What does the "tools" field in a subagent file accomplish? <span class="dim">It restricts what the agent can do — a read-only reviewer with only Read and Grep cannot accidentally edit or delete files.</span>
Q2: Why run a subagent instead of asking the main session to do the same work? <span class="dim">Isolation — the subagent's searches stay in its context and report back as a summary, instead of flooding your main session.</span>
Q3: When should you use a cheaper model in a subagent, and for what tasks? <span class="dim">Grunt work: classification, extraction, simple reviews — route to Haiku or Sonnet instead of Opus to save 5x per token.</span></div>

### m2l3
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Create ~/.claude/skills/standup/SKILL.md using the template. Inside, write instructions for an agent to read your git log and summarize the week into a short standing update. Then in a real project, type /standup and watch it auto-load and execute. You just eliminated a 5-minute daily routine with a 3-minute skill file. Repeat with one more skill for a procedure you repeat (invoice draft, social post, etc.).</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: How does a skill differ from a subagent? <span class="dim">A skill is a procedure that runs in your current context and you use it repeatedly; a subagent is an isolated worker that reports back.</span>
Q2: What controls whether a skill auto-loads or requires an explicit /command? <span class="dim">The description field — when it says "use before you deploy" and you do, the agent loads it automatically at the right moment.</span>
Q3: Where should you store a skill that all your projects share? <span class="dim">~/.claude/skills/ so every project inherits it; a project-specific skill lives in project/.claude/skills/.</span></div>

### m3l1
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Take a real decision you are facing (what to build, which tool to use, can we launch this). Decompose it into three independent research tasks and write the fan-out prompt from this lesson: "Research these three IN PARALLEL using separate agents: [A], [B], [C]. Each reports back independently, then merge into one recommendation." Run it and time how much faster it is than asking the three questions one at a time. Note: the three tasks must NOT depend on each other's output.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: When does parallel work win, and when does it burn time? <span class="dim">Win: independent reads/audits on different files. Burn: writes to the same files (merge hell) or steps that need each other's output.</span>
Q2: What is the one rule that keeps parallel agents from stepping on each other? <span class="dim">Each worker owns its own territory — separate files, separate repos, or non-overlapping reads only.</span>
Q3: If you have three agents running in parallel and one needs the output of another to proceed, what should you do? <span class="dim">Do not parallelize those two — run them sequentially, or restructure so the parallel tasks truly are independent.</span></div>

### m3l2
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Create two git worktrees on a real project using the commands from this lesson: one for feature-auth, one for feature-ui. Open Claude in each (two terminal tabs). Give each agent a crisp 4-part briefing for different work. Let them both run. While they do, review and steer in whichever tab needs it. When done, merge both branches and run your tests. Time yourself — parallel beats sequential for any non-trivial pair.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: What problem do git worktrees solve? <span class="dim">Multiple working directories from one repo, each on its own branch — two agents can build features without colliding on the same files.</span>
Q2: Can two Claude sessions edit the SAME branch safely, and why or why not? <span class="dim">No — git merges them afterward, but both touching the same files means conflict resolution after. Worktrees give each agent its own branch to avoid that pain.</span>
Q3: After both worktrees finish and branches are ready to merge, what is the ONE command that cleans up each worktree? <span class="dim">git worktree remove ../path-to-worktree</span></div>

### m3l3
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Create STATUS.md in your most active project using the template. Add to that project's CLAUDE.md: "At session start: read STATUS.md. Before ending: update STATUS.md." Run one session and verify: does the agent read it at the start without you asking? Does it update the file with what it did before you say goodbye? If both yes, you have a control tower.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: What belongs in STATUS.md that does not belong in CLAUDE.md? <span class="dim">Status.md holds the current state (active missions, what's done, what's next); CLAUDE.md holds standing rules and conventions.</span>
Q2: Why is naming branches and tabs by mission ("auth", "ui-polish") actually important? <span class="dim">At 3+ parallel workstreams, your brain becomes the bottleneck; naming lets you switch tabs/branches without confusion.</span>
Q3: What is the review cadence — how often should you check on a parallel session? <span class="dim">At natural checkpoints (plan ready, build done), not continuously — trust the done-condition you wrote, and steer when needed.</span></div>

### m4l1
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
At the end of your current (or next) working session, write HANDOFF.md with: (1) what you accomplished (with files), (2) what is in progress and exactly where, (3) open questions, (4) next three concrete steps. Keep it under 30 lines. Then start a fresh session with just "Read HANDOFF.md and continue." Watch it pick up exactly where you left off without you re-explaining anything. Fresh context, zero waste.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Why is the context window like RAM and files like disk? <span class="dim">RAM (context) is fast, expensive, and wiped on restart; disk (CLAUDE.md, STATUS.md) is persistent and survives everything.</span>
Q2: What happens to the model's memory when you start a new session? <span class="dim">Complete reset — it cannot see yesterday's conversation. If it matters, write it to disk before that session ends.</span>
Q3: Why should you finish a session, handoff to disk, then start fresh instead of one 6-hour marathon? <span class="dim">Fresh context beats polluted context; precision degrades in long sessions as old details get compacted; handoff turns knowledge loss into a design.</span></div>

### m4l2
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Create a notes/ folder in your main project. Write one fact-file: notes/db-choice.md with "DECISION: sqlite. WHY: single-server app, &lt;1k users. REVISIT IF: users &gt; 10k or need multi-region." This is one fact, not a transcript. Now ask a fresh session a question that depends on that memory ("Should we use postgres?"). If it reads the note and argues against postgres using YOUR fact, the memory system works.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: What is the difference between a good memory (fact-based) and a bad one (transcript-based)? <span class="dim">Good: "DB: sqlite, reason X, revisit if Y" — searchable and stays true. Bad: long descriptions that rot and cannot be queried.</span>
Q2: Where should a fact-file live, and how should it be named? <span class="dim">notes/[topic].md, one fact per file, human-readable path — so the agent can find and update it.</span>
Q3: What should a fresh session do when you tell it you have made a decision previously? <span class="dim">Read the decision file and check if it applies to the current task before proposing something you already rejected.</span></div>
