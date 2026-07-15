### m5l1
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Pull up your last five model API calls and categorize each one: which model ran it, how many input and output tokens it likely consumed (estimate from message length), and what tier you used. Then re-route your top token-spender to Haiku and note the cost difference. The goal is to feel where your dollars actually go.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: A Sonnet call costs 3x Haiku on input and output. Your recurring daily task runs on Sonnet. What happens to that line of your bill if Haiku scores the same on your eval? <span class="dim">It divides by 3. Run YOUR volume through LAB-B for dollars — ratios are stable, prices drift.</span>
Q2: You're in a tight coding loop with the model (back-and-forth every 30 seconds). How does prompt caching affect your cost over a 20-minute session? <span class="dim">First call full price; subsequent calls in 5min window cost ~90% less. At 40 turns, cached turns cost fraction of fresh parse.</span>
Q3: Your system prompt changed mid-session. What just happened to the cache? <span class="dim">Cache invalidated. The stable prefix broke. Next turn reprocesses everything at full price until cache rebuilds.</span></div>

### m5l2
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Audit your actual agent usage: did you read files with line-number scope or ask for the whole codebase? Batch multiple asks or send separate messages? Use subagents to isolate search junk, or let it flood main context? Track one full session. Then identify your biggest token leak and write the fix into your CLAUDE.md file. Ship the change live and re-run the same task to feel the difference.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: A 40K-token search dump reaches your main context. You re-send it on every turn for 10 more turns. How many times is it billed? <span class="dim">Eleven times: once at full price, ten times cached (~90% off). Moving to subagent saves the ten re-sends entirely.</span>
Q2: You're deciding: batch 5 independent tasks into one message, or send them as five separate messages. Which costs less in tokens and why? <span class="dim">Batch: one parse of system/context. Five separate messages re-parse system context five times. Batch saves 4x context overhead.</span>
Q3: Which model routing mistake wastes the most per month and why? <span class="dim">Running Opus for classify-and-extract tasks: Haiku 5x cheaper, same quality. Five runs/day over a month = hundreds wasted.</span></div>

### m6l1
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Ask your agent a question about a file in your repo it hasn't opened this session. Watch whether it confabulates or opens the file first. Then test the grounding rules: demand a file:line citation for a claim about your code. Finally, ask it to do something and then demand evidence (run output or test result, not reasoning). Note which behaviors stick and which need reminder.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: The agent claims an API endpoint exists in your code. It hasn't read the file. What should you demand before accepting? <span class="dim">First: open the file and cite line. If it doesn't exist, agent admits it instead of guessing shape based on pattern.</span>
Q2: An agent says "the fix should work now." Why is that dangerous and what's the safe response? <span class="dim">Reasoning without evidence. Demand test output or a live run. Belief ≠ verification. Code is the judge.</span>
Q3: You're about to ship code an agent built. Which high-risk zone demands special verification? <span class="dim">Library APIs and versions: verify against live docs with WebFetch. Pattern-guessing can invent methods that don't exist.</span></div>

### m6l2
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Build a small feature with one agent, then invoke your code-reviewer agent on the changes and let it run fully. Compare: how many findings did it catch that the builder missed? Mark each as real bug, style issue, or false positive. Log the count. Then route findings back to the builder to fix. This loop—build, review, fix, you verify—is your quality protocol.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Your builder agent completed a feature. It claims done with evidence. Why shouldn't you accept its own test results as proof? <span class="dim">Same context, same assumptions. Builder-written tests often miss edge cases visible to fresh eyes. Separate reviewer catches blind spots.</span>
Q2: A code reviewer (fresh context, no builder memory) finds two bugs. Your builder insists they're not bugs—just edge cases. What's your tiebreaker? <span class="dim">Run the actual case. Reality (code execution) is the final judge. Both agents' claims are just opinions until verified.</span>
Q3: You're shipping client work. What verification rigor is required and why? <span class="dim">Code-reviewer pass + you run the app yourself + tests must pass. Clients pay premium for reliability; verification IS your moat.</span></div>

### m7l1
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Write a 4-part briefing for a product you could ship in 3 hours (niche calculator, personal landing page, tiny utility tool). Then apply the scope-cut rules brutally: cut every nice-to-have, list v2 ideas in a separate file, and define the ONE action your user will do. Open the Ship Timer lab with your briefing and phase plan. Get comfortable with ruthless scope discipline before the capstone.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Your product idea includes authentication, a database, and payment processing. You want to ship in 3 hours. What must you cut and why? <span class="dim">All three. No backend, no database unless core idea IS backend. Static + localStorage only. Authentication is v2. Move to V2.md.</span>
Q2: During the 3-hour build, you get a great idea for a second feature. When do you add it? <span class="dim">Never, in v1. Write it in V2.md and keep shipping. Shipped-and-imperfect beats perfect-and-local. Feedback loops need a shipped product.</span>
Q3: What's the T-minus sequence and how much time for each phase? <span class="dim">0:00–0:20 scope-cut, 0:20–0:40 scaffold, 0:40–1:50 parallel build, 1:50–2:20 verify, 2:20–2:40 deploy, 2:40–3:00 announce.</span></div>

### m7l2
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Execute the full T-minus capstone: scope a product, build it with agents (use worktrees for parallel work if the repo allows), verify with ship-check + code-reviewer, deploy to a live URL (Vercel/Netlify/GitHub Pages), and write the launch post. Send the post to 5 real humans as DMs. This is the reflex you'll repeat: ship-announce-learn, the same loop that drives MOD-08 revenue.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Your site is built and live, but you skip the announcement. What did you lose? <span class="dim">Feedback, testimonials, and proof of traction. MOD-08 requires users who've seen and tried your work. Silent ships teach nothing.</span>
Q2: You deployed but ship-timer ran out. The feature isn't perfect. Do you hold and polish, or ship? <span class="dim">Ship. Whatever state v1 is in, it's live. Perfection is local. Real users and iteration beat pre-launch polish.</span>
Q3: Three people replied to your launch post saying "this breaks on mobile." What's your next move? <span class="dim">Log it, fix in v1.1, ship. OR add to V2.md if large. Fast response loop + quick iteration is your competitive edge.</span></div>

### m8l1
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Score all five monetization plays (productized service, 3D sites, explainer videos, MCP automation, micro-SaaS) on: (a) do you enjoy it, (b) do you know anyone who'd buy, (c) can you demo it this week. Highest score wins. Commit to that play for 30 days. Add to your Venture Pipeline: the play, 3 concrete offer ideas, and your first-dollar target date. This board is now your revenue dashboard, not a feature backlog.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: You built a 3-hour 3D site for a test client. It took 3 hours so you quote $99. Is that pricing? Why or why not? <span class="dim">No. Price the outcome (agency quotes $8k), not your hours. 3 hours is margin. Your speed is an advantage, never a discount justification.</span>
Q2: A client asks for a $2k project vs a $300/mo retainer. Which is worth more and why? <span class="dim">Retainer. Compounds over time, predictable, proves you to next client. $300/mo × 12 months = $3.6k plus repeat leverage.</span>
Q3: Your verification protocol (MOD-06 + adversarial review + human QA) is positioned how in your pitch? <span class="dim">As the moat. Anyone can prompt. Your reliability IS the product: "every deliverable passes AI review + human QA, guaranteed."</span></div>

### m8l2
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Use the Three.js prompt from the lesson to brief your agent on a personalized 3D scene: your product, your name, your color palette, one specific effect (particles, fog, rotation, mouse-follow). Build it via T-minus ship: scaffold, iterate on art direction (ask for more fog, slower spin, gold particles), verify 60fps + mobile fallback, deploy to a live URL. This site becomes your pitch deck—every client sees it before the pitch.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Three.js allows your agent to render premium interactive sites. What does your agent NOT need to know to deliver this, and why? <span class="dim">WebGL internals. Agent learns Three.js API fluently. You provide taste + direction ("more gold", "slower"). Collaboration, not mastery.</span>
Q2: A client wants their 3D site mobile-friendly. What's the fallback strategy? <span class="dim">Detect device; serve static image + button linking to desktop version, OR simplified 2D layout on small screens. 60fps on laptop, graceful downgrade.</span>
Q3: Who buys personalized 3D sites and why does that overlap with other MOD-08 plays? <span class="dim">Creators, brands, local businesses, agencies (white-label). Same clients buy explainer videos and personalized services—one demo scales.</span></div>

### m8l3
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Build a 30-second Remotion video for your MOD-07 product (or your 3D site as subject). Brief your agent on scenes: hook text, feature cards sliding up, logo + CTA with spring easing. Iterate on pacing and timing in the preview—this is art direction, not coding. Render the final MP4, post it publicly, add "launch video offer" to your pipeline as Built. This video is a reusable sales asset.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Remotion renders videos as React components. Why is this a business model, not just a novelty? <span class="dim">Parameterization: one template + data file = 100 personalized videos. Scalable, no timeline re-rendering. That's a product, not a gig.</span>
Q2: You post a launch video for your 3D site. Compared to a static screenshot, what's the monetization edge? <span class="dim">Wow factor + proof of motion/interactivity. Same clients pay $500+ for agency motion graphics. Your agent-built videos command premium.</span>
Q3: Should you learn Remotion deeply before pitching video services, and why or why not? <span class="dim">No. Agent handles code. But learn pacing/easing/animation fundamentals so you art-direct confidently. Taste > technical mastery.</span></div>

### m8l4
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Add one MCP server to your setup (GitHub is easiest: claude mcp add github). Run one real task through it with your agent (list open issues, draft fixes for the two easiest). Then write your 4-line outreach template and have your agent draft 5 personalized versions for 5 real prospects (research-scout finds personalization angles). Send all 5 today. Log on pipeline as Pitched. You just commanded agents to build, sell, and prospect.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: MCP connects agents to business tools (Slack, GitHub, Notion, etc.). What two business models does this unlock for you? <span class="dim">Personal leverage (agent manages your own calendar/issues) and service business (retainer: wire an agent into client's tools for $500 setup + monthly).</span>
Q2: Your 4-line outreach DM mentions your demo URL. Why is that URL load-bearing and not optional? <span class="dim">The URL does the selling. It proves capability, shows taste, eliminates "explain what you do." Prospects click and understand in 10 seconds.</span>
Q3: You send 5 DMs with your demo URL. One replies "free work for testimonial?" on your first pitch. Should you do it? <span class="dim">Yes, but log it. Free-for-testimonial is launch capital: credibility for the second client, whom you charge. Compounding starts here.</span></div>
