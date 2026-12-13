/* Agentic Mentor — Design & Ship Apps with AI (Phase 2). Pushes into MODULES/SPRINTS/RESOURCES. */

MODULES.push(

/* ================= MOD-15 ================= */
{
  id: "m15", code: "MOD-15", num: "15",
  title: "AI-Assisted Product Design",
  blurb: "Turn a vague idea into a product brief and design system an AI can actually build from — then run the Claude Code design workflow without wrecking working code.",
  objective: "Stop shipping the generic AI aesthetic. Learn to specify design decisions BEFORE generation, so the model executes your taste instead of averaging everyone else's.",
  prereqs: ["m7"],
  timeEst: "~1.5 HRS",
  lessons: [
    {
      id: "m15l1",
      title: "From vague idea to product brief",
      sub: "AI fills every gap you leave with the statistical average of every app it's seen. The brief is how you leave no gaps.",
      brief: `
<p>Ask an AI tool to "build me a landing page for my app" and you will get the same page everyone gets: centered hero, purple gradient, three feature cards with emoji icons, a pricing table with fake tiers, buttons that go nowhere. It's not that the model is bad at design — it's that <strong>you didn't make any design decisions, so it averaged everyone else's.</strong></p>
<p>This lesson is for anyone shipping product UI with AI tools — Claude Code, v0, Lovable, Bolt, any of them. The fix is the same everywhere: a product brief written before the first prompt. When NOT to bother: throwaway internal scripts and one-off dashboards for yourself. A brief for an audience of one is procrastination.</p>
<div class="callout intel"><span class="co-label">CORE EQUATION</span>
Output quality = your decisions ÷ decisions left to the model. Every unmade decision (who is this for? what's the one action? what does it look like?) gets filled with the most statistically common answer — which is, by definition, generic.</div>
<h3>The four known failure patterns</h3>
<table class="tbl">
<tr><th>Failure</th><th>What it looks like</th><th>Root cause</th></tr>
<tr><td>Generic AI aesthetic</td><td>Purple gradients, glassy cards, emoji icons, the same font everywhere</td><td>No visual references given — model defaults to its average</td></tr>
<tr><td>Inconsistent spacing</td><td>16px here, 13px there, sections that don't line up</td><td>No spacing scale specified; each generation invents its own</td></tr>
<tr><td>Fake data</td><td>"John Doe", "Lorem ipsum", placeholder charts</td><td>No real content provided — the model can't invent your product</td></tr>
<tr><td>Dead buttons</td><td>CTAs that link to "#", forms that submit nowhere</td><td>Scope never stated: is this a mockup or a working page?</td></tr>
</table>
<h3>The brief — five sections, one page</h3>
<ul>
<li><strong>Problem.</strong> One sentence. What painful thing does this fix? If you can't write it, you're building a solution hunting for a problem.</li>
<li><strong>Target user.</strong> A specific person, not "everyone". "Freelance designers who invoice monthly" beats "professionals". The user determines tone, density, and what the page must prove.</li>
<li><strong>User journey.</strong> The 3–5 steps from landing to done. Land → understand in 5 seconds → see proof → take THE action. One primary action per screen — pick it now.</li>
<li><strong>Scope.</strong> Two lists: IN (what must work — real links, real form, real copy) and OUT (what's explicitly fake or absent in v1). This kills the dead-button problem: anything not wired up is either cut or labeled.</li>
<li><strong>Visual references.</strong> 2–3 screenshots of products whose look you want, with one sentence each on WHAT you're stealing (the spacing, the type scale, the color restraint). "Make it clean and modern" is not a reference; a screenshot of Linear's pricing page is.</li>
</ul>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Open any AI-generated landing page you've made (or generate one with a lazy one-line prompt). Audit it against the four failure patterns above. Count the failures. Then write the one sentence that would have prevented each — that sentence belongs in the brief section it maps to. Keep the list; you'll reuse it in the sprint.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
1. Your generated page has three different button styles. Which brief section was missing? <span class="dim">Visual references / design constraints — no single source of truth for what a button looks like.</span><br>
2. A stakeholder clicks "Start free trial" and nothing happens. Brief failure or model failure? <span class="dim">Brief failure — scope never declared whether CTAs are wired or labeled as mock.</span><br>
3. Why is "professionals aged 25–45" a useless target user? <span class="dim">It excludes nobody, so it decides nothing — tone, density, and proof points all stay generic.</span></div>`,
      build: {
        title: "Write a one-page product brief",
        time: "EST. 20 MIN",
        html: `
<p>Pick a real or imagined product (you'll build its page in SPR-15). Write the brief in a file:</p>
<div class="code-wrap"><div class="code-title">BRIEF.md</div>
<pre># [Product name]
PROBLEM:     [one sentence — the pain]
USER:        [one specific person, their context]
JOURNEY:     land -> [understand what in 5s] -> [see what proof] -> [ONE action]
IN SCOPE:    [what genuinely works in v1]
OUT:         [what is absent or labeled mock]
REFERENCES:  [2-3 product screenshots + what you're stealing from each]</pre></div>
<p>Test it: hand the brief to someone (or a fresh Claude session) and ask "describe the page this produces." If the answer could describe any generic SaaS page, the brief has gaps. Sharpen until the description sounds like YOUR product.</p>`
      },
      proof: [
        "I wrote a one-page brief with problem, user, journey, scope, and visual references",
        "I audited a generated page against the four failure patterns and traced each failure to a missing brief section",
        "A fresh reader described my intended page back to me and it wasn't generic"
      ],
      resources: [
        { type: "docs", title: "Claude Code — common workflows", desc: "Official recipes including using screenshots and mockups as context for generation.", url: "https://code.claude.com/docs/en/common-workflows", src: "code.claude.com" },
        { type: "docs", title: "Lovable — best practices", desc: "Official guidance: knowledge files, verbose prompts, and screenshots produce better output. The brief idea, validated by a builder vendor.", url: "https://docs.lovable.dev/tips-tricks/best-practice", src: "docs.lovable.dev" }
      ]
    },
    {
      id: "m15l2",
      title: "Design systems for AI builds",
      sub: "Tokens, type, color, states, accessibility, performance — decisions made once, so every generation agrees with the last one.",
      brief: `
<p>The reason AI-built UIs drift into inconsistency: every generation is a fresh roll of the dice. Ask for a settings page today and a profile page tomorrow, and you'll get two apps that happen to share a repo. A <strong>design system</strong> is the fix — a small set of decisions written down once, that every prompt and every generation must obey.</p>
<p>You don't need a corporate 200-page system. You need one file. Here's what goes in it:</p>
<h3>Design tokens — the atoms</h3>
<div class="code-wrap"><div class="code-title">DESIGN.md — the token block</div>
<pre>COLORS     bg: #0f1115   surface: #1a1d23   text: #e8eaed
           accent: #4f8cff (ONE accent. resist a second.)
           danger: #e5484d
TYPE       font: one family (system stack is fine)
           scale: 14 / 16 / 20 / 28 / 40  (5 sizes, no others)
SPACING    scale: 4 / 8 / 16 / 24 / 40 / 64  (multiples only)
RADIUS     one value everywhere (e.g. 8px)
BORDERS    one width, one color</pre></div>
<p>Tokens turn "make it consistent" (unenforceable vibes) into "only these values exist" (checkable rule). When a generation uses 13px spacing, that's now a bug you can point at.</p>
<h3>Visual hierarchy — three levers</h3>
<p>Every screen answers "what do I look at first?" using exactly three tools: <strong>size</strong> (bigger = more important), <strong>weight/contrast</strong> (bolder and brighter draws the eye), <strong>space</strong> (isolation = emphasis). If everything is big, bold, and boxed, nothing is important. One primary action per screen gets the accent color; everything else doesn't.</p>
<h3>Component inventory</h3>
<p>List the 6–10 components your product actually needs (button, input, card, nav, table, modal...) and define each ONCE: variants (primary/secondary/ghost), sizes, states (hover, focus, disabled). AI tools invent a new button every time you don't say "use the existing button."</p>
<h3>The states nobody prompts for</h3>
<table class="tbl">
<tr><th>State</th><th>The question</th><th>Default if unspecified</th></tr>
<tr><td>Responsive</td><td>What does this do at 375px wide?</td><td>Desktop layout crushed into a column, or horizontal scroll</td></tr>
<tr><td>Empty</td><td>What shows before there's any data?</td><td>A blank void or a crash</td></tr>
<tr><td>Loading</td><td>What shows during the wait?</td><td>Nothing — the app looks frozen</td></tr>
<tr><td>Error</td><td>What does the user see when it fails?</td><td>Silent failure or a raw stack trace</td></tr>
</table>
<p>Real products live in these states most of the time. Specify them in the system, and demand them in prompts.</p>
<h3>Accessibility and performance — the basics that are cheap now, expensive later</h3>
<ul>
<li><strong>Contrast:</strong> body text needs 4.5:1 against its background (WCAG AA). Check with any contrast checker — muted-gray-on-dark aesthetics fail this constantly.</li>
<li><strong>Alt text</strong> on meaningful images; empty alt on decorative ones.</li>
<li><strong>Focus visibility:</strong> tab through the page — you must always SEE where you are. AI-generated CSS loves to remove outlines.</li>
<li><strong>Semantic structure:</strong> one h1, real buttons (not clickable divs), labels on inputs.</li>
<li><strong>Performance:</strong> compress images (largest lever by far), set width/height on them (kills layout shift), don't ship a framework for a static page. Lighthouse (in Chrome DevTools) scores all of this in one click.</li>
</ul>
<div class="callout danger"><span class="co-label">FAILURE MODE</span>
Accessibility retrofits cost 10x. An inaccessible color palette is a find-and-replace on day one and a full redesign in month three — every component inherited the bad contrast. Put contrast-checked colors in the tokens and the problem can't propagate.</div>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Open a site you admire in DevTools. Extract its actual system: how many font sizes does the page really use? How many spacing values? How many accent colors? (Good products: shockingly few.) Then run Lighthouse on it and on your last AI-generated page. Compare the accessibility scores and read WHY points were lost.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
1. Your app has 11 font sizes. What's the fix and where does it live? <span class="dim">Collapse to a 5-size scale, written in DESIGN.md tokens — then every future prompt references it.</span><br>
2. Which is a design-system rule: "buttons should look clickable" or "primary buttons use accent bg, 16px text, 8px radius"? <span class="dim">The second — rules must be checkable, not vibes.</span><br>
3. A page looks perfect with data. What three states are probably broken? <span class="dim">Empty, loading, error — nobody prompted for them.</span></div>`,
      build: {
        title: "Write DESIGN.md for your brief",
        time: "EST. 20 MIN",
        html: `
<p>For the product you briefed in m15l1, write the system file:</p>
<div class="code-wrap"><div class="code-title">DESIGN.md</div>
<pre># Design system — [product]
TOKENS      [colors (check contrast!), type scale, spacing scale, radius]
HIERARCHY   [the ONE primary action per screen; what gets accent color]
COMPONENTS  [6-10 components, each with variants + states, defined once]
STATES      [empty / loading / error copy for each data-driven view]
RULES       [only token values exist; one accent; focus always visible;
             every image has alt + dimensions]</pre></div>
<p>Steal token values from your visual references (DevTools → computed styles) rather than inventing them. Verify your text/bg pairs hit 4.5:1 before writing them down — a contrast checker takes 30 seconds per pair.</p>`
      },
      proof: [
        "I wrote a DESIGN.md with tokens, component inventory, and state definitions",
        "Every text/background pair in my tokens passes 4.5:1 contrast",
        "I ran Lighthouse on a real page and can name why it lost accessibility points"
      ],
      resources: [
        { type: "docs", title: "web.dev — Learn Accessibility", desc: "Google's free evergreen course: contrast, focus, semantics, testing. The reference for the basics taught here.", url: "https://web.dev/learn/accessibility", src: "web.dev" },
        { type: "docs", title: "Lighthouse overview", desc: "Official docs for the audit tool you'll run on every build: performance, accessibility, SEO in one click.", url: "https://developer.chrome.com/docs/lighthouse/overview", src: "developer.chrome.com" },
        { type: "docs", title: "v0 — design systems", desc: "How a commercial AI builder consumes design systems (tokens, component registries) — proof this lesson's artifacts are what the tools actually want. Page notes a 2.0 workflow is current.", url: "https://v0.app/docs/design-systems", src: "v0.app" }
      ]
    },
    {
      id: "m15l3",
      title: "The Claude Code design workflow",
      sub: "Inspect, plan, constrain, iterate in small diffs, verify visually. The loop that improves a UI without destroying it.",
      brief: `
<p>You have a brief (m15l1) and a system (m15l2). Now the execution workflow — because the #1 way people wreck a working app with AI is prompting "redesign this" and accepting a 400-line rewrite they can't review. The workflow below is the same loop discipline from MOD-09, aimed at pixels.</p>
<div class="code-wrap"><div class="code-title">THE DESIGN LOOP — one iteration</div>
<pre>INSPECT    read the repo + run the app BEFORE asking for changes
PLAN       plan mode: proposal first, no edits yet
CONSTRAIN  brief + DESIGN.md + CLAUDE.md rules in context
EXECUTE    ONE change, smallest diff that achieves it
VERIFY     look at the rendered result (you AND the agent)
CHECKPOINT git commit -> next iteration (or git checkout -> retry)</pre></div>
<h3>Inspect before you prompt</h3>
<p>Start every session on an existing app with "give me an overview of this codebase — where do styles live, what components exist?" An agent that knows a Button component exists will reuse it; one that doesn't will invent button #4. Same for you: run the app and screenshot the current state — that's your "before."</p>
<h3>Plan mode before edits</h3>
<p>For anything beyond a one-line tweak, use plan mode (Shift+Tab in Claude Code): the agent proposes what it will change and you approve before anything touches disk. Design changes are where plan mode earns its keep — "I'll restructure your CSS into utility classes" is a proposal you want to veto BEFORE it happens, not revert after.</p>
<h3>Constraints live in CLAUDE.md</h3>
<p>You learned CLAUDE.md mechanics in m2l1 — this is what to put in it for design work: your token values, "reuse existing components before creating new ones," "only spacing-scale values," "never remove focus outlines," "don't rewrite working files — smallest diff that achieves the change." Now every session enforces your system without you re-pasting it.</p>
<h3>Screenshots are first-class context</h3>
<p>Claude Code accepts images: drag one in or paste with ctrl+v. Two killer uses: <strong>references</strong> ("match this spacing and type treatment" + screenshot of the product you admire) and <strong>bug reports</strong> ("here's the rendered page — the cards are misaligned, fix it" + screenshot of YOUR app). A screenshot of the actual rendered output beats any verbal description of it. Close the loop: ask the agent to open/screenshot the rendered page itself where its tooling allows, and to compare against the reference.</p>
<h3>Iterate without destroying working code</h3>
<ul>
<li><strong>One change per prompt.</strong> "Fix header spacing" then "then the hero type" — not "polish everything."</li>
<li><strong>Git checkpoint before each iteration.</strong> Commit when a state is good. A bad generation becomes git checkout, not archaeology.</li>
<li><strong>Say "don't rewrite" explicitly.</strong> "Adjust the existing CSS — do not restructure or rewrite the file" changes agent behavior dramatically.</li>
<li><strong>Review the diff, not the description.</strong> The agent saying "I updated the spacing" is a claim; git diff is the evidence. A 300-line diff for a spacing fix means it rewrote things — reject and re-prompt.</li>
</ul>
<h3>Scale it: subagents and skills</h3>
<p>Once the loop works manually, package it (mechanics in m2l2/m2l3): a <strong>frontend subagent</strong> whose prompt bakes in your DESIGN.md so main-context prompts stay short, and a reusable <strong>design-review skill</strong> — a checklist pass (tokens only? states present? contrast? focus? diff small?) you invoke after every design change instead of remembering to.</p>
<h3>Troubleshooting</h3>
<table class="tbl">
<tr><th>Symptom</th><th>Likely cause</th><th>Fix</th></tr>
<tr><td>Agent rewrote the whole file for a small tweak</td><td>No "smallest diff" instruction; no plan approval</td><td>git checkout, add don't-rewrite rule to CLAUDE.md, retry in plan mode</td></tr>
<tr><td>Style change has no visible effect</td><td>Edited a file that isn't loaded, or a more specific selector wins</td><td>DevTools → inspect element → see which rule actually applies and from which file</td></tr>
<tr><td>Generic AI aesthetic keeps returning</td><td>Constraints in chat history, not in CLAUDE.md — new sessions forget</td><td>Move tokens + rules into CLAUDE.md so every session loads them</td></tr>
<tr><td>Looks right on desktop, broken on mobile</td><td>Nobody verified at mobile width</td><td>Add 375px check to every iteration's VERIFY step; give the agent a mobile screenshot</td></tr>
<tr><td>Agent claims "done", page looks the same</td><td>Verification by self-report (MOD-09's cardinal sin)</td><td>You look at the render; make screenshot-compare the done-condition</td></tr>
</table>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Break-and-fix: on any working page, ask (without plan mode, no constraints) for a full visual redesign, and watch the damage in git diff. Revert. Now do it the workflow way: plan mode, DESIGN.md in context, one change, "don't rewrite." Compare the two diffs — the size difference is the lesson.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
1. The agent proposes touching 9 files to change button colors. What went wrong upstream? <span class="dim">No component reuse — 9 button implementations exist. Fix the inventory first, then colors change in one place.</span><br>
2. Where do design constraints go so they survive across sessions? <span class="dim">CLAUDE.md (m2l1) — chat context dies with the session.</span><br>
3. What's the design-work equivalent of "tests pass"? <span class="dim">Visual verification of the rendered app against the reference — by human eyes or screenshot compare, never the agent's self-report.</span></div>`,
      build: {
        title: "Run one disciplined design iteration",
        time: "EST. 25 MIN",
        html: `
<p>Take any existing page you've built (SPR-01's UI works). First, append your rules to the project CLAUDE.md:</p>
<div class="code-wrap"><div class="code-title">append to project CLAUDE.md</div>
<pre>## Design rules
- Tokens: [paste your DESIGN.md token block]
- Reuse existing components; never create a duplicate
- Smallest diff that achieves the change; never rewrite
  a working file wholesale
- Never remove focus outlines
- After visual changes, list what to verify at 1280px and 375px</pre></div>
<p>Then run one full loop: screenshot the current page (your "before") → enter plan mode → paste a reference screenshot + ONE improvement request → approve the plan → review the diff line by line → verify the render at both widths → commit. If the diff is bigger than the request, reject it and re-prompt with "don't rewrite" — experiencing one rejection is the point.</p>`
      },
      proof: [
        "My design constraints live in a project CLAUDE.md, not chat history",
        "I ran a full loop: plan mode, reference screenshot, small approved diff, visual verify at two widths, commit",
        "I rejected (or would recognize) a rewrite-sized diff for a tweak-sized request"
      ],
      resources: [
        { type: "docs", title: "Claude Code — common workflows", desc: "The official versions of this lesson's moves: plan mode, working with images, codebase overview prompts, subagent delegation.", url: "https://code.claude.com/docs/en/common-workflows", src: "code.claude.com" },
        { type: "docs", title: "Claude Code — memory & CLAUDE.md", desc: "Full reference for CLAUDE.md scoping and writing effective instructions — where your design rules live.", url: "https://code.claude.com/docs/en/memory", src: "code.claude.com" }
      ]
    }
  ]
},

/* ================= MOD-16 ================= */
{
  id: "m16", code: "MOD-16", num: "16",
  title: "AI App Builders: v0, Lovable, Bolt",
  blurb: "What the prompt-to-app builders actually are, how to compare them honestly, and how to walk builder output into a real product you own.",
  objective: "Evaluate any AI app builder on axes that matter — speed, ownership, lock-in — and know when a builder beats Claude Code, when it doesn't, and how to exit with your code.",
  prereqs: ["m15"],
  timeEst: "~1 HR",
  lessons: [
    {
      id: "m16l1",
      title: "The builder landscape",
      sub: "Three prompt-to-app platforms, one honest comparison framework. Spoiler: there is no universal winner.",
      brief: `
<p>AI app builders take a prompt and return a running application — UI, and increasingly backend, database, and hosting. They matter to you for two reasons: they're the fastest path from idea to clickable demo that exists, and clients will ask you about them. The three you'll actually encounter:</p>
<ul>
<li><strong>v0</strong> (Vercel) — an AI agent for building full-stack apps, strongest in the Vercel/Next.js ecosystem. Prompts via text, screenshots, files, and Figma; deep design-system support (tokens, shadcn/ui component registries); one-click deploy to Vercel.</li>
<li><strong>Lovable</strong> — a full-stack AI platform: natural language to complete web apps with backend, auth, and database (Supabase) included. Two-way GitHub sync gives you the source; knowledge files and a plan mode steer generation.</li>
<li><strong>Bolt</strong> (StackBlitz) — browser-based builder for web and mobile apps with integrated hosting, databases, and domains. Emphasizes full code ownership, file locking/targeting to control what the AI touches, and prompt-enhancement tooling.</li>
</ul>
<p>All three are commercial products moving fast — treat any specific feature or price as "verify this week," not gospel. What's stable is <strong>how to compare them</strong>:</p>
<h3>The comparison axes</h3>
<table class="tbl">
<tr><th>Axis</th><th>The question to ask</th></tr>
<tr><td>Speed to first result</td><td>Prompt → clickable app in how long?</td></tr>
<tr><td>Code ownership / export</td><td>Can I get ALL the source out, and does it run outside the platform?</td></tr>
<tr><td>Framework control</td><td>Do I choose the stack, or does the tool?</td></tr>
<tr><td>Backend + database</td><td>Real persistence and auth, or frontend theater?</td></tr>
<tr><td>Deployment</td><td>Where does it ship, and could I ship elsewhere?</td></tr>
<tr><td>Design-system support</td><td>Can I feed it MY tokens/components (m15l2), or does every generation freestyle?</td></tr>
<tr><td>Version control</td><td>Real git I can branch and revert, or an internal history I rent?</td></tr>
<tr><td>Cost model</td><td>What do iterations cost? (Credit-per-generation adds up fast while you're learning taste.)</td></tr>
<tr><td>Lock-in</td><td>If this company pivots or 10x's prices, what do I lose?</td></tr>
<tr><td>Prototype vs long-term</td><td>Is this a demo for Thursday or a product for next year?</td></tr>
</table>
<div class="callout intel"><span class="co-label">OPERATOR INSIGHT</span>
There is no universal winner, and anyone who names one is selling something. The honest split: builders win on speed-to-demo and stakeholder wow; Claude Code wins on ownership, iteration depth, and working inside an EXISTING codebase. Most real workflows use both — builder for the throwaway exploration, Claude Code for the thing you keep.</div>
<div class="callout danger"><span class="co-label">LOCK-IN LAW</span>
Before building anything you care about on a platform, run the exit drill: export the code TODAY and run it locally. If you can't, you don't own a product — you own a subscription to one. Platform pricing, features, and even existence can change under you (v0's own docs moved domains this year).</div>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Take your SPR-15 product idea and score it across all ten axes for: a builder, Claude Code, and hand-coding. Three columns, ten rows, honest scores. The exercise forces the real question — "what do I need: speed, ownership, or control?" — before a tool's landing page answers it for you.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
1. A client wants a clickable prototype for a Thursday investor demo. Builder or Claude Code? <span class="dim">Builder — speed-to-demo is the whole requirement; ownership is irrelevant for a throwaway.</span><br>
2. Same client, two months later: "make the prototype the real product." First question? <span class="dim">Can we export the full source and run it independently? The answer decides adopt vs rebuild (m16l2).</span><br>
3. Why does credit-per-generation pricing punish beginners specifically? <span class="dim">Learning design taste takes many iterations — exactly what per-generation billing charges for.</span></div>`,
      build: {
        title: "Score the landscape against a real project",
        time: "EST. 20 MIN",
        html: `
<p>Create the comparison doc you'll reuse every time a new builder launches (they launch monthly):</p>
<div class="code-wrap"><div class="code-title">BUILDER-EVAL.md</div>
<pre># Builder evaluation — [project]
REQUIREMENT:  [demo by Friday? product I'll maintain? client handoff?]

| Axis              | v0 | Lovable | Bolt | Claude Code |
|-------------------|----|---------|------|-------------|
| Speed to result   |    |         |      |             |
| Code export       |    |         |      |             |
| Framework control |    |         |      |             |
| Backend + DB      |    |         |      |             |
| Deployment        |    |         |      |             |
| Design system     |    |         |      |             |
| Version control   |    |         |      |             |
| Cost model        |    |         |      |             |
| Lock-in risk      |    |         |      |             |

VERDICT: [tool + one sentence why, tied to REQUIREMENT]</pre></div>
<p>Fill it from each tool's current docs (linked below) — not from memory, not from this lesson, because specifics drift. Where docs are vague on export or pricing, write "UNCLEAR — verify before committing," which is itself a signal.</p>`
      },
      proof: [
        "I scored at least two builders and Claude Code across the ten axes for a real project",
        "I checked each tool's current docs instead of trusting secondhand claims",
        "My verdict names the requirement it's tied to, not a universal winner"
      ],
      resources: [
        { type: "docs", title: "v0 documentation", desc: "Official docs: prompting with text/screenshots/Figma, integrations, deployment. Ground truth for the v0 column.", url: "https://v0.app/docs/", src: "v0.app" },
        { type: "docs", title: "Lovable — welcome", desc: "Official intro: full-stack generation, GitHub sync, Supabase backend, the platform's own framing of ownership.", url: "https://docs.lovable.dev/introduction/welcome", src: "docs.lovable.dev" },
        { type: "docs", title: "Bolt — introduction", desc: "Official intro: browser-based building, integrated cloud services, code ownership claims to verify.", url: "https://support.bolt.new/get-started/intro-bolt", src: "support.bolt.new" }
      ]
    },
    {
      id: "m16l2",
      title: "Builder → real product",
      sub: "Export the code, bring it into Claude Code, and make the adopt-vs-rebuild call with a clear head.",
      brief: `
<p>The builder gave you a working demo in an afternoon. Now the demo needs to become a product — maintained, extended, owned. This lesson is the bridge, and the bridge has a toll: builder output is code YOU didn't write and haven't read.</p>
<h3>Step 1 — get the code out, prove it runs</h3>
<p>Every serious builder has an export path (GitHub sync, zip download, or repo connect — check the tool's current docs for the mechanism). The export isn't done until the app <strong>runs on your machine from the exported source</strong>: install deps, set env vars (builder-managed secrets and database URLs are the usual missing pieces), run dev. Only then do you own it.</p>
<h3>Step 2 — bring it into Claude Code like any inherited codebase</h3>
<p>This is exactly the m15l3 inspect step, on someone else's code: "give me an overview — stack, where styles live, what components exist, what's wired to a real backend vs mocked." Then have it write a CLAUDE.md capturing the conventions the builder used, add your DESIGN.md rules, and commit — checkpoint zero. From here it's the normal design loop: plan mode, small diffs, visual verify.</p>
<h3>Step 3 — the adopt-vs-start-over call</h3>
<table class="tbl">
<tr><th>Signal</th><th>Adopt the export</th><th>Rebuild with Claude Code</th></tr>
<tr><td>Code legibility</td><td>You can read and explain the main flows</td><td>Generated soup you can't follow — you'd be maintaining mysteries</td></tr>
<tr><td>Stack fit</td><td>A stack you (or your agent workflow) know</td><td>A framework you'd be learning just to maintain a demo</td></tr>
<tr><td>How much survives</td><td>Most screens/logic are keepable</td><td>You'd rewrite 70%+ anyway — the design (brief, tokens, layout) is the asset, carry THAT over</td></tr>
<tr><td>Platform tie-downs</td><td>Runs anywhere after export</td><td>Auth/DB/hosting welded to the platform</td></tr>
</table>
<div class="callout intel"><span class="co-label">OPERATOR INSIGHT</span>
"Start over" is less expensive than it sounds, because the builder session already produced the hard parts: a validated brief, real copy, a layout that works, screenshots to hand Claude Code as references. Rebuilding a UI you can SEE is a fraction of designing it. What you're deciding is who maintains the code for the next year — optimize for that, not for sunk cost.</div>
<h3>Troubleshooting the handoff</h3>
<table class="tbl">
<tr><th>Symptom</th><th>Likely cause</th><th>Fix</th></tr>
<tr><td>Exported app won't start locally</td><td>Missing env vars / platform-managed services</td><td>Diff .env.example against runtime errors; mock or re-provision each service (MOD-03 discipline)</td></tr>
<tr><td>Runs, but auth/data is dead</td><td>Backend was platform-hosted, not in the export</td><td>Decide: keep the platform backend (partial lock-in) or migrate to your own — before building more on top</td></tr>
<tr><td>Claude Code edits feel like fighting the code</td><td>Builder conventions undocumented, agent guessing</td><td>Inspect-first pass + CLAUDE.md capturing conventions; if it still fights, that's a rebuild signal</td></tr>
<tr><td>Every small change breaks something else</td><td>Generated code with hidden coupling, no tests</td><td>Add smoke tests for the 3 core flows before further edits — or take the rebuild path</td></tr>
</table>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
The comparison exercise: build the same tiny UI twice — a one-screen signup card (logo, two inputs, button, terms line). Round 1: any builder's free tier, one prompt plus one refinement. Round 2: Claude Code with your DESIGN.md, same two prompts. Compare honestly: time to first render, visual quality, code you can read, cost, and which one you could still modify in six months. Write down the three-line verdict — it will be more nuanced than either fandom admits.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
1. What's the first test that an export actually gave you ownership? <span class="dim">It runs locally from the exported source, off-platform.</span><br>
2. The export runs but you can't follow the code, and the stack is foreign. Call it. <span class="dim">Rebuild — keep the brief, copy, and screenshots as the design asset; don't sign up to maintain mysteries.</span><br>
3. Why write a CLAUDE.md for code a builder generated? <span class="dim">Same reason as any inherited repo: the agent (and you) need the conventions captured, or every edit fights the codebase.</span></div>`,
      build: {
        title: "Run the exit drill on a builder project",
        time: "EST. 25 MIN",
        html: `
<p>Use any builder's free tier. Generate a small app (your SPR-15 product's signup page is perfect), then immediately drill the exit:</p>
<div class="code-wrap"><div class="code-title">EXIT DRILL — checklist</div>
<pre>1. EXPORT    get full source out (GitHub sync / download)
2. RUN       npm install && dev server -> renders locally?
             note every missing env var / dead service
3. INSPECT   Claude Code: "overview of this codebase —
             stack, styles, components, what's mocked?"
4. CAPTURE   have it write CLAUDE.md with the conventions
             it found; git init + commit (checkpoint zero)
5. VERDICT   adopt or rebuild? one paragraph, using the
             signals table — decided by evidence, not vibes</pre></div>
<p>If step 2 fails and you can't fix it in 15 minutes, that IS the finding: this platform's export is decorative for your stack, and the lock-in axis just scored itself.</p>`
      },
      proof: [
        "I exported a builder project and it runs locally from source (or I documented exactly why it can't)",
        "Claude Code inspected the export and wrote a CLAUDE.md of its conventions",
        "I made an adopt-vs-rebuild call in writing, tied to the signals table"
      ],
      resources: [
        { type: "docs", title: "Bolt — prompt effectively", desc: "Official prompting practices (targeting files, locking code, incremental requests) — the builder-side half of controlled iteration.", url: "https://support.bolt.new/best-practices/prompting-effectively", src: "support.bolt.new" },
        { type: "docs", title: "Lovable — best practices", desc: "Official guidance on GitHub sync, version pinning, and when to remix (their word for start over) — the vendor's own adopt-vs-rebuild take.", url: "https://docs.lovable.dev/tips-tricks/best-practice", src: "docs.lovable.dev" },
        { type: "docs", title: "v0 documentation", desc: "Export, GitHub, and deployment paths for v0 projects — check current mechanics here, they change.", url: "https://v0.app/docs/", src: "v0.app" }
      ]
    }
  ]
}
);

SPRINTS.push(

/* ================= SPR-15 ================= */
{
  id: "ai-landing", code: "SPR-15",
  title: "AI-Designed Product Landing Page",
  desc: "Brief → design system → Claude Code build → accessibility + performance pass → deployed. The m15 workflow, run once for real.",
  ships: "A polished, deployed landing page for a real or imagined product — with design tokens, mobile layout, working states, an accessibility pass, and a Lighthouse receipt.",
  why: "Every product you ever ship needs a face, and 'AI-generated page that doesn't look AI-generated' is a skill clients notice in the first five seconds. This sprint turns the m15 workflow from theory into muscle memory.",
  demo: "Example: a landing page for 'Inbox Zero Coach', an email triage tool — hero with real copy, three genuine feature blocks, one working email-capture form (or honestly-labeled mock), pricing, footer. Your SPR-01 tool is an ideal subject: it's real and already deployed.",
  timeTotal: "2.5 HRS",
  mock: false,
  prereqs: ["m15"],
  compound: `
<div class="callout"><span class="co-label">GOLDEN PATH · YOUR LAST ARTIFACT</span>
Shipped SPR-01? Then you already have the perfect subject: build THIS landing page for THAT tool. Real product, real copy, a real demo link — and by the end of the path it's the storefront for something you actually use. No SPR-01 yet? Any real or imagined product works; nothing below depends on it.</div>`,
  meta: {
    difficulty: "BEGINNER",
    cost: "FREE",
    stack: "CLOUD",
    os: "MAC/WIN/LINUX",
    hw: "ANY"
  },
  time: [
    ["0:00–0:20", "BRIEF", "Product brief + 2–3 reference screenshots + DESIGN.md tokens (reuse m15 builds if done)."],
    ["0:20–0:30", "CONSTRAIN", "CLAUDE.md with design rules. Git init. Scaffold prompt ready."],
    ["0:30–1:10", "CORE BUILD", "Desktop layout in disciplined iterations: structure → hierarchy → polish."],
    ["1:10–1:35", "MOBILE + STATES", "375px layout; form loading/error/success states."],
    ["1:35–1:55", "A11Y + PERF", "Contrast, alt text, focus pass. Lighthouse run and fixes."],
    ["1:55–2:15", "SHIP", "Deploy to Vercel. Re-run checks against the live URL."],
    ["2:15–2:30", "COMPARE", "Before/after screenshots side by side. V2 notes. Stop."]
  ],
  muv: {
    must: ["Product brief + visual references written before any generation", "DESIGN.md tokens enforced via CLAUDE.md", "Desktop AND 375px layouts that both look intentional", "Form states handled (loading/error/success) or CTA honestly labeled", "Accessibility pass: 4.5:1 contrast, alt text, visible focus", "Deployed at a public URL"],
    nice: ["Lighthouse ≥ 90 on performance and accessibility", "Real email capture (any form service free tier)", "Subtle scroll/hover polish — AFTER everything works", "OG/social preview tags"],
    hardening: ["Custom domain", "Analytics", "A/B test two hero variants", "CI check that fails on Lighthouse regression"],
    later: ["Multi-page site (pricing, docs)", "Blog/changelog", "Design-review skill that automates your checklist (m2l3)"]
  },
  arch: `
<p>The smallest stack that produces a professional result:</p>
<div class="code-wrap"><div class="code-title">ARCHITECTURE — static page, zero moving parts</div>
<pre>BRIEF.md + DESIGN.md + reference screenshots
   |  (context for every prompt)
   v
Claude Code  ->  index.html + styles.css + app.js
   |  (git checkpoint per iteration)          no build step,
   v                                          no framework
Vercel  ->  public URL (HTTPS, CDN, free tier)</pre></div>
<p><strong>Why static, no framework?</strong> A landing page has no state worth a framework; plain HTML/CSS is the fastest thing Lighthouse will ever score, and every line stays reviewable — which matters when an AI writes it. <strong>Why Vercel?</strong> You already have the account and mental model from SPR-01; one default, zero new concepts. <strong>Alternative:</strong> Netlify or GitHub Pages work identically for static hosting — GitHub Pages costs one less account but has a clunkier preview flow. Pick one; the skill transfers.</p>`,
  starter: `
<p>Do NOT scaffold until BRIEF.md and DESIGN.md exist — that ordering is the whole sprint. Then:</p>
<div class="code-wrap"><div class="code-title">PROMPT — scaffold (paste into Claude Code, plan mode on)</div>
<pre>Read BRIEF.md and DESIGN.md first. Then create a static landing page:
- index.html: semantic structure only — header/nav, hero (h1 = the
  problem, subline, ONE primary CTA), 3 feature sections with real
  copy from the brief, pricing, email-capture form, footer
- styles.css: implement ONLY the DESIGN.md tokens as CSS custom
  properties; type + spacing from the scales, nothing off-scale
- app.js: form handler with loading / error / success states
  (mock the submit for now — clearly labeled in code)
No frameworks, no build step, no lorem ipsum, no emoji icons,
no placeholder images. Every CTA either works or is labeled.
DONE WHEN: page renders locally with real copy at 1280px.</pre></div>
<div class="code-wrap"><div class="code-title">REPO — structure</div>
<pre>ai-landing/
├── BRIEF.md          <- m15l1 brief (written FIRST)
├── DESIGN.md         <- m15l2 tokens + components + states
├── CLAUDE.md         <- design rules the agent must obey
├── refs/             <- 2-3 reference screenshots
├── index.html
├── styles.css
├── app.js
└── shots/            <- before/after screenshots per milestone</pre></div>`,
  milestones: [
    { name: "Brief and system exist", html: `<p>BRIEF.md (problem, user, journey, scope, references) and DESIGN.md (tokens with contrast-checked colors, component list, state copy) are written. Then the constraint file:</p>
<div class="code-wrap"><div class="code-title">CLAUDE.md</div>
<pre>## Design rules
- Use ONLY DESIGN.md token values (colors, type scale, spacing scale)
- One accent color; one primary CTA per screen
- Reuse existing classes/components; never duplicate
- Smallest diff per change; never rewrite a working file
- No lorem ipsum, no dead links, no removed focus outlines
- After visual edits: state what to verify at 1280px and 375px</pre></div>
<p><span class="dim">git init && git add -A && git commit</span> — checkpoint zero. Common failure: skipping straight to generation because briefs feel like homework. The generic page you'd get IS the homework, done badly.</p>`, check: "BRIEF.md, DESIGN.md, CLAUDE.md committed before any UI generation" },
    { name: "Desktop structure renders", html: `<p>Run the scaffold prompt in plan mode, approve, then open the page (double-click index.html or <span class="dim">npx serve</span>). Expect: correct sections in order, real copy, token colors — and mediocre polish. That's fine; structure first. Commit.</p><p>Common failure: the model sneaks in off-scale values. Spot-check in DevTools — any spacing not on your scale gets fixed NOW, before it multiplies.</p>`, check: "All sections render with real copy and token values only; committed" },
    { name: "Hierarchy pass — it looks designed", html: `<div class="code-wrap"><div class="code-title">PROMPT — one iteration, repeat 2-3x</div>
<pre>Here is a screenshot of the current page and one reference from
refs/. The hero lacks hierarchy: h1 too small relative to body,
CTA doesn't dominate, sections feel evenly weighted. Adjust ONLY
type sizes/weights and spacing (from the scales) to make the
eye go: h1 -> subline -> CTA. Don't restructure the HTML.</pre></div>
<p>One change per prompt, screenshot → review diff → verify render → commit. This milestone is 3–4 small loops, not one "make it beautiful." Expected: each diff under ~40 lines; a 200-line diff means it rewrote — reject it.</p>`, check: "Squint test passes: eye goes h1 → subline → CTA; each iteration was a small committed diff" },
    { name: "Mobile layout intentional", html: `<p>DevTools device toolbar at 375px. Then: "Here's a 375px screenshot. Stack the feature sections, scale the hero type down one step on the scale, make tap targets ≥ 44px. Don't touch desktop styles — media query only." Verify BOTH widths after — mobile fixes love to break desktop.</p>`, check: "375px and 1280px both look deliberate; nothing overflows horizontally" },
    { name: "States wired", html: `<p>The form's three states work: submit shows loading, a failed mock submit shows a human error message inline, success confirms. Empty input is blocked with a message, not a silent nothing. If your CTA is a mock, the label says so — no dead buttons per your own brief scope.</p>`, check: "Loading, error, success, and empty-input all observable in the browser" },
    { name: "Accessibility + performance pass", html: `<div class="code-wrap"><div class="code-title">THE PASS — 15 minutes, in order</div>
<pre>1. TAB through the whole page — focus visible on every stop?
2. Contrast-check each text/bg pair (4.5:1 body text)
3. Every img: alt text (or alt="" if decorative) + width/height
4. One h1; headings in order; inputs have labels
5. DevTools -> Lighthouse -> run performance + accessibility</pre></div>
<p>Hand Lighthouse's specific complaints to Claude Code one at a time. Expected result: accessibility ≥ 90 easily on a page this small; performance issues are almost always uncompressed images. Commit as "a11y + perf pass".</p>`, check: "Lighthouse run saved; every flagged issue fixed or consciously accepted in writing" },
    { name: "Deployed and verified live", html: `<p><span class="dim">vercel --prod</span> (or push to a connected repo). Then re-verify ON THE LIVE URL: both widths, form states, tab order, and one more Lighthouse run — production sometimes differs (missing assets, mixed content). Take the "after" screenshot at the same widths as your "before".</p>`, check: "Live URL passes the same checks that passed locally" }
  ],
  tests: `
<table class="tbl">
<tr><th>Case</th><th>How to test</th><th>Expected</th></tr>
<tr><td>Happy path</td><td>Live URL, 1280px, scroll and submit form with a real email</td><td>Designed hierarchy, real copy, success state on submit</td></tr>
<tr><td>Invalid input</td><td>Submit empty / garbage email</td><td>Inline human message; no silent failure, no console-only error</td></tr>
<tr><td>Dependency failure</td><td>Kill the mock/service call (or throttle offline) and submit</td><td>Error state renders; page stays usable</td></tr>
<tr><td>Model-output failure</td><td>git diff any AI iteration commit</td><td>Every diff reviewed and scale-compliant; no off-token values snuck in</td></tr>
<tr><td>Recovery</td><td>git checkout the last-good commit after a bad generation</td><td>Working page restored in seconds — checkpoints did their job</td></tr>
</table>
<p><strong>Known limitation (own it):</strong> the email capture is mock (or a free-tier form service) — say so in the footer or README. <strong>Done =</strong> all cases pass on the DEPLOYED url.</p>`,
  troubleshoot: `
<table class="tbl">
<tr><th>Symptom</th><th>Likely cause</th><th>How to inspect</th><th>Fix</th></tr>
<tr><td>Page looks like every AI page</td><td>Generated before brief/references existed, or rules not in CLAUDE.md</td><td>Read your own first prompt — did it carry the brief?</td><td>Write the missing artifacts, restart generation; cheaper than polishing generic</td></tr>
<tr><td>Agent rewrote styles.css wholesale</td><td>No smallest-diff rule, or plan mode skipped</td><td>git diff size vs request size</td><td>git checkout, add the rule to CLAUDE.md, re-prompt in plan mode</td></tr>
<tr><td>CSS change does nothing</td><td>Specificity conflict or editing an unloaded file</td><td>DevTools → inspect element → which rule wins, from where</td><td>Tell Claude the winning selector; ask for a targeted fix, not !important spam</td></tr>
<tr><td>Mobile fix broke desktop</td><td>Edit outside the media query</td><td>Check both widths after EVERY mobile change</td><td>Revert; re-prompt with "media query only, don't touch desktop rules"</td></tr>
<tr><td>Lighthouse performance tanks</td><td>Huge images 95% of the time</td><td>Lighthouse report names the exact files</td><td>Compress/resize (e.g. squoosh.app), add width/height attributes</td></tr>
<tr><td>Live site differs from local</td><td>Missing asset paths or uncommitted files</td><td>Browser devtools network tab on the live URL — look for 404s</td><td>Fix paths (case-sensitive on Linux hosts!), commit everything, redeploy</td></tr>
</table>
<p><strong>Alternative path:</strong> if Vercel fights you for more than 15 minutes, don't debug the platform — drag the folder into Netlify Drop or push to GitHub Pages. Static hosting is a commodity; the sprint is about the page.</p>`,
  spec: [
    "BRIEF.md and DESIGN.md exist as committed files, and the first UI-generation commit comes after them in git log",
    "Page renders correctly at both 1280px and 375px viewports with no horizontal overflow",
    "The capture form shows loading, error, and success states in the browser (or the CTA is labeled as non-functional in the page copy)",
    "Accessibility pass complete: every text/background pair meets 4.5:1 contrast, every img has alt text, Tab key shows a visible focus outline on every interactive element",
    "Page is deployed and reachable at a public HTTPS URL",
    "A Lighthouse accessibility run was performed on the deployed URL and every flagged issue is fixed or consciously accepted in writing (90+ is the score that usually falls out)"
  ],
  evaluate: `
<p>Five checks confirm this shipped the way m15 teaches it: brief-first, constrained, verified outside the model. Work through them against your deployed URL, not localhost.</p>
<div class="code-wrap"><div class="code-title">CHECK 1 — brief-before-build ordering</div>
<pre>git log --oneline --reverse -- BRIEF.md DESIGN.md index.html</pre></div>
<p>Passes when BRIEF.md and DESIGN.md's first commits appear before index.html's first commit. Fails if index.html has an earlier or same commit as the brief files — that means generation ran before the constraints existed.</p>
<div class="code-wrap"><div class="code-title">CHECK 2 — both viewports</div>
<pre>DevTools -> device toolbar -> set width 1280, then 375</pre></div>
<p>Passes when nothing overflows horizontally at either width and both layouts look intentional (not just "didn't break"). Fails if you see a horizontal scrollbar at 375px or elements colliding at 1280px.</p>
<div class="code-wrap"><div class="code-title">CHECK 3 — form states</div>
<pre>Submit the form empty, then with a value, watch the UI each time</pre></div>
<p>Passes when you observe a loading indicator, then either an error message (bad input) or a success confirmation. If the CTA is mock, passes instead when the page copy near the CTA says so in plain language. Fails on a silent click with no visible state change and no disclosure.</p>
<div class="code-wrap"><div class="code-title">CHECK 4 — accessibility pass</div>
<pre>Tab through the full page; DevTools -> Lighthouse -> Accessibility</pre></div>
<p>Passes when every stop shows a visible focus ring, every img has alt text (checked in the Elements panel), and the Lighthouse accessibility report shows no unaddressed flags — each one fixed or consciously accepted in writing. A 90+ score usually falls out of that; fails on any silent focus stop or an ignored flag.</p>
<div class="code-wrap"><div class="code-title">CHECK 5 — live and public</div>
<pre>curl -I https://YOUR-DEPLOYED-URL</pre></div>
<p>Passes on an HTTP 200 response over HTTPS from a URL anyone can open, not a local dev server. Fails on connection refused, a 4xx/5xx, or a URL that only resolves on your machine.</p>
<p>All five green: MARK AS VERIFIED. Any red: use the troubleshoot table in this sprint — it maps each of these exact symptoms (page looks generic, mobile fix broke desktop, Lighthouse tanks, live differs from local) to a likely cause and fix.</p>`,
  ship: `
<div class="code-wrap"><div class="code-title">TERMINAL — deploy</div>
<pre>vercel --prod        # from the project folder; accept defaults
# then: run the five test cases against the printed URL</pre></div>
<p>Verify live: both viewports, form states, tab-through, Lighthouse on the production URL. Post the before/after screenshots side by side with the link — the delta is the portfolio piece, not just the page. Card on the Venture Pipeline.</p>`,
  understand: `
<p>You made the design calls before the model did — that's the entire lesson. <strong>Brief-first</strong> beat prompt-first because generation quality is set by decision quality upstream. <strong>Tokens in CLAUDE.md</strong> turned consistency from hope into constraint. <strong>Small-diff iteration with git checkpoints</strong> is MOD-09's loop discipline applied to pixels: every change reviewable, every failure recoverable. And <strong>verification stayed outside the model</strong> — your eyes, DevTools, and Lighthouse graded the work, never the agent's self-report. This exact workflow runs on any UI, any size, forever.</p>`,
  improve: ["Wire real email capture (form service free tier) and watch a signup land", "Add OG tags + favicon — the link preview IS the first impression in every DM you send", "Run the page by 3 people in your target audience; fix the top confusion", "Package your checklist as a design-review skill (m2l3) so every future project gets this pass for free"],
  pattern: "Brief → tokens → constrained generation → small verified diffs → measured ship. Design decisions upstream of the model, verification outside it.",
  resources: [
    { type: "docs", title: "Claude Code — common workflows", desc: "Plan mode, screenshots as context, codebase inspection — the official mechanics this sprint runs on.", url: "https://code.claude.com/docs/en/common-workflows", src: "code.claude.com", official: true, checked: "2026-07-11" },
    { type: "docs", title: "Claude Code — memory & CLAUDE.md", desc: "Writing effective persistent instructions — how your design rules actually get enforced.", url: "https://code.claude.com/docs/en/memory", src: "code.claude.com", official: true, checked: "2026-07-11" },
    { type: "docs", title: "web.dev — Learn Accessibility", desc: "The reference behind milestone 6: contrast, focus, semantics, testing.", url: "https://web.dev/learn/accessibility", src: "web.dev", official: true, checked: "2026-07-11" },
    { type: "docs", title: "Lighthouse overview", desc: "How to run and read the audit that grades your performance pass.", url: "https://developer.chrome.com/docs/lighthouse/overview", src: "developer.chrome.com", official: true, checked: "2026-07-11" }
  ]
},

/* ================= SPR-16 ================= */
{
  id: "ui-rescue", code: "SPR-16",
  title: "Rescue an Inconsistent UI",
  desc: "Inherit a deliberately messy app, write the design rules it's missing, and direct an AI to fix it — without letting it rewrite the world.",
  ships: "A before/after transformation of a genuinely inconsistent single-page app: audited, systematized, revised through reviewed diffs, responsive, and verified against a written checklist.",
  why: "Greenfield is rare; inherited mess is the job. Clients hand you AI-generated apps that 'mostly work but look off' — turning chaos into a system WITHOUT breaking function is the skill they pay for, and it's harder than building fresh.",
  demo: "You'll generate the patient yourself: 'TaskPile', a to-do single-pager with three button styles, four font sizes chosen by dice, random spacing, and zero empty/loading states. Then you rescue it. The before/after pair is the deliverable.",
  timeTotal: "2.5 HRS",
  mock: false,
  prereqs: ["m15"],
  meta: {
    difficulty: "BEGINNER",
    cost: "FREE",
    stack: "CLOUD",
    os: "MAC/WIN/LINUX",
    hw: "ANY"
  },
  time: [
    ["0:00–0:15", "SCAFFOLD", "Generate the deliberately messy app. Verify it works. Commit + 'before' screenshots."],
    ["0:15–0:40", "AUDIT", "Systematic inconsistency inventory: every color, size, spacing value, missing state."],
    ["0:40–1:00", "RULES", "Write RESCUE.md: target tokens + component rules + constraints into CLAUDE.md."],
    ["1:00–1:40", "REVISE", "Directed AI revision in small diffs: colors → type → spacing → components → states."],
    ["1:40–2:05", "RESPONSIVE", "Fix 375px behavior; verify both widths."],
    ["2:05–2:20", "VERIFY", "Full checklist pass; function regression check; 'after' screenshots."],
    ["2:20–2:30", "SHIP", "Deploy before+after; write the case study note. Stop."]
  ],
  muv: {
    must: ["Messy app generated, WORKING, and committed before any fixes", "Written audit listing every inconsistency class with counts", "RESCUE.md: target tokens + component rules", "Every AI revision reviewed as a diff before acceptance", "App still functions identically after (add/complete/delete tasks)", "375px layout fixed", "Final checklist pass, in writing"],
    nice: ["Deployed before AND after URLs for side-by-side", "Empty/loading states added, not just styled", "Audit done partly by the agent, verified by you"],
    hardening: ["Accessibility pass to SPR-15 standard", "A stylelint/token check that would have caught the mess", "Design-review skill run as the final gate"],
    later: ["Rescue a real inherited codebase with the same protocol", "Offer 'UI rescue' as a productized client service (MOD-08)"]
  },
  arch: `
<p>One repo, two commits that matter: BEFORE (working mess) and AFTER (working system).</p>
<div class="code-wrap"><div class="code-title">ARCHITECTURE — the rescue protocol</div>
<pre>messy app (working!)  ->  AUDIT      inventory, not opinions
        |                 RULES      RESCUE.md: target system
   git tag: before        REVISE     small diffs, one class of
        |                            fix at a time, review each
        v                 VERIFY     function + visual checklist
rescued app          <-   git tag: after</pre></div>
<p><strong>Why generate the mess instead of styling a fresh page badly by hand?</strong> Because AI-generated inconsistency is the realistic patient — it's exactly what inherited no-brief projects look like (m15l1's failure patterns, all of them). <strong>Why plain HTML/CSS/JS?</strong> The rescue skills are framework-agnostic; zero build steps keeps all 2.5 hours on the actual skill. <strong>Alternative:</strong> rescue a real project of yours instead of the scaffold — more motivating, but riskier on the clock; the scaffold guarantees a completable patient.</p>`,
  starter: `
<p>This prompt is engineered to produce a WORKING but visually chaotic app. Paste it verbatim into Claude Code (or any AI coding tool) in an empty folder:</p>
<div class="code-wrap"><div class="code-title">PROMPT — scaffold the MESSY app (paste exactly)</div>
<pre>Create a single-page to-do app called TaskPile in plain HTML/CSS/JS
(index.html, styles.css, app.js, no frameworks, no build step).
FUNCTIONALITY (must fully work): add a task via input + button,
mark complete (strikethrough), delete, task counter, tasks persist
in localStorage.
STYLING — IMPORTANT: this app is a teaching example of INCONSISTENT
design. Deliberately style it as if 4 developers worked without
talking:
- header uses Georgia, task list uses Arial, footer uses Courier
- THREE different button styles: the add button is a rounded blue
  pill, delete buttons are square red outlines, the clear-completed
  button is a gray link that only underlines on hover
- font sizes: 11px, 14px, 17px, 19px, 23px scattered arbitrarily
- spacing: margins/paddings of 3px, 7px, 12px, 18px, 25px mixed
  with no pattern; sections visibly misaligned
- two slightly different background whites and three different grays
- no empty state (blank area when no tasks), no styling for long
  task text (let it overflow), fixed 700px width (breaks on mobile)
Do NOT add comments apologizing for the mess. The JS must be clean
and correct — only the DESIGN is chaotic.</pre></div>
<div class="code-wrap"><div class="code-title">REPO — structure after scaffold</div>
<pre>ui-rescue/
├── index.html
├── styles.css        <- the crime scene
├── app.js            <- works fine; do not break it
├── AUDIT.md          <- you write (milestone 2)
├── RESCUE.md         <- you write (milestone 3)
├── CLAUDE.md         <- constraints for the revision phase
└── shots/before-*.png  after-*.png</pre></div>
<div class="callout"><span class="co-label">CHECKPOINT DISCIPLINE</span>
Verify the mess WORKS (add, complete, delete, refresh-persists) before touching anything. Commit and tag it. A rescue that breaks function is a demolition.</div>`,
  milestones: [
    { name: "Patient generated and stable", html: `<p>Run the scaffold prompt, open the page, and exercise every feature: add 3 tasks, complete one, delete one, refresh — tasks persist. Screenshot at 1280px and 375px into shots/. Then <span class="dim">git init && git add -A && git commit -m "before: working mess"</span>.</p><p>Common failure: the model makes it too pretty despite instructions. If it's not visibly chaotic (squint — do the buttons look related?), re-run the prompt; the mess is the curriculum.</p>`, check: "App fully functions; visible chaos confirmed; 'before' committed with screenshots" },
    { name: "Audit — inventory, not opinions", html: `<p>Systematically extract every inconsistency. DevTools helps, and the agent can do the grep-work — but YOU verify counts:</p>
<div class="code-wrap"><div class="code-title">AUDIT.md — the shape</div>
<pre># Audit — TaskPile
FONTS        found: [list families + where]        target: 1
TYPE SIZES   found: 11,14,17,19,23px               target: 3-4 scale
SPACING      found: [every margin/padding value]   target: 4-6 scale
COLORS       found: [every bg/text/border hex]     target: token set
BUTTONS      found: 3 unrelated styles             target: 1 comp, 2 variants
STATES       missing: empty, long-text overflow
RESPONSIVE   fixed 700px width -> broken &lt; 700px</pre></div>
<p>"Found" columns need real values from the actual CSS — the discipline of counting is what makes the fix checkable later.</p>`, check: "AUDIT.md lists actual values from the code, with a target per category" },
    { name: "Rules written and loaded", html: `<p>Turn each audit target into a rule. RESCUE.md gets the token set (one font, a 3–4 size type scale, a spacing scale, ≤ 6 colors) and component rules (ONE button component: primary + danger variants; consistent task-row layout; empty-state message). Then constrain the agent:</p>
<div class="code-wrap"><div class="code-title">CLAUDE.md</div>
<pre>## Rescue rules
- Target system: see RESCUE.md — only those values may exist
- NEVER modify app.js logic; styling and markup classes only
- One change-class per prompt; smallest diff; never rewrite
  styles.css wholesale
- After each change: confirm add/complete/delete still work</pre></div>`, check: "RESCUE.md + CLAUDE.md committed; every audit line has a corresponding rule" },
    { name: "Directed revision, small diffs", html: `<p>Fix ONE class of inconsistency per prompt, in this order (each builds on the last): fonts → type scale → spacing scale → colors → button unification → empty/overflow states. Example iteration:</p>
<div class="code-wrap"><div class="code-title">PROMPT — iteration 4 of ~6</div>
<pre>Per RESCUE.md: consolidate all colors to the token set. Replace
the two background whites with --bg, the three grays with --text-muted
/ --border. Define tokens as CSS custom properties at :root and
reference them everywhere. Change nothing else — no spacing, no
type, no markup. Show me which selectors changed.</pre></div>
<p>After EACH: read the git diff (expected: tens of lines, one concern), verify the app still works, commit. Reject any diff that mixes concerns or touches app.js — that rejection is a graded exercise, not a failure.</p>`, check: "5–7 commits, each one concern, each diff reviewed, function intact throughout" },
    { name: "Responsive rescue", html: `<p>The fixed 700px width dies at 375px. Prompt: "Make the layout fluid — max-width 700px, centered, full-width below that with 16px side padding. Media query only where needed; verify nothing overflows at 375px. Long task text wraps (or truncates with title attribute) instead of overflowing." Verify BOTH widths and re-test add/complete/delete at 375px — tap targets included.</p>`, check: "375px renders cleanly, tasks usable on mobile, desktop unchanged" },
    { name: "Verification against the checklist", html: `<div class="code-wrap"><div class="code-title">FINAL CHECKLIST — from your own audit</div>
<pre>[ ] 1 font family (inspect: computed styles on header/list/footer)
[ ] type sizes: only scale values (grep styles.css for font-size)
[ ] spacing: only scale values (grep for margin/padding)
[ ] colors: only tokens (grep for # outside :root)
[ ] one button component; variants share base style
[ ] empty state shows a message; long text handled
[ ] 375px + 1280px both intentional
[ ] add / complete / delete / persist ALL work (the regression gate)</pre></div>
<p>Every box gets checked by inspection or grep, not memory. Screenshot 'after' at the same widths as 'before'. Commit and tag.</p>`, check: "Every checklist line verified by grep/inspection; before/after pairs in shots/" }
  ],
  tests: `
<table class="tbl">
<tr><th>Case</th><th>How to test</th><th>Expected</th></tr>
<tr><td>Happy path</td><td>Add / complete / delete / refresh on the rescued app</td><td>Identical behavior to the 'before' tag — zero functional regression</td></tr>
<tr><td>Invalid input</td><td>Add an empty task; add a 300-character task</td><td>Empty blocked or handled; long text wraps/truncates, no overflow</td></tr>
<tr><td>Dependency failure</td><td>DevTools → clear localStorage → reload</td><td>Empty state message renders — not a blank void or JS error</td></tr>
<tr><td>Model-output failure</td><td>Any revision diff that mixed concerns or touched app.js</td><td>You rejected it and re-prompted (at least once, realistically)</td></tr>
<tr><td>Recovery</td><td>git diff before..after -- app.js</td><td>Empty or trivial (class names only) — logic untouched, provably</td></tr>
</table>
<p><strong>Known limitation:</strong> the rescue is visual + structural; a full accessibility pass (SPR-15 standard) is listed in HARDENING, not done here. <strong>Done =</strong> checklist + regression gate pass, before/after pair exists.</p>`,
  troubleshoot: `
<table class="tbl">
<tr><th>Symptom</th><th>Likely cause</th><th>How to inspect</th><th>Fix</th></tr>
<tr><td>Scaffold came out too clean</td><td>Model resisted making a mess</td><td>Squint test on buttons/spacing</td><td>Re-run scaffold prompt verbatim; emphasize the '4 developers' line</td></tr>
<tr><td>Rescue broke add/delete</td><td>Agent 'cleaned up' app.js or renamed classes JS depends on</td><td>git diff HEAD~1 -- app.js index.html; console errors</td><td>git checkout last-good; re-prompt with 'styling only, JS-referenced classes are frozen'</td></tr>
<tr><td>Agent fixed everything in one giant diff</td><td>One-concern-per-prompt rule ignored or missing</td><td>Diff touches fonts AND colors AND spacing</td><td>Reject; re-prompt one concern; the audit order is the queue</td></tr>
<tr><td>Old values keep reappearing</td><td>New CSS appended instead of replacing; dead rules linger</td><td>grep styles.css for off-scale px values and rogue hexes</td><td>Ask for removal of superseded rules, then grep again to confirm zero</td></tr>
<tr><td>Mobile fix broke desktop</td><td>Edits outside the media query</td><td>Check 1280px after every mobile change</td><td>Revert; 'media query only' in the re-prompt</td></tr>
</table>
<p><strong>Alternative path:</strong> if directed revision keeps fighting you after milestone 4, fall back to rebuild-from-rules: keep index.html + app.js, delete styles.css, and generate fresh CSS from RESCUE.md in one constrained shot. That's a legitimate m16l2-style adopt-vs-rebuild call — document why you took it.</p>`,
  spec: [
    "A 'before' git tag exists and the app at that tag fully functions: add, complete, delete, and refresh-persist all work",
    "AUDIT.md lists real values pulled from the code (fonts, sizes, spacing, colors, button variants) with a stated target per category, not just opinions",
    "RESCUE.md and CLAUDE.md exist and were committed before any revision commits",
    "The rescued app passes the same function test as the 'before' tag: add, complete, delete, and refresh-persist all still work",
    "git diff between the before and after tags on app.js contains no logic changes (styling/class-name changes only)",
    "375px layout is fixed: no horizontal overflow, tap targets usable",
    "Every line of the final checklist (from the sprint's milestone 6) is verified by grep or inspection, not memory"
  ],
  evaluate: `
<p>The rescue is only real if function survived and the audit-to-fix trail is provable. Walk these against your repo, not your memory of what you changed.</p>
<div class="code-wrap"><div class="code-title">CHECK 1 — before tag works</div>
<pre>git worktree add ../rescue-before before &amp;&amp; cd ../rescue-before</pre></div>
<p>Open the checked-out copy, add a task, mark it complete, delete one, refresh the page. Passes when all four work and tasks persist across refresh. Fails on any broken action — that means you tagged a broken state as the baseline.</p>
<div class="code-wrap"><div class="code-title">CHECK 2 — audit has real values</div>
<pre>Open AUDIT.md next to styles.css</pre></div>
<p>Passes when each "found" line lists actual values you can find in styles.css (real hex codes, real px numbers) and each has a stated target. Fails if any category says something vague like "inconsistent" with no concrete list.</p>
<div class="code-wrap"><div class="code-title">CHECK 3 — rules before revision</div>
<pre>git log --oneline --reverse -- RESCUE.md CLAUDE.md styles.css</pre></div>
<p>Passes when RESCUE.md and CLAUDE.md's commits precede the first post-audit styles.css revision commit. Fails if styling changes were committed before the rules files existed.</p>
<div class="code-wrap"><div class="code-title">CHECK 4 — after tag still works</div>
<pre>cd back into the rescued repo; add, complete, delete, refresh</pre></div>
<p>Passes when all four behaviors from Check 1 still work identically. Fails on any regression — a rescue that breaks function is a demolition, not a fix.</p>
<div class="code-wrap"><div class="code-title">CHECK 5 — app.js untouched</div>
<pre>git diff before after -- app.js</pre></div>
<p>Passes on an empty diff or trivial class-name-only changes. Fails if any conditional, event handler, or data logic changed — styling fixes should never touch behavior.</p>
<div class="code-wrap"><div class="code-title">CHECK 6 — mobile fixed</div>
<pre>DevTools -> device toolbar -> 375px, exercise add/complete/delete</pre></div>
<p>Passes when there's no horizontal scrollbar and all actions are usable at that width. Fails on overflow or unusably small tap targets.</p>
<div class="code-wrap"><div class="code-title">CHECK 7 — checklist verified, not recalled</div>
<pre>grep -n "font-size" styles.css; grep -n "margin\\|padding" styles.css; grep -Eo "#[0-9a-fA-F]{3,6}" styles.css</pre></div>
<p>Passes when every value returned matches your RESCUE.md target scale/token set. Fails on any off-scale size or any hex color outside your token list (outside :root) turning up in the grep output.</p>
<p>All seven green: MARK AS VERIFIED. Any red: the troubleshoot table below covers exactly these failure shapes (scaffold too clean, rescue broke add/delete, one giant diff, old values reappearing, mobile broke desktop) with cause and fix.</p>`,
  ship: `
<p>Deploy the rescued app (same drill as SPR-15 — <span class="dim">vercel --prod</span> or Netlify Drop). For the full effect, deploy the 'before' tag too:</p>
<div class="code-wrap"><div class="code-title">TERMINAL — ship both states</div>
<pre>git worktree add ../taskpile-before before   # checkout the tag
cd ../taskpile-before && vercel --prod       # before URL
cd ../ui-rescue && vercel --prod             # after URL</pre></div>
<p>Verify live: both URLs render, rescued app passes the regression gate in production. The shipped artifact is the PAIR — before/after screenshots plus both links is a case study, and case studies are what sell rescue work (MOD-08).</p>`,
  understand: `
<p>You ran the professional inheritance protocol: <strong>stabilize before improving</strong> (working-mess commit), <strong>audit before prescribing</strong> (counts, not opinions — the audit made every fix checkable), <strong>rules before revision</strong> (the agent executed YOUR system instead of inventing taste), and <strong>diff review as the acceptance gate</strong> with function as the regression test. Notice what made the AI effective here: it wasn't smarter prompting adjectives, it was narrower scope per prompt plus an external definition of correct. That's MOD-09's whole thesis wearing a designer's coat.</p>`,
  improve: ["Run the SPR-15 accessibility pass on the rescued app — contrast and focus states were out of scope here", "Add a grep-based token-lint script that fails on off-scale values; you now have a design CI gate", "Rescue a real project you own with the same protocol and clock it", "Write the before/after up as a portfolio case study — rescue work demos better than greenfield"],
  pattern: "Stabilize → audit → rules → small reviewed diffs → regression-gated verify. Inherited-mess protocol, AI as the directed executor.",
  resources: [
    { type: "docs", title: "Claude Code — common workflows", desc: "Codebase inspection, plan mode, refactor-in-increments recipes — the moves the revision phase runs on.", url: "https://code.claude.com/docs/en/common-workflows", src: "code.claude.com", official: true, checked: "2026-07-11" },
    { type: "docs", title: "Claude Code — memory & CLAUDE.md", desc: "How the rescue rules get enforced session over session.", url: "https://code.claude.com/docs/en/memory", src: "code.claude.com", official: true, checked: "2026-07-11" },
    { type: "docs", title: "web.dev — Learn Accessibility", desc: "The reference for the HARDENING pass this sprint defers.", url: "https://web.dev/learn/accessibility", src: "web.dev", official: true, checked: "2026-07-11" },
    { type: "docs", title: "Bolt — prompt effectively", desc: "Vendor-official version of the same discipline (target files, lock code, incremental requests) — useful if you run the rescue in a builder instead.", url: "https://support.bolt.new/best-practices/prompting-effectively", src: "support.bolt.new", official: true, checked: "2026-07-11" }
  ]
}
);

Object.assign(LESSON_SPRINTS, {
  m15l3: "ai-landing",
  m16l2: "ui-rescue"
});

RESOURCES.push(
  {
    id: "design-claude-code-common-workflows",
    title: "Claude Code — Common workflows",
    url: "https://code.claude.com/docs/en/common-workflows",
    category: "official-docs",
    publisher: "Anthropic", official: true,
    topics: ["claude-code", "design-workflow", "plan-mode", "images-as-context"],
    relatedModules: ["m15"], relatedSprints: ["ai-landing", "ui-rescue"],
    level: "beginner",
    whyUseful: "Official recipes for the exact moves m15l3 teaches: codebase overview prompts, plan mode before editing, screenshots/images as context, subagent delegation.",
    dateChecked: "2026-07-11"
  },
  {
    id: "design-claude-code-memory",
    title: "Claude Code — How Claude remembers your project (CLAUDE.md)",
    url: "https://code.claude.com/docs/en/memory",
    category: "official-docs",
    publisher: "Anthropic", official: true,
    topics: ["claude-code", "claude-md", "design-constraints"],
    relatedModules: ["m15"], relatedSprints: ["ai-landing", "ui-rescue"],
    level: "beginner",
    whyUseful: "Full CLAUDE.md reference — scoping, load order, writing effective instructions. Where design tokens and don't-rewrite rules live so they persist across sessions.",
    dateChecked: "2026-07-11",
    warnings: ["The old docs.anthropic.com/en/docs/claude-code/memory URL 301-redirects here; use this canonical URL"]
  },
  {
    id: "design-v0-docs",
    title: "v0 documentation",
    url: "https://v0.app/docs/",
    category: "official-docs",
    publisher: "Vercel", official: true,
    topics: ["ai-app-builders", "v0"],
    relatedModules: ["m16"], relatedSprints: [],
    level: "beginner",
    whyUseful: "Official ground truth for what v0 is and does: prompting via text/screenshots/Figma, integrations, deployment — the source for the m16l1 comparison column.",
    dateChecked: "2026-07-11",
    warnings: ["v0.dev URLs 308-redirect to v0.app — the product's docs domain moved; expect further drift"]
  },
  {
    id: "design-v0-design-systems",
    title: "v0 — Design systems",
    url: "https://v0.app/docs/design-systems",
    category: "official-docs",
    publisher: "Vercel", official: true,
    topics: ["design-systems", "design-tokens", "ai-app-builders"],
    relatedModules: ["m15", "m16"], relatedSprints: [],
    level: "intermediate",
    whyUseful: "Shows how a commercial builder consumes design systems (Tailwind tokens, shadcn/ui registries) — external proof that m15l2's artifacts are what AI tools actually want.",
    dateChecked: "2026-07-11",
    warnings: ["Page itself notes this is the legacy workflow and Design Systems 2.0 is current — check for the newer doc when using"]
  },
  {
    id: "design-lovable-welcome",
    title: "Lovable — Welcome / introduction",
    url: "https://docs.lovable.dev/introduction/welcome",
    category: "official-docs",
    publisher: "Lovable", official: true,
    topics: ["ai-app-builders", "lovable"],
    relatedModules: ["m16"], relatedSprints: [],
    level: "beginner",
    whyUseful: "Official framing of Lovable: full-stack natural-language builds, GitHub code ownership, Supabase backend — source for the m16l1 comparison column.",
    dateChecked: "2026-07-11"
  },
  {
    id: "design-lovable-best-practices",
    title: "Lovable — Best practices",
    url: "https://docs.lovable.dev/tips-tricks/best-practice",
    category: "official-docs",
    publisher: "Lovable", official: true,
    topics: ["ai-app-builders", "prompting", "design-workflow"],
    relatedModules: ["m15", "m16"], relatedSprints: [],
    level: "beginner",
    whyUseful: "Vendor-official validation of the course's core moves: knowledge files (briefs), verbose prompts with screenshots, plan mode, version pinning, and when to start over.",
    dateChecked: "2026-07-11"
  },
  {
    id: "design-bolt-intro",
    title: "Bolt — Introduction",
    url: "https://support.bolt.new/get-started/intro-bolt",
    category: "official-docs",
    publisher: "StackBlitz (Bolt)", official: true,
    topics: ["ai-app-builders", "bolt"],
    relatedModules: ["m16"], relatedSprints: [],
    level: "beginner",
    whyUseful: "Official intro to Bolt: browser-based web/mobile building, integrated hosting and databases, code-ownership claims — source for the m16l1 comparison column.",
    dateChecked: "2026-07-11"
  },
  {
    id: "design-bolt-prompting",
    title: "Bolt — Prompt effectively",
    url: "https://support.bolt.new/best-practices/prompting-effectively",
    category: "official-docs",
    publisher: "StackBlitz (Bolt)", official: true,
    topics: ["ai-app-builders", "prompting", "bolt"],
    relatedModules: ["m16"], relatedSprints: ["ui-rescue"],
    level: "beginner",
    whyUseful: "Official prompting discipline for builders — target files, lock code, one feature at a time — the builder-side mirror of the small-diff workflow in m15l3.",
    dateChecked: "2026-07-11"
  },
  {
    id: "design-webdev-accessibility",
    title: "web.dev — Learn Accessibility",
    url: "https://web.dev/learn/accessibility",
    category: "official-docs",
    publisher: "Google (web.dev)", official: true,
    topics: ["accessibility", "design-systems", "contrast", "focus"],
    relatedModules: ["m15"], relatedSprints: ["ai-landing", "ui-rescue"],
    level: "beginner",
    whyUseful: "Free evergreen course covering everything m15l2's accessibility basics point at: contrast, keyboard focus, semantics, forms, and testing.",
    dateChecked: "2026-07-11"
  },
  {
    id: "design-lighthouse-overview",
    title: "Lighthouse — Overview",
    url: "https://developer.chrome.com/docs/lighthouse/overview",
    category: "official-docs",
    publisher: "Google (Chrome)", official: true,
    topics: ["performance", "accessibility", "auditing"],
    relatedModules: ["m15"], relatedSprints: ["ai-landing"],
    level: "beginner",
    whyUseful: "The one-click audit tool used as the verification gate in m15l2 and SPR-15's performance/accessibility milestone.",
    dateChecked: "2026-07-11"
  }
);
