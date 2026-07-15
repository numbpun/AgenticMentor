/* ============================================================
   AGENTIC MENTOR — app core: router, nav, progress, widgets
   Phase 2: canonical stage path (STAGES), #/sprints, #/resources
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

  /* ---------- canonical order (from STAGES, never array order) ---------- */
  const REGISTRY = (typeof RESOURCES !== "undefined") ? RESOURCES : [];
  const stages = (typeof STAGES !== "undefined") ? STAGES : [];
  const stageOfMod = {}, stageOfSprint = {};
  const ORDERED_MODULES = [], ORDERED_SPRINTS = [];
  stages.forEach(st => {
    st.modules.forEach(id => {
      const m = MODULES.find(x => x.id === id);
      if (m) { ORDERED_MODULES.push(m); stageOfMod[id] = st; }
    });
    st.sprints.forEach(id => {
      const s = SPRINTS.find(x => x.id === id);
      if (s) { ORDERED_SPRINTS.push(s); stageOfSprint[id] = st; }
    });
  });
  /* safety net: anything not placed in STAGES still renders at the end */
  MODULES.forEach(m => { if (!stageOfMod[m.id]) ORDERED_MODULES.push(m); });
  SPRINTS.forEach(s => { if (!stageOfSprint[s.id]) ORDERED_SPRINTS.push(s); });

  /* ---------- golden path + verification (Phase 3: D21/D22/D23) ---------- */
  const GOLDEN = (typeof GOLDEN_PATH !== "undefined")
    ? GOLDEN_PATH.filter(id => SPRINTS.some(s => s.id === id)) : [];
  const CERT_NAME_KEY = "am_cert_name_v1";
  function goldenStep(id) { return GOLDEN.indexOf(id) + 1; } /* 0 = not on the path */
  function sprintVerified(s) { return sprintChecks.has(s.id + ":verified"); }
  function goldenShipped() { return GOLDEN.filter(id => sprintChecks.has(id + ":shipped")).length; }
  function goldenVerified() { return GOLDEN.filter(id => sprintChecks.has(id + ":verified")).length; }

  const allLessons = ORDERED_MODULES.flatMap(m => m.lessons.map(l => ({ mod: m, lesson: l })));
  const totalLessons = allLessons.length;
  function sprintShipped(s) { return sprintChecks.has(s.id + ":shipped"); }
  function shippedCount() { return SPRINTS.filter(sprintShipped).length; }

  function modProgress(m) {
    const d = m.lessons.filter(l => done.has(l.id)).length;
    return { d, t: m.lessons.length };
  }
  function stageProgress(st) {
    let d = 0, t = 0;
    st.modules.forEach(id => { const m = MODULES.find(x => x.id === id); if (m) { const p = modProgress(m); d += p.d; t += p.t; } });
    return { d, t };
  }
  function nextLesson() { return allLessons.find(x => !done.has(x.lesson.id)); }

  /* ---------- rail ---------- */
  /* Which stage group the current route lives in (for default-open nav state) */
  function currentStageGroup() {
    const r = route();
    if (r.page === "sprint" && stageOfSprint[r.sprintId]) return stageOfSprint[r.sprintId].id;
    let modId = (r.page === "mod" || r.page === "lesson") ? r.modId : null;
    if (!modId) {
      const nx = nextLesson();
      modId = nx ? nx.mod.id : (ORDERED_MODULES[0] && ORDERED_MODULES[0].id);
    }
    const st = stageOfMod[modId];
    return st ? st.id : null;
  }
  const openGroups = new Set([currentStageGroup()].filter(Boolean));

  function renderNav() {
    const r = route();
    let html = `<a href="#/" class="nav-mod ${r.page === "home" ? "active" : ""}"><span class="mod-code">HOME</span><span>Mission Briefing</span></a>`;
    html += `<div class="nav-section-label">LEARNING PATH</div>`;
    stages.forEach(st => {
      const mods = st.modules.map(id => MODULES.find(x => x.id === id)).filter(Boolean);
      if (!mods.length) return;
      const doneMods = mods.filter(m => { const p = modProgress(m); return p.d === p.t; }).length;
      const open = openGroups.has(st.id);
      html += `<button class="nav-group ${open ? "open" : ""}" data-group="${st.id}" aria-expanded="${open}">
        <span class="ng-arrow">${open ? "▾" : "▸"}</span><span class="ng-label">STAGE ${st.num} · ${st.name}</span><span class="ng-count">${doneMods}/${mods.length}</span>
      </button>`;
      if (open) html += mods.map(m => {
        const p = modProgress(m);
        const active = (r.page === "mod" && r.modId === m.id) || (r.page === "lesson" && r.modId === m.id);
        return `<a href="#/mod/${m.id}" class="nav-mod ${active ? "active" : ""}">
          <span class="mod-code">${m.code}</span>
          <span>${m.title}${m.optional ? ` <span class="opt-flag">OPT</span>` : ""}</span>
          <span class="mod-check ${p.d === p.t ? "" : "empty"}">${p.d === p.t ? "◉ DONE" : p.d + "/" + p.t}</span>
        </a>`;
      }).join("");
    });
    html += `<div class="nav-section-label">BUILD & BROWSE</div>`;
    html += `<a href="#/sprints" class="nav-mod ${r.page === "sprints" || r.page === "sprint" ? "active" : ""}">
      <span class="mod-code">SPRINTS</span><span>All Shipping Sprints</span>
      <span class="mod-check ${shippedCount() === SPRINTS.length ? "" : "empty"}">${shippedCount()}/${SPRINTS.length}</span></a>`;
    html += `<a href="#/resources" class="nav-mod ${r.page === "resources" ? "active" : ""}">
      <span class="mod-code">INTEL</span><span>Resource Registry</span></a>`;
    html += `<a href="#/portfolio" class="nav-mod ${r.page === "portfolio" ? "active" : ""}">
      <span class="mod-code">PORT</span><span>Shipped Portfolio</span></a>`;
    html += `<a href="#/certificate" class="nav-mod ${r.page === "certificate" ? "active" : ""}">
      <span class="mod-code">CERT</span><span>Certificates</span></a>`;
    html += `<div class="nav-section-label">OPS TOOLS</div>`;
    html += LABS.filter(l => !l.retired).map(l => {
      const active = r.page === "lab" && r.labId === l.id;
      return `<a href="#/lab/${l.id}" class="nav-mod ${active ? "active" : ""}">
        <span class="mod-code">${l.code}</span><span>${l.title}</span>
      </a>`;
    }).join("");
    nav.innerHTML = html;
    nav.querySelectorAll(".nav-group").forEach(btn => {
      btn.addEventListener("click", () => {
        const g = btn.dataset.group;
        if (openGroups.has(g)) openGroups.delete(g); else openGroups.add(g);
        renderNav();
      });
    });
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
    if (parts[0] === "sprints") return { page: "sprints" };
    if (parts[0] === "resources") return { page: "resources" };
    if (parts[0] === "portfolio") return { page: "portfolio" };
    if (parts[0] === "certificate") return { page: "certificate" };
    return { page: "home" };
  }

  function render() {
    const r = route();
    const g = currentStageGroup();
    if (g) openGroups.add(g);
    viewport.scrollTop = 0; window.scrollTo(0, 0);
    if (r.page === "home") renderHome();
    else if (r.page === "mod") renderModule(r.modId);
    else if (r.page === "lesson") renderLesson(r.modId, r.lessonId);
    else if (r.page === "lab") renderLab(r.labId);
    else if (r.page === "sprint") renderSprint(r.sprintId);
    else if (r.page === "sprints") renderSprintsIndex();
    else if (r.page === "resources") renderResources();
    else if (r.page === "portfolio") renderPortfolio();
    else if (r.page === "certificate") renderCertificate();
    renderNav(); renderProgress();
    document.getElementById("rail").classList.remove("open");
    enhanceCodeBlocks();
  }

  /* ---------- shared bits ---------- */
  function sprintChip(s) {
    return `<a class="lab-chip" href="#/sprint/${s.id}">
      <div class="lab-code">${s.code} · ${sprintShipped(s) ? "◉ SHIPPED" : "⏱ " + s.timeTotal}</div>
      <h4>${s.title}</h4><p style="font-size:11px;margin-top:4px">${s.desc}</p></a>`;
  }
  function modCard(m) {
    const p = modProgress(m);
    return `<a class="mod-card ${m.priority ? "priority" : ""}" href="#/mod/${m.id}">
      <div class="code"><span>${m.code}${m.optional ? ` <span class="opt-flag">OPTIONAL</span>` : ""}</span><span class="${p.d === p.t ? "done" : ""}">${p.d === p.t ? "◉ COMPLETE" : p.d + " / " + p.t}</span></div>
      <h3>${m.title}</h3><p>${m.blurb}</p>
      <div class="mini-meter"><div style="width:${p.t ? 100 * p.d / p.t : 0}%"></div></div>
    </a>`;
  }
  function metaChips(s) {
    if (!s.meta) return "";
    const m = s.meta;
    return [m.difficulty, m.cost, m.stack, m.os, m.hw]
      .filter(Boolean).map(x => `<span class="sm-item meta-chip">${x}</span>`).join("");
  }

  /* ---------- pages ---------- */
  function renderHome() {
    const doneCount = [...done].filter(id => allLessons.some(x => x.lesson.id === id)).length;
    const next = nextLesson();
    const nextStage = next ? stageOfMod[next.mod.id] : null;
    viewport.innerHTML = `
      <div class="hero fade-in">
        <div class="hero-eyebrow">OPERATOR TRAINING PROGRAM // ${stages.length} STAGES · ${MODULES.length} MISSIONS · ${SPRINTS.length} SPRINTS</div>
        <h1>COMMAND<br><span class="accent">AGENTS.</span><br><span class="outline">SHIP. EARN.</span></h1>
        <p class="hero-sub">You're not learning to "use AI." You're training to <b>run a crew of tireless specialist agents</b> — create them, run them locally, keep them honest, keep them cheap, keep them running while you sleep — and convert that into shipped products and <b>real revenue</b>. One path, ten stages, every stop ends with something you build and keep.</p>
        <div class="hero-cta-row">
          ${next
            ? `<a class="btn btn-primary" href="#/lesson/${next.mod.id}/${next.lesson.id}">▶ ${doneCount === 0 ? "BEGIN TRAINING" : "CONTINUE"} — ${next.mod.code}</a>`
            : `<a class="btn btn-primary" href="#/lab/pipeline">◉ ALL MISSIONS COMPLETE — RUN THE PIPELINE</a>`}
          <a class="btn btn-ghost" href="#/sprints">⏱ BROWSE SPRINTS</a>
          <a class="btn btn-ghost" href="#/mod/m8">★ MONETIZATION</a>
        </div>
        <div class="hero-stats">
          <div class="hero-stat"><div class="num">${doneCount}/${totalLessons}</div><div class="lbl">LESSONS CLEARED</div></div>
          <div class="hero-stat"><div class="num">${shippedCount()}/${SPRINTS.length}</div><div class="lbl">SPRINTS SHIPPED</div></div>
          <div class="hero-stat"><div class="num">3h</div><div class="lbl">IDEA → SHIPPED</div></div>
          <div class="hero-stat"><div class="num">$0→$1</div><div class="lbl">THE ONLY KPI</div></div>
        </div>
      </div>
      ${GOLDEN.length ? (() => {
        const gShipped = goldenShipped();
        const firstOpen = GOLDEN.findIndex(id => !sprintChecks.has(id + ":shipped"));
        return `
      <div class="section-head fade-in"><h2>The Golden Path</h2><div class="rule"></div><span class="tag">START HERE · ${GOLDEN.length} SPRINTS</span></div>
      <div class="golden-strip fade-in">
        ${GOLDEN.map((id, i) => {
          const s = SPRINTS.find(x => x.id === id);
          const shipped = sprintChecks.has(id + ":shipped");
          const isNext = i === firstOpen;
          return `<a class="gp-step ${shipped ? "done" : ""} ${isNext ? "next" : ""}" href="#/sprint/${s.id}">
            <span class="gp-num">${i + 1}</span>
            <span class="gp-code">${s.code}${sprintVerified(s) ? " ✔" : ""}</span>
            <h4>${s.title}</h4>
            <span class="gp-state">${shipped ? "◉ SHIPPED" : (isNext ? "▶ NEXT UP" : "○ AHEAD")}</span>
          </a>`;
        }).join("")}
      </div>
      <p class="gp-line fade-in"><b>${gShipped} of ${GOLDEN.length} shipped.</b> The spine of the program: six sprints, in order, from first ship to a persistent agent. Each one builds on the last (look for BUILD ON YOUR LAST ARTIFACT). Everything else on the map extends from here — <a href="#/certificate">finish all six for the FUNDAMENTALS certificate</a>.</p>`;
      })() : ""}
      <div class="section-head fade-in"><h2>The Learning Path</h2><div class="rule"></div><span class="tag">ONE ROUTE · OPTIONAL BRANCHES</span></div>
      ${stages.map(st => {
        const mods = st.modules.map(id => MODULES.find(x => x.id === id)).filter(Boolean);
        if (!mods.length) return "";
        const sp = st.sprints.map(id => SPRINTS.find(x => x.id === id)).filter(Boolean);
        const p = stageProgress(st);
        const here = nextStage && nextStage.id === st.id;
        return `<div class="stage-block fade-in ${here ? "here" : ""}">
          <div class="stage-head">
            <span class="stage-num">STAGE ${st.num}</span>
            <h3>${st.name}</h3>
            ${here ? `<span class="stage-here">▶ YOU ARE HERE</span>` : `<span class="stage-prog ${p.t && p.d === p.t ? "done" : ""}">${p.t && p.d === p.t ? "◉ COMPLETE" : p.d + " / " + p.t}</span>`}
          </div>
          <p class="stage-tagline">${st.tagline}</p>
          <div class="mod-grid">${mods.map(modCard).join("")}</div>
          ${sp.length ? `<div class="lab-strip stage-sprints">${sp.map(sprintChip).join("")}</div>` : ""}
        </div>`;
      }).join("")}
      <div class="section-head fade-in"><h2>Ops Tools</h2><div class="rule"></div><span class="tag">HANDS ON</span></div>
      <div class="lab-strip fade-in">
        ${LABS.filter(l => !l.retired).map(l => `<a class="lab-chip" href="#/lab/${l.id}"><div class="lab-code">${l.code}</div><h4>${l.title}</h4><p style="font-size:11px;margin-top:4px">${l.desc}</p></a>`).join("")}
      </div>`;
  }

  function renderSprintsIndex() {
    viewport.innerHTML = `
      <div class="crumb"><a href="#/">HOME</a> / SPRINTS</div>
      <div class="mod-head fade-in">
        <h1>Shipping Sprints</h1>
        <p class="mod-obj"><b>THE DEAL:</b> every sprint is a guided 2–3 hour build — milestones, tests, troubleshooting, ship step — ending in a working artifact you keep. MOCK-badged sprints need zero credentials.</p>
      </div>
      ${stages.map(st => {
        const sp = st.sprints.map(id => SPRINTS.find(x => x.id === id)).filter(Boolean);
        if (!sp.length) return "";
        return `<div class="section-head fade-in"><h2>Stage ${st.num} — ${st.name}</h2><div class="rule"></div></div>
        <div class="mod-grid fade-in">
          ${sp.map(s => `<a class="mod-card sprint ${goldenStep(s.id) ? "golden" : ""}" href="#/sprint/${s.id}">
            <div class="code"><span>${s.code}${s.mock ? ` <span class="opt-flag">MOCK</span>` : ""}${goldenStep(s.id) ? ` <span class="opt-flag gold">⭑ PATH ${goldenStep(s.id)}/${GOLDEN.length}</span>` : ""}</span><span class="${sprintShipped(s) ? "spr-shipped" : ""}">${sprintShipped(s) ? (sprintVerified(s) ? "◉ SHIPPED ✔" : "◉ SHIPPED") : "⏱ " + s.timeTotal}</span></div>
            <h3>${s.title}</h3><p>${s.desc}</p>
            ${s.meta ? `<p class="card-meta">${[s.meta.difficulty, s.meta.stack, s.meta.cost].filter(Boolean).join(" · ")}</p>` : ""}
          </a>`).join("")}
        </div>`;
      }).join("")}`;
  }

  function renderResources() {
    const officialCount = REGISTRY.filter(r => r.official).length;
    viewport.innerHTML = `
      <div class="crumb"><a href="#/">HOME</a> / INTEL</div>
      <div class="mod-head fade-in">
        <h1>Resource Registry</h1>
        <p class="mod-obj"><b>EVERY LINK CHECKED:</b> ${REGISTRY.length} resources (${officialCount} official, ${REGISTRY.length - officialCount} community), each verified on its dateChecked. Community projects are labeled — review code and permissions before you run them.</p>
      </div>
      <div class="res-filters fade-in">
        <select id="rf-stage"><option value="">ALL STAGES</option>
          ${stages.map(st => `<option value="${st.id}">STAGE ${st.num} — ${st.name}</option>`).join("")}</select>
        <select id="rf-level"><option value="">ALL LEVELS</option>
          <option value="beginner">BEGINNER</option><option value="intermediate">INTERMEDIATE</option><option value="advanced">ADVANCED</option></select>
        <select id="rf-official"><option value="">OFFICIAL + COMMUNITY</option>
          <option value="official">OFFICIAL ONLY</option><option value="community">COMMUNITY ONLY</option></select>
        <input id="rf-q" type="text" placeholder="search…">
      </div>
      <div class="res-grid fade-in" id="rf-out"></div>`;

    const out = document.getElementById("rf-out");
    function stageIdsOf(r) {
      const ids = new Set();
      (r.relatedModules || []).forEach(mid => { if (stageOfMod[mid]) ids.add(stageOfMod[mid].id); });
      (r.relatedSprints || []).forEach(sid => { if (stageOfSprint[sid]) ids.add(stageOfSprint[sid].id); });
      return ids;
    }
    function draw() {
      const stv = document.getElementById("rf-stage").value;
      const lv = document.getElementById("rf-level").value;
      const of = document.getElementById("rf-official").value;
      const q = document.getElementById("rf-q").value.trim().toLowerCase();
      const rows = REGISTRY.filter(r =>
        (!stv || stageIdsOf(r).has(stv)) &&
        (!lv || r.level === lv) &&
        (!of || (of === "official") === !!r.official) &&
        (!q || (r.title + " " + (r.whyUseful || "") + " " + (r.topics || []).join(" ") + " " + r.publisher).toLowerCase().includes(q))
      );
      out.innerHTML = rows.length ? rows.map(r => `
        <a class="res-card" href="${r.url}" target="_blank" rel="noopener">
          <span class="res-type ${r.official ? "" : "video"}">${r.official ? "OFFICIAL" : "COMMUNITY"}</span>
          <h5>${r.title}</h5><p>${r.whyUseful || ""}</p>
          ${(r.warnings && r.warnings.length) ? `<p class="res-warn">⚠ ${r.warnings[0]}</p>` : ""}
          <div class="res-src">→ ${r.publisher} · ${r.category} · checked ${r.dateChecked}${r.license ? " · " + r.license : ""}</div>
        </a>`).join("") : `<p class="dim">No resources match. Loosen a filter.</p>`;
    }
    ["rf-stage", "rf-level", "rf-official"].forEach(id => document.getElementById(id).addEventListener("change", draw));
    document.getElementById("rf-q").addEventListener("input", draw);
    draw();
  }

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  /* ---------- portfolio (Phase 3, spec E) ---------- */
  function renderPortfolio() {
    const shipped = ORDERED_SPRINTS.filter(sprintShipped);
    const verified = shipped.filter(sprintVerified);
    viewport.innerHTML = `
      <div class="crumb"><a href="#/">HOME</a> / PORTFOLIO</div>
      <div class="mod-head fade-in">
        <h1>Shipped Portfolio</h1>
        <p class="mod-obj"><b>THE RECEIPTS:</b> everything you've shipped through this program, assembled from your own completion log. ${shipped.length} shipped · ${verified.length} spec-verified. SHIPPED is your word; ✔ VERIFIED means the spec checks ran green.</p>
      </div>
      ${shipped.length ? `
      <div class="mod-grid fade-in">
        ${shipped.map(s => {
          const gsn = goldenStep(s.id);
          return `<a class="mod-card sprint ${gsn ? "golden" : ""}" href="#/sprint/${s.id}">
            <div class="code"><span>${s.code}${gsn ? ` <span class="opt-flag gold">⭑ PATH ${gsn}/${GOLDEN.length}</span>` : ""}</span>
              <span class="spr-shipped">${sprintVerified(s) ? "◉ SHIPPED ✔ VERIFIED" : "◉ SHIPPED"}</span></div>
            <h3>${s.title}</h3><p>${s.ships}</p>
            <p class="card-meta">PATTERN BANKED: ${s.pattern}</p>
          </a>`;
        }).join("")}
      </div>
      <p class="gp-line fade-in">Show this page in interviews and pitches the honest way: open the artifacts, not the checkmarks. ${verified.length < shipped.length ? "Sprints without ✔ have unrun spec checks — EVALUATE WHAT YOU SHIPPED is waiting." : "Everything verified. Clean sheet."}</p>` : `
      <div class="fade-in">
        <div class="callout"><span class="co-label">EMPTY HANGAR</span>
        Nothing shipped yet — which is a state that survives exactly one sprint. <a href="#/sprint/${GOLDEN[0] || "ai-tool"}">SPR-01 takes about 2.5 hours</a> and ends with a working tool. Start there; this page fills itself.</div>
      </div>`}`;
  }

  /* ---------- certificate (Phase 3, spec F: two tiers, self-attested) ---------- */
  function certCapstones() { return SPRINTS.filter(s => s.meta && s.meta.difficulty === "ADVANCED"); }
  function certSVG(tier, name, dateStr, verifiedAll) {
    const amber = "#ffb000", bg = "#0a0906", ink = "#e8ddc0", dim = "#9a8e6a", line = "#4a3f1e", green = "#4ade80";
    const tierLabel = tier === "full" ? "FULL BUILDER" : "FUNDAMENTALS";
    const scope = tier === "full" ? "GOLDEN PATH (6 SPRINTS) + ADVANCED CAPSTONE" : "THE GOLDEN PATH — 6 SHIPPED SPRINTS";
    return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="480" viewBox="0 0 760 480">
      <rect width="760" height="480" fill="${bg}"/>
      <rect x="14" y="14" width="732" height="452" fill="none" stroke="${line}" stroke-width="2"/>
      <rect x="22" y="22" width="716" height="436" fill="none" stroke="${amber}" stroke-width="1" opacity="0.55"/>
      <text x="380" y="72" text-anchor="middle" fill="${dim}" font-family="IBM Plex Mono, monospace" font-size="13" letter-spacing="4">AGENTIC MENTOR // OPERATOR TRAINING PROGRAM</text>
      <text x="380" y="150" text-anchor="middle" fill="${amber}" font-family="Chakra Petch, sans-serif" font-size="44" font-weight="700" letter-spacing="6">${tierLabel}</text>
      <text x="380" y="182" text-anchor="middle" fill="${dim}" font-family="IBM Plex Mono, monospace" font-size="12" letter-spacing="2">${scope}</text>
      <text x="380" y="252" text-anchor="middle" fill="${ink}" font-family="Chakra Petch, sans-serif" font-size="30" letter-spacing="2">${esc(name || "UNNAMED OPERATOR")}</text>
      <line x1="200" y1="272" x2="560" y2="272" stroke="${line}" stroke-width="1"/>
      <text x="380" y="304" text-anchor="middle" fill="${dim}" font-family="IBM Plex Mono, monospace" font-size="12">completed the path and marked every sprint shipped · ${esc(dateStr)}</text>
      ${verifiedAll ? `<text x="380" y="330" text-anchor="middle" fill="${green}" font-family="IBM Plex Mono, monospace" font-size="12" letter-spacing="2">✔ ALL SPEC CHECKS MARKED VERIFIED</text>` : ""}
      <text x="380" y="410" text-anchor="middle" fill="${dim}" font-family="IBM Plex Mono, monospace" font-size="11" opacity="0.9">SELF-ATTESTED — based on the learner's own completion marks.</text>
      <text x="380" y="428" text-anchor="middle" fill="${dim}" font-family="IBM Plex Mono, monospace" font-size="11" opacity="0.9">No server, no identity check, no cryptographic proof. The artifacts are the credential.</text>
    </svg>`;
  }
  function renderCertificate() {
    const caps = certCapstones();
    const capsDone = caps.filter(sprintShipped);
    const fund = GOLDEN.length > 0 && goldenShipped() === GOLDEN.length;
    const full = fund && capsDone.length > 0;
    const fundVerified = GOLDEN.length > 0 && goldenVerified() === GOLDEN.length;
    const name = localStorage.getItem(CERT_NAME_KEY) || "";
    const dateStr = new Date().toISOString().slice(0, 10);
    const stepRow = (label, ok, href) => `<div class="proof-item ${ok ? "checked" : ""}" style="cursor:default">
      <span class="box">${ok ? "✓" : ""}</span><span class="txt">${href ? `<a href="${href}">${label}</a>` : label}</span></div>`;
    viewport.innerHTML = `
      <div class="crumb"><a href="#/">HOME</a> / CERTIFICATES</div>
      <div class="mod-head fade-in">
        <h1>Certificates</h1>
        <p class="mod-obj"><b>STRAIGHT TALK:</b> these are self-attested milestone artifacts computed from your own completion marks in this browser. No server, no identity check, no blockchain cosplay. Their value is the work behind them — the portfolio is the proof; this is the flag on the summit.</p>
      </div>
      <div class="section-head fade-in"><h2>Tier 1 — Fundamentals</h2><div class="rule"></div><span class="tag">${fund ? "EARNED" : "IN PROGRESS"}</span></div>
      <div class="fade-in">
        <p>Ship all ${GOLDEN.length} golden-path sprints.</p>
        <ul class="proof-list">${GOLDEN.map(id => { const s = SPRINTS.find(x => x.id === id); return `<li>${stepRow(s.code + " — " + s.title, sprintChecks.has(id + ":shipped"), "#/sprint/" + s.id)}</li>`; }).join("")}</ul>
      </div>
      <div class="section-head fade-in"><h2>Tier 2 — Full Builder</h2><div class="rule"></div><span class="tag">${full ? "EARNED" : "IN PROGRESS"}</span></div>
      <div class="fade-in">
        <p>Fundamentals + ship any one ADVANCED capstone sprint:</p>
        <ul class="proof-list">${caps.map(s => `<li>${stepRow(s.code + " — " + s.title, sprintShipped(s), "#/sprint/" + s.id)}</li>`).join("")}</ul>
      </div>
      ${(fund || full) ? `
      <div class="section-head fade-in"><h2>Your certificate</h2><div class="rule"></div>${fundVerified ? `<span class="tag">✔ SPEC-VERIFIED PATH</span>` : ""}</div>
      <div class="fade-in">
        <div class="res-filters" style="margin-bottom:14px">
          <input id="cert-name" type="text" placeholder="Name on the certificate…" value="${esc(name)}" maxlength="60">
        </div>
        <div id="cert-preview" class="cert-frame"></div>
        <div class="lesson-nav" style="margin-top:16px">
          <button class="btn btn-primary" id="cert-dl">▼ DOWNLOAD ${full ? "FULL BUILDER" : "FUNDAMENTALS"} (SVG)</button>
          ${full ? `<button class="btn btn-ghost" id="cert-dl-fund">▼ ALSO: FUNDAMENTALS</button>` : ""}
        </div>
        <p class="dim" style="font-size:12px;margin-top:10px">The SVG opens in any browser and states its self-attested nature on its face. Pair it with your <a href="#/portfolio">portfolio</a> — the certificate says you finished; the artifacts say what that means.</p>
      </div>` : `
      <div class="callout fade-in"><span class="co-label">HOW TO EARN IT</span>
      Finish the <a href="#/">golden path</a> for FUNDAMENTALS. Add one ADVANCED sprint for FULL BUILDER. The map above shows exactly what's left.</div>`}`;
    if (fund || full) {
      const preview = document.getElementById("cert-preview");
      const nameInput = document.getElementById("cert-name");
      const tier = full ? "full" : "fund";
      const draw = () => { preview.innerHTML = certSVG(tier, nameInput.value.trim(), dateStr, fundVerified); };
      nameInput.addEventListener("input", () => { localStorage.setItem(CERT_NAME_KEY, nameInput.value.trim()); draw(); });
      const download = (t) => {
        const svg = certSVG(t, (localStorage.getItem(CERT_NAME_KEY) || "").trim(), dateStr, fundVerified);
        const blob = new Blob([svg], { type: "image/svg+xml" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "agentic-mentor-" + (t === "full" ? "full-builder" : "fundamentals") + ".svg";
        a.click(); URL.revokeObjectURL(a.href);
      };
      document.getElementById("cert-dl").addEventListener("click", () => download(tier));
      const fb = document.getElementById("cert-dl-fund");
      if (fb) fb.addEventListener("click", () => download("fund"));
      draw();
    }
  }

  function renderNotFound(kind, id) {
    viewport.innerHTML = `
      <div class="lesson-shell fade-in">
        <div class="lesson-head">
          <div class="kicker">404 · SIGNAL LOST</div>
          <h1>NO ${esc(kind).toUpperCase()} MATCHES "${esc(id)}"</h1>
          <p class="dim" style="margin-top:10px">This link points at a ${esc(kind)} id that doesn't exist. If you typed the address, check the spelling. If you clicked a link inside the site, that's a content bug — the id in the link is wrong.</p>
        </div>
        <div class="lesson-nav" style="margin-top:28px">
          <a class="btn btn-primary" href="#/">◀ BACK TO MISSION BRIEFING</a>
        </div>
      </div>`;
  }

  function renderModule(modId) {
    const m = MODULES.find(x => x.id === modId);
    if (!m) return renderNotFound("module", modId);
    const st = stageOfMod[m.id];
    const oi = ORDERED_MODULES.indexOf(m);
    const prevM = ORDERED_MODULES[oi - 1], nextM = ORDERED_MODULES[oi + 1];
    const prereqChips = (m.prereqs || []).map(pid => {
      const pm = MODULES.find(x => x.id === pid);
      return pm ? `<a class="prereq-chip ${modProgress(pm).d === modProgress(pm).t ? "met" : ""}" href="#/mod/${pm.id}">${pm.code}</a>` : "";
    }).filter(Boolean).join("");
    viewport.innerHTML = `
      <div class="crumb"><a href="#/">HOME</a> / ${st ? `STAGE ${st.num}` : ""} / ${m.code}</div>
      <div class="mod-head fade-in">
        <div class="mod-num">${m.num}</div>
        <h1>${m.title}${m.optional ? ` <span class="opt-flag big">OPTIONAL BRANCH</span>` : ""}</h1>
        <p class="mod-obj"><b>MISSION OBJECTIVE:</b> ${m.objective}</p>
        <div class="pos-strip">
          ${st ? `<span class="sm-item">◈ STAGE ${st.num} — ${st.name}</span>` : ""}
          ${m.timeEst ? `<span class="sm-item">⏱ ${m.timeEst}</span>` : ""}
          ${prereqChips ? `<span class="sm-item">ASSUMES: ${prereqChips}</span>` : `<span class="sm-item">ASSUMES: NOTHING — START HERE</span>`}
        </div>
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
          <div class="lab-strip fade-in">${rel.map(sprintChip).join("")}</div>` : "";
      })()}
      <div class="lesson-nav fade-in">
        ${prevM ? `<a class="btn btn-ghost" href="#/mod/${prevM.id}">◀ ${prevM.code}</a>` : `<a class="btn btn-ghost" href="#/">◀ HOME</a>`}
        ${nextM ? `<a class="btn btn-primary" href="#/mod/${nextM.id}">NEXT: ${nextM.code} ▶</a>` : ""}
      </div>`;
  }

  const RES_TYPE_CLASS = { video: "video", course: "course" };
  function renderLesson(modId, lessonId) {
    const m = MODULES.find(x => x.id === modId);
    if (!m) return renderNotFound("module", modId);
    const l = m.lessons.find(x => x.id === lessonId);
    if (!l) return renderNotFound("lesson", lessonId);
    const idx = m.lessons.indexOf(l);
    const prev = m.lessons[idx - 1];
    const next = m.lessons[idx + 1];
    const nextMod = ORDERED_MODULES[ORDERED_MODULES.indexOf(m) + 1];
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
              return `<li><div class="proof-item ${proofs.has(pid) ? "checked" : ""}" data-proof="${pid}" role="checkbox" tabindex="0" aria-checked="${proofs.has(pid)}">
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
      bindCheckbox(item, () => {
        const pid = item.dataset.proof;
        if (proofs.has(pid)) proofs.delete(pid); else proofs.add(pid);
        saveSet(PROOF_KEY, proofs);
        setChecked(item, proofs.has(pid));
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
    if (!s) return renderNotFound("sprint", sprintId);
    const oi = ORDERED_SPRINTS.indexOf(s);
    const nextS = ORDERED_SPRINTS[oi + 1];
    const st = stageOfSprint[s.id];
    const shipId = s.id + ":shipped";
    const isShipped = sprintChecks.has(shipId);
    const verifyId = s.id + ":verified";
    const isVerified = sprintChecks.has(verifyId);
    const gs = goldenStep(s.id);
    const goldenNext = gs && gs < GOLDEN.length ? SPRINTS.find(x => x.id === GOLDEN[gs]) : null;
    const prereqLinks = (s.prereqs || []).map(pid => {
      const m = MODULES.find(mm => mm.id === pid);
      return m ? `<a href="#/mod/${m.id}">${m.code}</a>` : "";
    }).filter(Boolean).join(" · ");

    function chk(cid, txt) {
      const on = sprintChecks.has(cid);
      return `<div class="proof-item ${on ? "checked" : ""}" data-sprint-check="${cid}" role="checkbox" tabindex="0" aria-checked="${on}">
        <span class="box">${on ? "✓" : ""}</span><span class="txt">CHECKPOINT: ${txt}</span></div>`;
    }

    viewport.innerHTML = `
      <div class="crumb"><a href="#/">HOME</a> / <a href="#/sprints">SPRINTS</a> / ${s.code}</div>
      <div class="sprint-shell">
        <div class="lesson-head fade-in">
          <div class="kicker">${s.code} · SHIPPING SPRINT${st ? ` · STAGE ${st.num}` : ""}${s.mock ? `<span class="mock-badge">MOCK DATA — NO CREDENTIALS NEEDED</span>` : ""}</div>
          <h1>${s.title}</h1>
          <p class="dim" style="margin-top:10px">${s.ships}</p>
          <div class="sprint-meta">
            <span class="sm-item">⏱ ${s.timeTotal}</span>
            <span class="sm-item ${isShipped ? "shipped" : ""}">${isShipped ? "◉ SHIPPED" : "○ NOT SHIPPED"}</span>
            ${(s.spec && s.spec.length) ? `<span class="sm-item ${isVerified ? "verified" : ""}">${isVerified ? "✔ SPEC-VERIFIED" : "○ NOT VERIFIED"}</span>` : ""}
            ${gs ? `<span class="sm-item gp-chip">⭑ GOLDEN PATH · STEP ${gs} OF ${GOLDEN.length}</span>` : ""}
            ${metaChips(s)}
            ${prereqLinks ? `<span class="sm-item">PREREQS: ${prereqLinks}</span>` : ""}
          </div>
        </div>
        <div class="lesson-body">
          <div class="phase-label brief fade-in">◈ TARGET — what you'll ship</div>
          <div class="fade-in">
            <p><strong>Why it's useful:</strong> ${s.why}</p>
            <div class="callout intel"><span class="co-label">FINAL DEMONSTRATION</span>${s.demo}</div>
          </div>

          ${s.compound ? `
          <div class="phase-label brief">⬡ BUILD ON YOUR LAST ARTIFACT</div>
          <div>${s.compound}</div>` : ""}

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

          ${(s.spec && s.spec.length) ? `
          <div class="phase-label brief">◈ SPEC — what shipped must do</div>
          <table class="tbl">
            ${s.spec.map((line, i) => `<tr><td class="spec-id">S${i + 1}</td><td>${line}</td></tr>`).join("")}
          </table>
          <p class="dim" style="font-size:12px">Every line is a pass/fail check. You'll run them all in EVALUATE WHAT YOU SHIPPED — that run is what MARK AS VERIFIED attests.</p>` : ""}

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

          ${s.troubleshoot ? `
          <div class="phase-label proof">⚠ TROUBLESHOOT — when it breaks</div>
          <div>${s.troubleshoot}</div>` : ""}

          ${s.evaluate ? `
          <div class="phase-label proof">◎ EVALUATE WHAT YOU SHIPPED — the spec is the judge</div>
          <div>${s.evaluate}</div>` : ""}

          <div class="phase-label build">▸ SHIP IT</div>
          <div>${s.ship}</div>
          <div class="ship-bar">
            <span class="cb-text">${isShipped ? "Shipped. It exists, it works, someone can use it." : "All checkpoints green and the result is live/runnable? Log the ship."}</span>
            <button class="btn-shipped ${isShipped ? "is-done" : ""}" id="ship-btn">${isShipped ? "◉ SHIPPED — UNDO" : "▲ MARK AS SHIPPED"}</button>
          </div>
          ${(s.spec && s.spec.length) ? `
          <div class="ship-bar verify-bar">
            <span class="cb-text">${isVerified ? "Spec-verified: every check above ran green. That's engineering, not vibes." : "SHIPPED is your word. VERIFIED means you ran every EVALUATE check against the spec and they passed."}</span>
            <button class="btn-shipped ${isVerified ? "is-done" : ""}" id="verify-btn">${isVerified ? "✔ VERIFIED — UNDO" : "✔ MARK AS VERIFIED"}</button>
          </div>` : ""}

          <div class="phase-label resources">⌕ UNDERSTAND WHAT YOU BUILT</div>
          <div>${s.understand}</div>
          <h3>Improve it (after it ships)</h3>
          <ul>${s.improve.map(x => `<li>${x}</li>`).join("")}</ul>
          <div class="pattern-line"><b>PATTERN BANKED:</b> ${s.pattern}</div>

          ${(s.resources && s.resources.length) ? `
          <div class="phase-label resources">⌕ RESOURCES — verified for this build</div>
          <div class="res-grid">
            ${s.resources.map(r => `
              <a class="res-card" href="${r.url}" target="_blank" rel="noopener">
                <span class="res-type ${r.official ? "" : "video"}">${r.official ? "OFFICIAL" : "COMMUNITY"}</span>
                <h5>${r.title}</h5><p>${r.desc}</p>
                <div class="res-src">→ ${r.src}${r.checked ? " · checked " + r.checked : ""}</div>
              </a>`).join("")}
          </div>` : ""}

          <div class="lesson-nav">
            <a class="btn btn-ghost" href="#/sprints">◀ ALL SPRINTS</a>
            ${goldenNext ? `<a class="btn btn-primary" href="#/sprint/${goldenNext.id}">⭑ GOLDEN PATH ${gs + 1}/${GOLDEN.length}: ${goldenNext.code} ▶</a>`
              : (gs === GOLDEN.length && gs > 0) ? `<a class="btn btn-primary" href="#/certificate">⭑ PATH COMPLETE — CLAIM THE CERT ▶</a>`
              : nextS ? `<a class="btn btn-primary" href="#/sprint/${nextS.id}">NEXT SPRINT: ${nextS.code} ▶</a>` : `<a class="btn btn-primary" href="#/lab/pipeline">TO THE PIPELINE ▶</a>`}
          </div>
        </div>
      </div>`;

    viewport.querySelectorAll("[data-sprint-check]").forEach(item => {
      bindCheckbox(item, () => {
        const cid = item.dataset.sprintCheck;
        if (sprintChecks.has(cid)) sprintChecks.delete(cid); else sprintChecks.add(cid);
        saveSet(SPRINT_KEY, sprintChecks);
        setChecked(item, sprintChecks.has(cid));
      });
    });
    viewport.querySelector("#ship-btn").addEventListener("click", () => {
      if (sprintChecks.has(shipId)) sprintChecks.delete(shipId); else sprintChecks.add(shipId);
      saveSet(SPRINT_KEY, sprintChecks);
      render();
    });
    const vbtn = viewport.querySelector("#verify-btn");
    if (vbtn) vbtn.addEventListener("click", () => {
      if (sprintChecks.has(verifyId)) sprintChecks.delete(verifyId); else sprintChecks.add(verifyId);
      saveSet(SPRINT_KEY, sprintChecks);
      render();
    });
  }

  function renderLab(labId) {
    const lab = LABS.find(x => x.id === labId);
    if (!lab || !LabRenderers[labId]) return renderNotFound("ops tool", labId);
    viewport.innerHTML = `<div class="crumb"><a href="#/">HOME</a> / ${lab.code}</div>
      ${lab.retired ? `<div class="callout danger fade-in" style="margin-bottom:18px"><span class="co-label">DEPRECATED</span>
      This simulator is retired — it only illustrates what <a href="#/sprint/agent-team">SPR-04 — Agent Project Team</a> has you actually build. It stays reachable for old links.</div>` : ""}
      <div class="lab-shell fade-in" id="lab-root"></div>`;
    LabRenderers[labId](document.getElementById("lab-root"));
  }

  /* ---------- widgets ---------- */
  function setChecked(item, on) {
    item.classList.toggle("checked", on);
    item.setAttribute("aria-checked", on);
    item.querySelector(".box").textContent = on ? "✓" : "";
  }
  function bindCheckbox(item, toggle) {
    item.addEventListener("click", toggle);
    item.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
  }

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
    ["am_done_v1", "am_proof_v1", "am_timer_v1", "am_pipeline_v1", "am_sprint_v1", "am_cert_name_v1"].forEach(k => localStorage.removeItem(k));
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
