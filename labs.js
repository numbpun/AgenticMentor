/* ============================================================
   AGENTIC MENTOR — Interactive labs
   sim | calc | timer | pipeline — each renders into a container
   ============================================================ */

const LabRenderers = {

  /* ---------- LAB-A: Orchestration Simulator ---------- */
  sim(el) {
    el.innerHTML = `
      <div class="lesson-head">
        <div class="kicker">LAB-A // ORCHESTRATION SIMULATOR</div>
        <h1>Sequential vs Parallel</h1>
        <p class="dim" style="margin-top:10px">One orchestrator, four workers, four independent tasks. Dispatch them one-by-one, or all at once — and watch the mission clock.</p>
      </div>
      <div class="lab-panel">
        <div class="lab-controls">
          <div class="toggle-group" id="sim-mode">
            <button data-mode="seq" class="on">SEQUENTIAL</button>
            <button data-mode="par">PARALLEL</button>
          </div>
          <button class="btn btn-primary" id="sim-run" style="padding:9px 20px;font-size:12px">▶ RUN MISSION</button>
          <button class="btn btn-ghost" id="sim-reset" style="padding:9px 20px;font-size:12px">⟲ RESET</button>
        </div>
        <div class="sim-track" id="sim-track"></div>
        <div class="sim-readout">
          <div class="ro"><div class="v" id="sim-clock">0.0</div><div class="l">MISSION CLOCK (MIN)</div></div>
          <div class="ro"><div class="v" id="sim-seq-time">—</div><div class="l">SEQUENTIAL TOTAL</div></div>
          <div class="ro win"><div class="v" id="sim-saved">—</div><div class="l">TIME SAVED BY PARALLEL</div></div>
        </div>
        <p class="dim" style="font-size:12px;margin-top:16px">Sequential total = sum of all tasks. Parallel total = longest single task (plus orchestrator overhead). This is why fan-outs (MOD-03) feel like cheating: 4 independent research tasks that take 22 minutes in a row finish in ~8.</p>
      </div>
      <a class="next-sprint" href="#/sprint/agent-team">
        <span class="ns-label">READY FOR THE REAL THING ▸</span>
        <span class="ns-title">SPR-04 — Agent Project Team</span>
        <span class="dim" style="font-size:11px">This simulator shows the idea. The sprint has you BUILD a 4-role agent team and measure it against a solo agent.</span>
      </a>`;

    const TASKS = [
      { name: "ORCH · plan & merge", dur: 2, orch: true },
      { name: "W1 · research hosting", dur: 5 },
      { name: "W2 · pricing scan", dur: 4 },
      { name: "W3 · codebase audit", dur: 8 },
      { name: "W4 · content draft", dur: 5 }
    ];
    const workers = TASKS.slice(1);
    const seqTotal = TASKS[0].dur + workers.reduce((s, t) => s + t.dur, 0);
    const parTotal = TASKS[0].dur + Math.max(...workers.map(t => t.dur));

    let mode = "seq", running = false, raf = null;

    const track = el.querySelector("#sim-track");
    function drawLanes() {
      track.innerHTML = TASKS.map((t, i) => `
        <div class="sim-lane ${t.orch ? "orch" : ""}">
          <div class="lane-name">${t.name}</div>
          <div class="lane-bar-wrap"><div class="lane-bar" id="lane-${i}">${t.dur} min</div></div>
        </div>`).join("");
    }
    drawLanes();
    el.querySelector("#sim-seq-time").textContent = seqTotal + "m";

    el.querySelector("#sim-mode").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b || running) return;
      mode = b.dataset.mode;
      el.querySelectorAll("#sim-mode button").forEach(x => x.classList.toggle("on", x === b));
      reset();
    });

    function reset() {
      running = false; if (raf) cancelAnimationFrame(raf);
      drawLanes();
      el.querySelector("#sim-clock").textContent = "0.0";
      el.querySelector("#sim-saved").textContent = "—";
    }
    el.querySelector("#sim-reset").addEventListener("click", reset);

    el.querySelector("#sim-run").addEventListener("click", () => {
      if (running) return;
      reset(); running = true;
      // schedule: [startMin, endMin] per task
      const total = mode === "seq" ? seqTotal : parTotal;
      const sched = [];
      if (mode === "seq") {
        sched.push([0, TASKS[0].dur]);
        let t = TASKS[0].dur;
        workers.forEach(w => { sched.push([t, t + w.dur]); t += w.dur; });
      } else {
        sched.push([0, TASKS[0].dur]);
        workers.forEach(w => sched.push([TASKS[0].dur, TASKS[0].dur + w.dur]));
      }
      const MS_PER_MIN = 320; // sim speed
      const t0 = performance.now();
      function tick(now) {
        const simMin = Math.min((now - t0) / MS_PER_MIN, total);
        el.querySelector("#sim-clock").textContent = simMin.toFixed(1);
        TASKS.forEach((task, i) => {
          const [s, e2] = sched[i];
          const frac = Math.max(0, Math.min(1, (simMin - s) / (e2 - s)));
          const bar = el.querySelector("#lane-" + i);
          if (bar) {
            bar.style.width = (frac * 100) + "%";
            if (frac >= 1) bar.classList.add("done-bar");
          }
        });
        if (simMin < total) { raf = requestAnimationFrame(tick); }
        else {
          running = false;
          if (mode === "par") el.querySelector("#sim-saved").textContent = (seqTotal - parTotal) + "m";
          else el.querySelector("#sim-saved").textContent = "run PARALLEL →";
        }
      }
      raf = requestAnimationFrame(tick);
    });
  },

  /* ---------- LAB-B: Token Calculator ---------- */
  calc(el) {
    el.innerHTML = `
      <div class="lesson-head">
        <div class="kicker">LAB-B // TOKEN ECONOMY CALCULATOR</div>
        <h1>What does your workflow cost?</h1>
        <p class="dim" style="margin-top:10px">Approximate pricing — the point is the <em>ratios</em>: model routing and warm caches move real money. Verify live prices at platform.claude.com/docs/en/about-claude/pricing.</p>
      </div>
      <div class="lab-panel">
        <div class="calc-grid">
          <div class="calc-col">
            <h4>Your usage</h4>
            <div class="calc-field">
              <label><span>MODEL</span></label>
              <select id="c-model">
                <option value="haiku">Haiku 4.5 — $1 / $5 per MTok</option>
                <option value="sonnet" selected>Sonnet — $3 / $15 per MTok</option>
                <option value="opus">Opus 4.8 — $5 / $25 per MTok</option>
              </select>
            </div>
            <div class="calc-field">
              <label><span>SESSIONS / DAY</span><span id="v-sess">3</span></label>
              <input type="range" id="c-sess" min="1" max="12" value="3">
            </div>
            <div class="calc-field">
              <label><span>TURNS / SESSION</span><span id="v-turns">20</span></label>
              <input type="range" id="c-turns" min="5" max="80" value="20">
            </div>
            <div class="calc-field">
              <label><span>AVG CONTEXT / TURN (K TOKENS IN)</span><span id="v-ctx">25K</span></label>
              <input type="range" id="c-ctx" min="5" max="150" value="25">
            </div>
            <div class="calc-field">
              <label><span>AVG OUTPUT / TURN (K TOKENS)</span><span id="v-out">1K</span></label>
              <input type="range" id="c-out" min="1" max="10" value="1">
            </div>
            <div class="calc-field">
              <label><span>WARM CACHE (WORK IN BURSTS)</span></label>
              <div class="toggle-group" id="c-cache">
                <button data-v="on" class="on">CACHED</button>
                <button data-v="off">COLD</button>
              </div>
            </div>
          </div>
          <div class="calc-col">
            <h4>Estimated cost</h4>
            <div class="calc-out">
              <div class="sub">PER MONTH (30 DAYS)</div>
              <div class="big" id="c-month">$0</div>
              <div class="calc-row"><span>Per day</span><span id="c-day">$0</span></div>
              <div class="calc-row"><span>Per session</span><span id="c-per-sess">$0</span></div>
              <div class="calc-row"><span>Input share</span><span id="c-in-share">—</span></div>
            </div>
            <div class="calc-out" style="margin-top:14px">
              <div class="sub">IF YOU CHANGED ONE THING…</div>
              <div class="calc-row"><span id="c-alt-cache-label">Cold cache instead</span><span id="c-alt-cache">—</span></div>
              <div class="calc-row"><span>Same work on Haiku</span><span id="c-alt-haiku">—</span></div>
              <div class="calc-row"><span>Same work on Opus</span><span id="c-alt-opus">—</span></div>
              <div class="calc-row"><span>Context halved (scoped reads)</span><span id="c-alt-half">—</span></div>
            </div>
          </div>
        </div>
      </div>`;

    const PRICE = { haiku: [1, 5], sonnet: [3, 15], opus: [5, 25] }; // $/MTok in,out
    let cache = true;

    function cost(model, cached, sess, turns, ctxK, outK) {
      const [pin, pout] = PRICE[model];
      // warm cache: ~85% of input tokens read from cache at ~10% price, 15% fresh (incl. 1.25x write premium approx folded in)
      const effIn = cached ? (0.15 * 1.15 + 0.85 * 0.1) : 1;
      const inTok = sess * turns * ctxK * 1000;
      const outTok = sess * turns * outK * 1000;
      return (inTok * effIn * pin + outTok * pout) / 1e6; // per day
    }

    function fmt(x) { return "$" + (x >= 100 ? Math.round(x) : x.toFixed(2)); }

    function update() {
      const model = el.querySelector("#c-model").value;
      const sess = +el.querySelector("#c-sess").value;
      const turns = +el.querySelector("#c-turns").value;
      const ctxK = +el.querySelector("#c-ctx").value;
      const outK = +el.querySelector("#c-out").value;
      el.querySelector("#v-sess").textContent = sess;
      el.querySelector("#v-turns").textContent = turns;
      el.querySelector("#v-ctx").textContent = ctxK + "K";
      el.querySelector("#v-out").textContent = outK + "K";

      const day = cost(model, cache, sess, turns, ctxK, outK);
      el.querySelector("#c-month").textContent = fmt(day * 30);
      el.querySelector("#c-day").textContent = fmt(day);
      el.querySelector("#c-per-sess").textContent = fmt(day / sess);

      const [pin, pout] = PRICE[model];
      const effIn = cache ? (0.15 * 1.15 + 0.85 * 0.1) : 1;
      const inCost = sess * turns * ctxK * 1000 * effIn * pin / 1e6;
      el.querySelector("#c-in-share").textContent = Math.round(100 * inCost / day) + "% of spend";

      const altCache = cost(model, !cache, sess, turns, ctxK, outK) * 30;
      el.querySelector("#c-alt-cache-label").textContent = cache ? "Cold cache instead" : "Warm cache instead";
      el.querySelector("#c-alt-cache").textContent = fmt(altCache) + "/mo";
      el.querySelector("#c-alt-haiku").textContent = fmt(cost("haiku", cache, sess, turns, ctxK, outK) * 30) + "/mo";
      el.querySelector("#c-alt-opus").textContent = fmt(cost("opus", cache, sess, turns, ctxK, outK) * 30) + "/mo";
      el.querySelector("#c-alt-half").textContent = fmt(cost(model, cache, sess, turns, ctxK / 2, outK) * 30) + "/mo";
    }

    el.querySelector("#c-cache").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      cache = b.dataset.v === "on";
      el.querySelectorAll("#c-cache button").forEach(x => x.classList.toggle("on", x === b));
      update();
    });
    el.querySelectorAll("select,input").forEach(i => i.addEventListener("input", update));
    update();
  },

  /* ---------- LAB-C: Ship Timer ---------- */
  timer(el) {
    const PHASES = [
      { at: 0,   end: 20,  name: "SCOPE-CUT",      desc: "One user, one problem, one action. 4-part briefing. Cut everything else." },
      { at: 20,  end: 40,  name: "SCAFFOLD",       desc: "Skeleton: structure, layout, fake data. Deployable from minute one." },
      { at: 40,  end: 110, name: "PARALLEL BUILD", desc: "Fan out agents (worktrees). You review and steer, not type." },
      { at: 110, end: 140, name: "VERIFY",         desc: "ship-check skill + code-reviewer + click through like a rude stranger." },
      { at: 140, end: 160, name: "DEPLOY",         desc: "vercel --prod / netlify deploy / GH Pages. A URL exists." },
      { at: 160, end: 180, name: "ANNOUNCE",       desc: "Launch post + 5 DMs. Then add it to the Venture Pipeline." }
    ];
    const TOTAL = 180 * 60 * 1000;
    const KEY = "am_timer_v1";

    el.innerHTML = `
      <div class="lesson-head">
        <div class="kicker">LAB-C // SHIP TIMER — T-MINUS 3:00:00</div>
        <h1>The Capstone Clock</h1>
        <p class="dim" style="margin-top:10px">Start it when you start MOD-07's capstone. It survives reloads. When it hits zero, whatever you have IS v1 — ship it.</p>
      </div>
      <div class="lab-panel">
        <div class="timer-display" id="t-disp">3:00:00</div>
        <div class="lab-controls" style="justify-content:center">
          <button class="btn btn-primary" id="t-start">▶ START MISSION</button>
          <button class="btn btn-ghost" id="t-reset">⟲ ABORT / RESET</button>
        </div>
        <div class="timer-phases" id="t-phases"></div>
      </div>`;

    const disp = el.querySelector("#t-disp");
    let iv = null;

    function state() { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } }
    function save(s) { localStorage.setItem(KEY, JSON.stringify(s)); }

    function elapsed() {
      const s = state();
      if (!s || !s.startedAt) return 0;
      return Math.min(Date.now() - s.startedAt, TOTAL);
    }

    function renderPhases(elapsedMin) {
      el.querySelector("#t-phases").innerHTML = PHASES.map(p => {
        const cls = elapsedMin >= p.end ? "past" : (elapsedMin >= p.at ? "now" : "");
        return `<div class="timer-phase ${cls}">
          <div class="tp-window">${p.at}–${p.end} min</div>
          <div><div class="tp-name">${p.name}</div><div class="tp-desc">${p.desc}</div></div>
        </div>`;
      }).join("");
    }

    function tick() {
      const e2 = elapsed();
      const rem = TOTAL - e2;
      const h = Math.floor(rem / 3600000), m = Math.floor(rem / 60000) % 60, s = Math.floor(rem / 1000) % 60;
      disp.textContent = h + ":" + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
      disp.classList.toggle("warn", rem < 30 * 60 * 1000);
      renderPhases(e2 / 60000);
      if (rem <= 0) { disp.textContent = "SHIP IT"; clearInterval(iv); iv = null; }
    }

    el.querySelector("#t-start").addEventListener("click", () => {
      if (!state() || !state().startedAt) { save({ startedAt: Date.now() }); }
      if (!iv) iv = setInterval(tick, 500);
      tick();
    });
    el.querySelector("#t-reset").addEventListener("click", () => {
      localStorage.removeItem(KEY);
      if (iv) { clearInterval(iv); iv = null; }
      disp.classList.remove("warn");
      disp.textContent = "3:00:00";
      renderPhases(-1);
    });

    // resume if running
    if (state() && state().startedAt) { iv = setInterval(tick, 500); tick(); }
    else renderPhases(-1);
  },

  /* ---------- LAB-D: Venture Pipeline ---------- */
  pipeline(el) {
    const KEY = "am_pipeline_v1";
    const COLS = ["Idea", "Built", "Shipped", "Pitched", "Paid"];

    function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
    function save(cards) { localStorage.setItem(KEY, JSON.stringify(cards)); }

    el.innerHTML = `
      <div class="lesson-head">
        <div class="kicker">LAB-D // VENTURE PIPELINE — MONETIZATION BOARD</div>
        <h1>Idea → Paid</h1>
        <p class="dim" style="margin-top:10px">Every product, offer, and pitch lives here. Move cards right. The only column that matters is the last one.</p>
      </div>
      <div class="lab-panel">
        <div class="pipe-add">
          <input type="text" id="p-new" placeholder="New venture… (e.g. '3D site offer for local gyms')" maxlength="80">
          <button class="btn btn-primary" id="p-add" style="padding:10px 20px;font-size:12px">+ ADD</button>
        </div>
        <div class="pipe-board" id="p-board"></div>
        <div class="first-dollar" id="p-dollar"></div>
      </div>`;

    function render() {
      const cards = load();
      el.querySelector("#p-board").innerHTML = COLS.map((col, ci) => `
        <div class="pipe-col ${col === "Paid" ? "paid" : ""}">
          <div class="pipe-col-head"><span>${col.toUpperCase()}</span><span>${cards.filter(c => c.col === ci).length}</span></div>
          <div class="pipe-col-body">
            ${cards.filter(c => c.col === ci).map(c => `
              <div class="pipe-card">
                <div>${c.text}</div>
                <div class="pc-actions">
                  ${ci > 0 ? `<button data-id="${c.id}" data-act="left">◀</button>` : ""}
                  ${ci < COLS.length - 1 ? `<button data-id="${c.id}" data-act="right">▶</button>` : ""}
                  <button data-id="${c.id}" data-act="del" class="del">✕</button>
                </div>
              </div>`).join("")}
          </div>
        </div>`).join("");
      const paid = cards.filter(c => c.col === 4).length;
      el.querySelector("#p-dollar").innerHTML = paid > 0
        ? `<b>◉ ${paid} venture${paid > 1 ? "s" : ""} PAID.</b> The loop works. Raise your prices and run it again.`
        : `<b>FIRST-DOLLAR WATCH:</b> nothing in PAID yet. The move that changes it: 5 outreach DMs with your demo link (MOD-08, lesson 4). Send them today.`;
    }

    el.querySelector("#p-add").addEventListener("click", add);
    el.querySelector("#p-new").addEventListener("keydown", e => { if (e.key === "Enter") add(); });
    function add() {
      const input = el.querySelector("#p-new");
      const text = input.value.trim();
      if (!text) return;
      const cards = load();
      cards.push({ id: Date.now() + "" + Math.random().toString(36).slice(2, 6), text, col: 0 });
      save(cards); input.value = ""; render();
    }

    el.querySelector("#p-board").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      let cards = load();
      const c = cards.find(x => x.id === b.dataset.id); if (!c) return;
      if (b.dataset.act === "left") c.col = Math.max(0, c.col - 1);
      if (b.dataset.act === "right") c.col = Math.min(4, c.col + 1);
      if (b.dataset.act === "del") cards = cards.filter(x => x.id !== c.id);
      save(cards); render();
    });

    render();
  }
};
