/* ============================================================
   AGENTIC MENTOR — app core: router, nav, progress, widgets
   ============================================================ */

(function () {
  const DONE_KEY = "am_done_v1";
  const PROOF_KEY = "am_proof_v1";
  const SPRINT_KEY = "am_sprint_v1";
  const viewport = document.getElementById("viewport");
  const nav = document.getElementById("nav");

  /* ---------- state ---------- */
  function loadSet(key) { try { return new Set(JSON.parse(localStorage.getItem(key)) || []); } catch (e) { return new Set(); } }
  function saveSet(key, set) { localStorage.setItem(key, JSON.stringify([...set])); }
  let done = loadSet(DONE_KEY);
  let proofs = loadSet(PROOF_KEY);
  let sprintChecks = loadSet(SPRINT_KEY);

  const allLessons = MODULES.flatMap(m => m.lessons.map(l => ({ mod: m, lesson: l })));
  const totalLessons = allLessons.length;
  function sprintShipped(s) { return sprintChecks.has(s.id + ":shipped"); }
  function shippedCount() { return SPRINTS.filter(sprintShipped).length; }

  function modProgress(m) {
    const d = m.lessons.filter(l => done.has(l.id)).length;
    return { d, t: m.lessons.length };
  }

  /* ---------- rail ---------- */
  function renderNav() {
    let html = `<a href="#/" class="nav-mod ${route().page === "home" ? "active" : ""}"><span class="mod-code">HOME</span><span>Mission Briefing</span></a>`;
    html += `<div class="nav-section-label">TRAINING MODULES</div>`;
    html += MODULES.map(m => {
      const p = modProgress(m);
      const r = route();
      const active = (r.page === "mod" && r.modId === m.id) || (r.page === "lesson" && r.modId === m.id);
      return `<a href="#/mod/${m.id}" class="nav-mod ${active ? "active" : ""}">
        <span class="mod-code">${m.code}</span>
        <span>${m.title}</span>
        <span class="mod-check ${p.d === p.t ? "" : "empty"}">${p.d === p.t ? "◉ DONE" : p.d + "/" + p.t}</span>
      </a>`;
    }).join("");
    html += `<div class="nav-section-label">SHIPPING SPRINTS</div>`;
    html += SPRINTS.map(s => {
      const active = route().page === "sprint" && route().sprintId === s.id;
      return `<a href="#/sprint/${s.id}" class="nav-mod ${active ? "active" : ""}">
        <span class="mod-code">${s.code}</span>
        <span>${s.title}</span>
        <span class="mod-check ${sprintShipped(s) ? "" : "empty"}">${sprintShipped(s) ? "◉" : "○"}</span>
      </a>`;
    }).join("");
    html += `<div class="nav-section-label">OPS TOOLS</div>`;
    html += LABS.map(l => {
      const active = route().page === "lab" && route().labId === l.id;
      return `<a href="#/lab/${l.id}" class="nav-mod ${active ? "active" : ""}">
        <span class="mod-code">${l.code}</span><span>${l.title}</span>
      </a>`;
    }).join("");
    nav.innerHTML = html;
  }

  function renderProgress() {
    const totalItems = totalLessons + SPRINTS.length;
    const doneItems = [...done].filter(id => allLessons.some(x => x.lesson.id === id)).length + shippedCount();
    const pct = totalItems ? Math.round(100 * doneItems / totalItems) : 0;
    document.getElementById("progress-pct").textContent = pct + "%";
    document.getElementById("progress-bar").style.width = pct + "%";
  }

  /* ---------- routing ---------- */
  function route() {
    const h = location.hash.replace(/^#\/?/, "");
    const parts = h.split("/").filter(Boolean);
    if (parts[0] === "mod" && parts[1]) return { page: "mod", modId: parts[1] };
    if (parts[0] === "lesson" && parts[1] && parts[2]) return { page: "lesson", modId: parts[1], lessonId: parts[2] };
    if (parts[0] === "lab" && parts[1]) return { page: "lab", labId: parts[1] };
    if (parts[0] === "sprint" && parts[1]) return { page: "sprint", sprintId: parts[1] };
    return { page: "home" };
  }

  function render() {
    const r = route();
    viewport.scrollTop = 0; window.scrollTo(0, 0);
    if (r.page === "home") renderHome();
    else if (r.page === "mod") renderModule(r.modId);
    else if (r.page === "lesson") renderLesson(r.modId, r.lessonId);
    else if (r.page === "lab") renderLab(r.labId);
    else if (r.page === "sprint") renderSprint(r.sprintId);
    renderNav(); renderProgress();
    document.getElementById("rail").classList.remove("open");
    enhanceCodeBlocks();
  }

  /* ---------- pages ---------- */
  function renderHome() {
    const doneCount = [...done].filter(id => allLessons.some(x => x.lesson.id === id)).length;
    const next = allLessons.find(x => !done.has(x.lesson.id));
    viewport.innerHTML = `
      <div class="hero fade-in">
        <div class="hero-eyebrow">OPERATOR TRAINING PROGRAM // ${MODULES.length} MISSIONS · ${SPRINTS.length} SPRINTS · ${LABS.length} TOOLS</div>
        <h1>COMMAND<br><span class="accent">AGENTS.</span><br><span class="outline">SHIP. EARN.</span></h1>
        <p class="hero-sub">You're not learning to "use AI." You're training to <b>run a crew of tireless specialist agents</b> — create them, orchestrate them in parallel, keep them honest, keep them cheap — and convert that into shipped products and <b>real revenue</b>. Every lesson ends with something you build and keep.</p>
        <div class="hero-cta-row">
          ${next
            ? `<a class="btn btn-primary" href="#/lesson/${next.mod.id}/${next.lesson.id}">▶ ${doneCount === 0 ? "BEGIN TRAINING" : "CONTINUE"} — ${next.mod.code}</a>`
            : `<a class="btn btn-primary" href="#/lab/pipeline">◉ ALL MISSIONS COMPLETE — RUN THE PIPELINE</a>`}
          <a class="btn btn-ghost" href="#/mod/m8">★ MONETIZATION FIRST</a>
        </div>
        <div class="hero-stats">
          <div class="hero-stat"><div class="num">${doneCount}/${totalLessons}</div><div class="lbl">LESSONS CLEARED</div></div>
          <div class="hero-stat"><div class="num">3h</div><div class="lbl">IDEA → SHIPPED</div></div>
          <div class="hero-stat"><div class="num">$0→$1</div><div class="lbl">THE ONLY KPI</div></div>
          <div class="hero-stat"><div class="num">∞</div><div class="lbl">PARALLEL WORKERS</div></div>
        </div>
      </div>
      <div class="section-head fade-in"><h2>Training Modules</h2><div class="rule"></div><span class="tag">BRIEF → BUILD → PROOF</span></div>
      <div class="mod-grid fade-in">
        ${MODULES.map(m => {
          const p = modProgress(m);
          return `<a class="mod-card ${m.priority ? "priority" : ""}" href="#/mod/${m.id}">
            <div class="code"><span>${m.code}</span><span class="${p.d === p.t ? "done" : ""}">${p.d === p.t ? "◉ COMPLETE" : p.d + " / " + p.t}</span></div>
            <h3>${m.title}</h3><p>${m.blurb}</p>
            <div class="mini-meter"><div style="width:${p.t ? 100 * p.d / p.t : 0}%"></div></div>
          </a>`;
        }).join("")}
      </div>
      <div class="section-head fade-in"><h2>Shipping Sprints</h2><div class="rule"></div><span class="tag">2–3 HRS → USABLE RESULT</span></div>
      <div class="mod-grid fade-in">
        ${SPRINTS.map(s => `<a class="mod-card sprint" href="#/sprint/${s.id}">
          <div class="code"><span>${s.code}</span><span class="${sprintShipped(s) ? "spr-shipped" : ""}">${sprintShipped(s) ? "◉ SHIPPED" : "⏱ " + s.timeTotal}</span></div>
          <h3>${s.title}</h3><p>${s.desc}</p>
        </a>`).join("")}
      </div>
      <div class="section-head fade-in"><h2>Ops Tools</h2><div class="rule"></div><span class="tag">HANDS ON</span></div>
      <div class="lab-strip fade-in">
        ${LABS.map(l => `<a class="lab-chip" href="#/lab/${l.id}"><div class="lab-code">${l.code}</div><h4>${l.title}</h4><p style="font-size:11px;margin-top:4px">${l.desc}</p></a>`).join("")}
      </div>`;
  }

  function renderModule(modId) {
    const m = MODULES.find(x => x.id === modId);
    if (!m) return renderHome();
    viewport.innerHTML = `
      <div class="crumb"><a href="#/">HOME</a> / ${m.code}</div>
      <div class="mod-head fade-in">
        <div class="mod-num">${m.num}</div>
        <h1>${m.title}</h1>
        <p class="mod-obj"><b>MISSION OBJECTIVE:</b> ${m.objective}</p>
      </div>
      <div class="lesson-list fade-in">
        ${m.lessons.map((l, i) => `
          <a class="lesson-row" href="#/lesson/${m.id}/${l.id}">
            <span class="idx">${m.num}.${i + 1}</span>
            <span class="t"><h4>${l.title}</h4><p>${l.sub}</p></span>
            <span class="state ${done.has(l.id) ? "done" : "todo"}">${done.has(l.id) ? "◉ CLEARED" : "○ PENDING"}</span>
          </a>`).join("")}
      </div>
      ${(() => {
        const rel = SPRINTS.filter(s => (s.prereqs || []).includes(m.id));
        return rel.length ? `
          <div class="section-head fade-in"><h2>Apply it</h2><div class="rule"></div><span class="tag">SHIPPING SPRINTS</span></div>
          <div class="lab-strip fade-in">
            ${rel.map(s => `<a class="lab-chip" href="#/sprint/${s.id}"><div class="lab-code">${s.code} · ${sprintShipped(s) ? "◉ SHIPPED" : s.timeTotal}</div><h4>${s.title}</h4><p style="font-size:11px;margin-top:4px">${s.desc}</p></a>`).join("")}
          </div>` : "";
      })()}`;
  }

  const RES_TYPE_CLASS = { video: "video", course: "course" };
  function renderLesson(modId, lessonId) {
    const m = MODULES.find(x => x.id === modId);
    const l = m && m.lessons.find(x => x.id === lessonId);
    if (!l) return renderHome();
    const idx = m.lessons.indexOf(l);
    const prev = m.lessons[idx - 1];
    const next = m.lessons[idx + 1];
    const nextMod = MODULES[MODULES.indexOf(m) + 1];
    const isDone = done.has(l.id);

    viewport.innerHTML = `
      <div class="crumb"><a href="#/">HOME</a> / <a href="#/mod/${m.id}">${m.code}</a> / LESSON ${m.num}.${idx + 1}</div>
      <div class="lesson-shell">
        <div class="lesson-head fade-in">
          <div class="kicker">${m.code} · LESSON ${m.num}.${idx + 1}</div>
          <h1>${l.title}</h1>
          <p class="dim" style="margin-top:10px">${l.sub}</p>
        </div>
        <div class="lesson-body">
          <div class="phase-label brief fade-in">◈ BRIEF — understand it</div>
          <div class="fade-in">${l.brief}</div>

          <div class="phase-label build">▸ BUILD — do it now</div>
          <div class="mission-card">
            <h4>${l.build.title}</h4>
            <div class="mission-time">${l.build.time}</div>
            ${l.build.html}
          </div>

          <div class="phase-label proof">✓ PROOF — it happened</div>
          <ul class="proof-list">
            ${l.proof.map((p, i) => {
              const pid = l.id + ":" + i;
              return `<li><div class="proof-item ${proofs.has(pid) ? "checked" : ""}" data-proof="${pid}">
                <span class="box">${proofs.has(pid) ? "✓" : ""}</span><span class="txt">${p}</span>
              </div></li>`;
            }).join("")}
          </ul>

          <div class="phase-label resources">⌕ RESOURCES — go deeper</div>
          <div class="res-grid">
            ${l.resources.map(r => `
              <a class="res-card" href="${r.url}" target="_blank" rel="noopener">
                <span class="res-type ${RES_TYPE_CLASS[r.type] || ""}">${r.type.toUpperCase()}</span>
                <h5>${r.title}</h5><p>${r.desc}</p>
                <div class="res-src">→ ${r.src}</div>
              </a>`).join("")}
          </div>

          <div class="complete-bar">
            <span class="cb-text">${isDone ? "Mission logged. Readiness updated." : "Checked every proof box? Then log it."}</span>
            <button class="btn-complete ${isDone ? "is-done" : ""}" id="complete-btn">${isDone ? "◉ CLEARED — UNDO" : "✓ MARK LESSON CLEARED"}</button>
          </div>
          ${(() => {
            const sp = typeof LESSON_SPRINTS !== "undefined" && LESSON_SPRINTS[l.id] && SPRINTS.find(x => x.id === LESSON_SPRINTS[l.id]);
            return sp ? `<a class="next-sprint" href="#/sprint/${sp.id}">
              <span class="ns-label">RUN THE SPRINT ▸</span>
              <span class="ns-title">${sp.code} — ${sp.title}</span>
              <span class="dim" style="font-size:11px">${sp.timeTotal} · guided build, checkpoints, tests, ship step</span>
            </a>` : "";
          })()}

          <div class="lesson-nav">
            ${prev ? `<a class="btn btn-ghost" href="#/lesson/${m.id}/${prev.id}">◀ PREV</a>` : `<a class="btn btn-ghost" href="#/mod/${m.id}">◀ ${m.code}</a>`}
            ${next ? `<a class="btn btn-primary" href="#/lesson/${m.id}/${next.id}">NEXT LESSON ▶</a>`
              : (nextMod ? `<a class="btn btn-primary" href="#/mod/${nextMod.id}">NEXT: ${nextMod.code} ▶</a>` : `<a class="btn btn-primary" href="#/lab/pipeline">TO THE PIPELINE ▶</a>`)}
          </div>
        </div>
      </div>`;

    viewport.querySelectorAll(".proof-item").forEach(item => {
      item.addEventListener("click", () => {
        const pid = item.dataset.proof;
        if (proofs.has(pid)) proofs.delete(pid); else proofs.add(pid);
        saveSet(PROOF_KEY, proofs);
        item.classList.toggle("checked", proofs.has(pid));
        item.querySelector(".box").textContent = proofs.has(pid) ? "✓" : "";
      });
    });

    viewport.querySelector("#complete-btn").addEventListener("click", () => {
      if (done.has(l.id)) done.delete(l.id); else done.add(l.id);
      saveSet(DONE_KEY, done);
      render();
    });
  }

  function renderSprint(sprintId) {
    const s = SPRINTS.find(x => x.id === sprintId);
    if (!s) return renderHome();
    const idx = SPRINTS.indexOf(s);
    const nextS = SPRINTS[idx + 1];
    const shipId = s.id + ":shipped";
    const isShipped = sprintChecks.has(shipId);
    const prereqLinks = (s.prereqs || []).map(pid => {
      const m = MODULES.find(mm => mm.id === pid);
      return m ? `<a href="#/mod/${m.id}">${m.code}</a>` : "";
    }).filter(Boolean).join(" · ");

    function chk(cid, txt) {
      const on = sprintChecks.has(cid);
      return `<div class="proof-item ${on ? "checked" : ""}" data-sprint-check="${cid}">
        <span class="box">${on ? "✓" : ""}</span><span class="txt">CHECKPOINT: ${txt}</span></div>`;
    }

    viewport.innerHTML = `
      <div class="crumb"><a href="#/">HOME</a> / ${s.code}</div>
      <div class="sprint-shell">
        <div class="lesson-head fade-in">
          <div class="kicker">${s.code} · SHIPPING SPRINT${s.mock ? `<span class="mock-badge">MOCK DATA — NO CREDENTIALS NEEDED</span>` : ""}</div>
          <h1>${s.title}</h1>
          <p class="dim" style="margin-top:10px">${s.ships}</p>
          <div class="sprint-meta">
            <span class="sm-item">⏱ ${s.timeTotal}</span>
            <span class="sm-item ${isShipped ? "shipped" : ""}">${isShipped ? "◉ SHIPPED" : "○ NOT SHIPPED"}</span>
            ${prereqLinks ? `<span class="sm-item">PREREQS: ${prereqLinks}</span>` : ""}
          </div>
        </div>
        <div class="lesson-body">
          <div class="phase-label brief fade-in">◈ TARGET — what you'll ship</div>
          <div class="fade-in">
            <p><strong>Why it's useful:</strong> ${s.why}</p>
            <div class="callout intel"><span class="co-label">FINAL DEMONSTRATION</span>${s.demo}</div>
          </div>

          <div class="phase-label brief">⏱ TIME BUDGET — ${s.timeTotal} TOTAL</div>
          <table class="tbl">
            <tr><th>Clock</th><th>Phase</th><th>What happens</th></tr>
            ${s.time.map(t => `<tr><td>${t[0]}</td><td>${t[1]}</td><td>${t[2]}</td></tr>`).join("")}
          </table>

          <div class="phase-label brief">◈ MINIMUM USABLE VERSION</div>
          <div class="muv-grid">
            <div class="muv-col must"><h5>MUST — the sprint</h5><ul>${s.muv.must.map(x => `<li>${x}</li>`).join("")}</ul></div>
            <div class="muv-col nice"><h5>NICE — if time remains</h5><ul>${s.muv.nice.map(x => `<li>${x}</li>`).join("")}</ul></div>
            <div class="muv-col hardening"><h5>HARDENING — not today</h5><ul>${s.muv.hardening.map(x => `<li>${x}</li>`).join("")}</ul></div>
            <div class="muv-col later"><h5>LATER — extensions</h5><ul>${s.muv.later.map(x => `<li>${x}</li>`).join("")}</ul></div>
          </div>
          <div class="callout danger"><span class="co-label">SCOPE LAW</span>
          Build MUST to green tests before touching anything in NICE. "While I'm at it" is how 3-hour ships become 3-week stalls.</div>

          <div class="phase-label brief">◈ ARCHITECTURE — smallest that works</div>
          <div>${s.arch}</div>

          <div class="phase-label build">▸ SETUP — starter assets</div>
          <div class="mission-card"><h4>Get to a running skeleton fast</h4>${s.starter}</div>

          <div class="phase-label build">▸ BUILD — milestones</div>
          ${s.milestones.map((ms, i) => `
            <div class="milestone">
              <div class="ms-head"><span class="ms-num">MS-${i + 1}</span><h4>${ms.name}</h4></div>
              ${ms.html}
              ${chk(s.id + ":" + i, ms.check)}
            </div>`).join("")}

          <div class="phase-label proof">✓ TEST IT — reality is the judge</div>
          <div>${s.tests}</div>

          <div class="phase-label build">▸ SHIP IT</div>
          <div>${s.ship}</div>
          <div class="ship-bar">
            <span class="cb-text">${isShipped ? "Shipped. It exists, it works, someone can use it." : "All checkpoints green and the result is live/runnable? Log the ship."}</span>
            <button class="btn-shipped ${isShipped ? "is-done" : ""}" id="ship-btn">${isShipped ? "◉ SHIPPED — UNDO" : "▲ MARK AS SHIPPED"}</button>
          </div>

          <div class="phase-label resources">⌕ UNDERSTAND WHAT YOU BUILT</div>
          <div>${s.understand}</div>
          <h3>Improve it (after it ships)</h3>
          <ul>${s.improve.map(x => `<li>${x}</li>`).join("")}</ul>
          <div class="pattern-line"><b>PATTERN BANKED:</b> ${s.pattern}</div>

          <div class="lesson-nav">
            <a class="btn btn-ghost" href="#/">◀ HOME</a>
            ${nextS ? `<a class="btn btn-primary" href="#/sprint/${nextS.id}">NEXT SPRINT: ${nextS.code} ▶</a>` : `<a class="btn btn-primary" href="#/lab/pipeline">TO THE PIPELINE ▶</a>`}
          </div>
        </div>
      </div>`;

    viewport.querySelectorAll("[data-sprint-check]").forEach(item => {
      item.addEventListener("click", () => {
        const cid = item.dataset.sprintCheck;
        if (sprintChecks.has(cid)) sprintChecks.delete(cid); else sprintChecks.add(cid);
        saveSet(SPRINT_KEY, sprintChecks);
        item.classList.toggle("checked", sprintChecks.has(cid));
        item.querySelector(".box").textContent = sprintChecks.has(cid) ? "✓" : "";
      });
    });
    viewport.querySelector("#ship-btn").addEventListener("click", () => {
      if (sprintChecks.has(shipId)) sprintChecks.delete(shipId); else sprintChecks.add(shipId);
      saveSet(SPRINT_KEY, sprintChecks);
      render();
    });
  }

  function renderLab(labId) {
    const lab = LABS.find(x => x.id === labId);
    if (!lab || !LabRenderers[labId]) return renderHome();
    viewport.innerHTML = `<div class="crumb"><a href="#/">HOME</a> / ${lab.code}</div><div class="lab-shell fade-in" id="lab-root"></div>`;
    LabRenderers[labId](document.getElementById("lab-root"));
  }

  /* ---------- widgets ---------- */
  function enhanceCodeBlocks() {
    viewport.querySelectorAll(".code-wrap").forEach(wrap => {
      const title = wrap.querySelector(".code-title");
      if (!title || title.querySelector(".copy-btn")) return;
      const btn = document.createElement("button");
      btn.className = "copy-btn"; btn.textContent = "COPY";
      btn.addEventListener("click", () => {
        const pre = wrap.querySelector("pre");
        navigator.clipboard.writeText(pre.textContent).then(() => {
          btn.textContent = "COPIED ✓"; btn.classList.add("copied");
          setTimeout(() => { btn.textContent = "COPY"; btn.classList.remove("copied"); }, 1600);
        });
      });
      title.appendChild(btn);
    });
  }

  /* clock */
  function tickClock() {
    const d = new Date();
    document.getElementById("clock").textContent =
      String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }
  setInterval(tickClock, 10000); tickClock();

  /* reset */
  document.getElementById("reset-progress").addEventListener("click", () => {
    if (!confirm("Reset ALL progress, proofs, timer, and pipeline?")) return;
    ["am_done_v1", "am_proof_v1", "am_timer_v1", "am_pipeline_v1", "am_sprint_v1"].forEach(k => localStorage.removeItem(k));
    done = loadSet(DONE_KEY); proofs = loadSet(PROOF_KEY); sprintChecks = loadSet(SPRINT_KEY);
    location.hash = "#/"; render();
  });

  /* mobile rail toggle */
  document.getElementById("rail-toggle").addEventListener("click", () => {
    document.getElementById("rail").classList.toggle("open");
  });

  window.addEventListener("hashchange", render);
  render();
})();
