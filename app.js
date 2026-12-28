(function () {
  const STORE_KEY = "rvs-trainer-v1";
  const GAUNTLET_MS = 60000;
  const RANKS = [
    { name: "Casual Scroller", xp: 0, icon: "smartphone" },
    { name: "Fact Checker", xp: 300, icon: "check-check" },
    { name: "Forensic Analyst", xp: 900, icon: "microscope" },
    { name: "Lead Investigator", xp: 1800, icon: "award" }
  ];
  const GUIDE = [
    { icon: "badge-check", title: "C2PA Content Credentials", steps: ["Look for a Content Credentials (CR) mark, or upload the original file to a verifier such as contentcredentials.org.", "Check who signed it, which device or tool made it, and what edits are listed.", "Get the original file where possible, since screenshots and many uploads remove the data."], limit: "Credentials describe a file’s history, not whether a caption is true. Their absence does not prove something is fake." },
    { icon: "sun", title: "Lighting and Shadow Physics", steps: ["Find the light source, then check that shadows agree with it across several objects.", "Draw lines from object tips to their shadow tips. Under one sun they should be consistent once perspective is allowed for.", "Look for contact shadows where feet and furniture meet the ground."], limit: "Multiple lamps, sloped ground and wide lenses can produce odd but genuine shadows." },
    { icon: "flip-vertical", title: "Reflections", steps: ["On flat water or mirrors, each feature lines up with its reflection along the direction perpendicular to the surface.", "Count windows, poles and limbs on both sides.", "Check eyeglasses and eyes for reflections that disagree with each other."], limit: "Ripples distort shapes, and a different viewing angle can reveal undersides. Look for missing or extra objects, not wobble." },
    { icon: "type", title: "Text, Hands and Edges", steps: ["Magnify signs, labels and name badges for invented or melting letters.", "Count fingers and check how hands grip objects.", "Inspect hair, glasses and jewellery where they meet the background."], limit: "Current generators often render text and hands well. Passing this check is not proof of authenticity." },
    { icon: "columns-3", title: "Lateral Reading", steps: ["Leave the post. Open new tabs and search for the account or outlet itself.", "See what independent, reputable sources say about the claim.", "Trace quotes and figures back to the transcript, report or full video."], limit: "Many sites repeating one claim may all be copying the same origin. Count independent sources, not copies." },
    { icon: "image", title: "Reverse-Image Verification", steps: ["Run the picture through Google Lens, TinEye or Bing Visual Search.", "Sort for the oldest appearance and compare the original caption.", "Crop to a landmark or sign and search again. Flip mirrored images."], limit: "No match does not mean the image is new or real. Freshly generated images have no history." },
    { icon: "chart-column", title: "Charts and Statistics", steps: ["Check where each axis starts and whether intervals are even.", "Find the cited page and confirm the number.", "Ask for the baseline, the time range and the rate per person."], limit: "A truncated axis can be reasonable for some measures. Judge whether it exaggerates the story told." },
    { icon: "hand", title: "Stop Before You Share", steps: ["Notice anger, fear or urgency. Pause.", "Ask who posted it first and what they gain.", "If you cannot verify it, do not forward it."], limit: "Doubting everything is also a failure. Real events need to be believed once evidence supports them." }
  ];

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const byId = Object.fromEntries(window.CHALLENGES.map((c) => [c.id, c]));
  const icons = () => { if (window.lucide) window.lucide.createIcons(); };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const blank = () => ({
    xp: 0, streak: 0, best: 0, gauntletBest: 0,
    stats: { visual: { n: 0, ok: 0 }, quote: { n: 0, ok: 0 }, framing: { n: 0, ok: 0 } },
    done: {}
  });

  function load() {
    const base = blank();
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY));
      if (!raw || typeof raw !== "object") return base;
      const num = (v) => (Number.isFinite(v) && v >= 0 ? v : 0);
      ["xp", "streak", "best", "gauntletBest"].forEach((k) => (base[k] = num(raw[k])));
      Object.keys(base.stats).forEach((k) => {
        const s = (raw.stats && raw.stats[k]) || {};
        base.stats[k] = { n: num(s.n), ok: Math.min(num(s.ok), num(s.n)) };
      });
      Object.keys(byId).forEach((id) => {
        const v = raw.done && raw.done[id];
        if (v === "solved" || v === "missed") base.done[id] = v;
      });
      return base;
    } catch (e) {
      return base;
    }
  }

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (e) {
      toast("Progress could not be saved in this browser.");
    }
  }

  let state = load();
  let session = null;
  let loupeOn = true;
  let lensPos = null;
  let timerFrame = 0;

  let toastTimer = 0;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }

  function show(view) {
    $$(".view").forEach((v) => (v.hidden = v.id !== `view-${view}`));
    $$(".nav-btn[data-nav]").forEach((b) => {
      if (b.dataset.nav === view) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
    icons();
  }

  function navigate(view) {
    endSession();
    if (view === "dashboard") renderDashboard();
    if (view === "campaign") renderCampaign();
    if (view === "guide") renderGuide($("#guide-search").value);
    show(view);
  }

  function endSession() {
    cancelAnimationFrame(timerFrame);
    if (session) clearTimeout(session.advance);
    session = null;
  }

  const rankIndex = (xp) => RANKS.reduce((acc, r, i) => (xp >= r.xp ? i : acc), 0);

  function renderThreat() {
    const day = Math.floor(Date.now() / 86400000);
    const score = 55 + ((day * 17) % 40);
    const level = score >= 80 ? ["SEVERE", "var(--rose)"] : score >= 65 ? ["HIGH", "var(--amber)"] : ["ELEVATED", "var(--amber)"];
    $("#threat-level").textContent = level[0];
    $(".threat").style.setProperty("--level", level[1]);
    $("#threat-note").textContent = `Index ${score}/100 · a simulated training indicator that changes daily, not live data.`;
    $("#threat-meter").innerHTML = Array.from({ length: 24 }, (_, i) => `<i class="${i < Math.round((score / 100) * 24) ? "on" : ""}" style="animation-delay:${i * 60}ms"></i>`).join("");
  }

  function renderDashboard() {
    renderThreat();
    const i = rankIndex(state.xp);
    const rank = RANKS[i];
    const next = RANKS[i + 1];
    const pct = next ? Math.round(((state.xp - rank.xp) / (next.xp - rank.xp)) * 100) : 100;
    $("#rank-badge").innerHTML = `<i data-lucide="${rank.icon}"></i>`;
    $("#rank-name").textContent = rank.name;
    $("#rank-xp").textContent = `${state.xp} XP`;
    $("#xp-bar span").style.width = `${pct}%`;
    $("#xp-bar").setAttribute("aria-valuenow", pct);
    $("#rank-next").textContent = next ? `${next.xp - state.xp} XP to ${next.name}` : "Top rank reached.";
    $("#ladder").innerHTML = RANKS.map((r, n) => `<li class="${n <= i ? "on" : ""}">${r.name}</li>`).join("");
    $("#stat-streak").textContent = state.streak;
    $("#stat-best").textContent = state.best;
    $("#stat-gauntlet").textContent = state.gauntletBest;
    const tones = { visual: "var(--cyan)", quote: "var(--rose)", framing: "var(--amber)" };
    $("#accuracy-list").innerHTML = Object.entries(window.CATEGORIES).map(([key, label]) => {
      const s = state.stats[key];
      const p = s.n ? Math.round((s.ok / s.n) * 100) : 0;
      return `<div class="acc"><div><span>${label}</span><span class="mono">${s.n ? `${p}% · ${s.ok}/${s.n}` : "No data"}</span></div><div class="bar" style="--tone:${tones[key]}"><span style="width:${p}%"></span></div></div>`;
    }).join("");
    icons();
  }

  const moduleDone = (m) => m.ids.every((id) => state.done[id]);
  const unlocked = (i) => i === 0 || moduleDone(window.MODULES[i - 1]);

  function renderCampaign() {
    $("#module-list").innerHTML = window.MODULES.map((m, i) => {
      const open = unlocked(i);
      const count = m.ids.filter((id) => state.done[id]).length;
      return `<section class="panel module"><div class="module-head"><div><h2>${m.title}</h2><p class="muted small">${m.blurb}</p></div><span class="mono small muted">${open ? `${count}/${m.ids.length} complete` : "Locked"}</span></div><div class="case-grid">${m.ids.map((id, n) => {
        const st = state.done[id];
        const label = st === "solved" ? "Solved" : st === "missed" ? "Missed · retry" : open ? "Open" : "Locked";
        return `<button class="case ${st || ""}" data-case="${id}" ${open ? "" : "disabled"}><span>CASE ${i + 1}.${n + 1}</span><strong>${st ? byId[id].title : `Unsolved file ${n + 1}`}</strong><span>${label}</span></button>`;
      }).join("")}</div></section>`;
    }).join("");
  }

  function nextCampaignId(after) {
    const order = window.MODULES.flatMap((m, i) => (unlocked(i) ? m.ids : []));
    const pending = order.filter((id) => !state.done[id] && id !== after);
    if (pending.length) return pending[0];
    const i = order.indexOf(after);
    return i >= 0 ? order[i + 1] || null : order[0];
  }

  function startCampaign(id) {
    endSession();
    session = { mode: "campaign" };
    openCase(id);
    show("play");
    $("#play-title").focus({ preventScroll: true });
  }

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startGauntlet() {
    endSession();
    session = { mode: "gauntlet", queue: shuffle(Object.keys(byId)), index: 0, remaining: GAUNTLET_MS, deadline: 0, results: [], xp: 0 };
    openCase(session.queue[0]);
    show("play");
    $("#play-title").focus({ preventScroll: true });
    resumeClock();
    toast("Go. 60 seconds. Keys 1–3, then Enter.");
  }

  function resumeClock() {
    if (!session || session.mode !== "gauntlet") return;
    cancelAnimationFrame(timerFrame);
    session.deadline = performance.now() + session.remaining;
    const tick = () => {
      if (!session || !session.deadline) return;
      session.remaining = Math.max(0, session.deadline - performance.now());
      paintClock();
      if (session.remaining <= 0) return finishGauntlet();
      timerFrame = requestAnimationFrame(tick);
    };
    tick();
  }

  function pauseClock() {
    if (!session || !session.deadline) return;
    session.remaining = Math.max(0, session.deadline - performance.now());
    session.deadline = 0;
    cancelAnimationFrame(timerFrame);
  }

  function paintClock() {
    const secs = Math.ceil(session.remaining / 1000);
    $("#timer").textContent = `0:${String(secs).padStart(2, "0")}`.replace("0:60", "1:00");
    $("#timer").classList.toggle("low", secs <= 10);
    $("#time-bar span").style.width = `${(session.remaining / GAUNTLET_MS) * 100}%`;
  }

  function mountCase(c) {
    $("#evidence").innerHTML = c.svg;
    $("#lens-content").innerHTML = c.svg;
    $("#pins").innerHTML = "";
    $("#callout").hidden = true;
    hideLens();
    const stage = $("#stage");
    stage.classList.remove("scanning");
    void stage.offsetWidth;
    stage.classList.add("scanning");
  }

  function openCase(id) {
    const c = byId[id];
    const gauntlet = session.mode === "gauntlet";
    session.id = id;
    session.choice = null;
    session.answered = false;
    clearTimeout(session.advance);
    mountCase(c);
    $("#play-kicker").textContent = gauntlet ? `Gauntlet · case ${session.index + 1} of ${session.queue.length}` : "Campaign";
    $("#play-title").textContent = gauntlet ? "Call it" : `Case file ${id.toUpperCase()}`;
    $("#timer").hidden = !gauntlet;
    $("#time-bar").hidden = !gauntlet;
    $("#verdict-form").hidden = false;
    $("#debrief").hidden = true;
    $("#submit").disabled = true;
    renderVerdicts();
    updateStakes();
    icons();
  }

  function renderVerdicts() {
    $("#verdicts").innerHTML = Object.entries(window.VERDICTS).map(([key, v], i) =>
      `<button type="button" class="verdict tone-${key}" aria-pressed="false" data-verdict="${key}"><i data-lucide="${v.icon}"></i><span><strong>${i + 1}. ${v.label}</strong><small>${v.short}</small></span></button>`
    ).join("");
  }

  function choose(key) {
    if (!session || session.answered) return;
    session.choice = key;
    $$("[data-verdict]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.verdict === key)));
    $("#submit").disabled = false;
  }

  function score(confidence, correct) {
    const p = confidence / 100;
    return correct ? 40 + Math.round(400 * (0.25 - (1 - p) ** 2)) : Math.round(400 * (0.25 - p * p));
  }

  function stakes() {
    const conf = Number($("#confidence").value);
    const replay = session && session.mode === "campaign" && state.done[session.id];
    const scale = replay ? 0.25 : 1;
    return { conf, replay, win: Math.round(score(conf, true) * scale), loss: Math.round(score(conf, false) * scale) };
  }

  function updateStakes() {
    const s = stakes();
    const bonus = session && session.mode === "gauntlet" ? " + gauntlet bonus" : "";
    $("#conf-value").textContent = `${s.conf}%`;
    $("#conf-stakes").innerHTML = `<span style="color:var(--emerald)">Right +${s.win}${bonus}</span> · <span style="color:var(--rose)">Wrong ${s.loss}</span>${s.replay ? " · replay ×0.25" : ""}`;
  }

  function submit() {
    if (!session || !session.choice || session.answered) return;
    const c = byId[session.id];
    const s = stakes();
    const correct = session.choice === c.verdict;
    const gauntlet = session.mode === "gauntlet";
    if (gauntlet) pauseClock();
    session.answered = true;
    state.streak = correct ? state.streak + 1 : 0;
    state.best = Math.max(state.best, state.streak);
    const stat = state.stats[c.category];
    stat.n += 1;
    if (correct) stat.ok += 1;
    const streakBonus = correct ? Math.min(Math.max(state.streak - 1, 0), 5) * 5 : 0;
    const modeBonus = correct && gauntlet ? 25 : 0;
    const delta = (correct ? s.win : s.loss) + streakBonus + modeBonus;
    const before = rankIndex(state.xp);
    const prevXp = state.xp;
    state.xp = Math.max(0, state.xp + delta);
    const applied = state.xp - prevXp;
    if (correct) state.done[c.id] = "solved";
    else if (state.done[c.id] !== "solved") state.done[c.id] = "missed";
    save();
    const after = rankIndex(state.xp);
    if (after !== before) toast(`${after > before ? "Promoted to" : "Rank is now"} ${RANKS[after].name}`);
    if (gauntlet) {
      session.xp += applied;
      session.results.push({ id: c.id, correct, choice: session.choice });
    }
    renderDebrief(c, { correct, choice: session.choice, applied, streakBonus, modeBonus });
  }

  function renderDebrief(c, r) {
    const review = session.mode === "review";
    const truth = window.VERDICTS[c.verdict];
    $("#play-title").textContent = c.title;
    $("#verdict-form").hidden = true;
    renderPins(c);
    let nextLabel = "Next case";
    if (session.mode === "gauntlet" && session.index === session.queue.length - 1) nextLabel = "See results";
    if (review) nextLabel = "Back to results";
    const xpLine = review ? "" : `<p class="xp-pop" style="color:var(--${r.applied >= 0 ? "emerald" : "rose"})">${r.applied >= 0 ? "+" : ""}${r.applied} XP${r.streakBonus ? ` · streak +${r.streakBonus}` : ""}${r.modeBonus ? ` · gauntlet +${r.modeBonus}` : ""}</p>`;
    $("#debrief").innerHTML = `
<div class="result tone-${c.verdict}"><p class="eyebrow">${r.correct ? "Correct call" : "Not quite"}</p><h2>${truth.label}</h2><p class="muted small">You said: ${window.VERDICTS[r.choice].label}</p>${xpLine}</div>
<p class="eyebrow">Forensic breakdown · ${window.CATEGORIES[c.category]}</p>
<ol class="findings">${c.hotspots.map((h, i) => `<li><button type="button" data-pin="${i}"><b>${i + 1}</b><span>${h.title}</span></button></li>`).join("")}</ol>
<p class="lesson">${c.lesson}</p>
<button type="button" class="btn btn-cyan btn-block" data-action="next" id="next-btn">${nextLabel}<i data-lucide="arrow-right"></i></button>`;
    $("#debrief").hidden = false;
    openPin(0);
    icons();
    $("#next-btn").focus({ preventScroll: true });
  }

  function renderPins(c) {
    $("#pins").innerHTML = c.hotspots.map((h, i) =>
      `<button type="button" class="pin tone-${c.verdict}" style="left:${h.x / 8}%;top:${h.y / 6.5}%" data-pin="${i}" aria-expanded="false" aria-label="Finding ${i + 1}: ${h.title}"><span>${i + 1}</span></button>`
    ).join("");
  }

  function openPin(i) {
    if (!session || !session.answered) return;
    const h = byId[session.id].hotspots[i];
    if (!h) return;
    $$(".pin").forEach((p) => p.setAttribute("aria-expanded", String(Number(p.dataset.pin) === i)));
    $("#callout").innerHTML = `<p class="eyebrow">Finding ${i + 1}</p><h3>${h.title}</h3><p>${h.detail}</p>`;
    $("#callout").hidden = false;
  }

  function next() {
    if (!session || !session.answered) return;
    if (session.mode === "review") return renderSummary();
    if (session.mode === "gauntlet") {
      session.index += 1;
      if (session.index >= session.queue.length) return finishGauntlet();
      openCase(session.queue[session.index]);
      window.scrollTo(0, 0);
      resumeClock();
      return;
    }
    const id = nextCampaignId(session.id);
    if (!id) return navigate("campaign");
    openCase(id);
    window.scrollTo(0, 0);
  }

  function finishGauntlet() {
    if (!session || session.mode !== "gauntlet" || session.finished) return;
    pauseClock();
    session.finished = true;
    const right = session.results.filter((r) => r.correct).length;
    const cleared = session.results.length === session.queue.length;
    session.timeBonus = cleared ? Math.round(session.remaining / 1000) * right : 0;
    state.xp += session.timeBonus;
    session.xp += session.timeBonus;
    session.record = right > state.gauntletBest;
    state.gauntletBest = Math.max(state.gauntletBest, right);
    save();
    session.summary = { queue: session.queue, results: session.results, xp: session.xp, timeBonus: session.timeBonus, record: session.record };
    $$("dialog[open]").forEach((d) => d.close());
    renderSummary();
  }

  function renderSummary() {
    const g = session.summary;
    session = { mode: "summary", summary: g };
    const right = g.results.filter((r) => r.correct).length;
    $("#summary").innerHTML = `
<p class="eyebrow">Gauntlet complete</p>
<h1>${right} of ${g.results.length} correct</h1>
<p class="mono muted">${g.xp >= 0 ? "+" : ""}${g.xp} XP${g.timeBonus ? ` · includes time bonus +${g.timeBonus}` : ""}${g.record ? " · new personal best" : ""}</p>
<div class="review">${g.results.length ? g.results.map((r, i) => `<button class="tone-${r.correct ? "authentic" : "synthetic"}" data-review="${i}"><span>${byId[r.id].title}</span><span class="mono small muted">${r.correct ? "Correct" : "Missed"} · review</span></button>`).join("") : '<p class="muted">No verdicts submitted before time ran out.</p>'}</div>
<div class="flex flex-wrap gap-3"><button class="btn btn-rose" data-action="start-gauntlet"><i data-lucide="rotate-ccw"></i>Run it again</button><button class="btn" data-nav="dashboard">Command center</button></div>`;
    show("summary");
  }

  function reviewCase(i) {
    const g = session.summary;
    const r = g.results[i];
    session = { mode: "review", summary: g, id: r.id, choice: r.choice, answered: true };
    const c = byId[r.id];
    mountCase(c);
    $("#play-kicker").textContent = "Gauntlet review";
    $("#timer").hidden = true;
    $("#time-bar").hidden = true;
    show("play");
    renderDebrief(c, r);
  }

  const LENS_FALLBACK = 190;

  function hideLens() {
    lensPos = null;
    $("#lens").hidden = true;
  }

  function moveLens(x, y, lift = 0) {
    if (!loupeOn) return;
    const stage = $("#stage");
    const lens = $("#lens");
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    lensPos = { x: clamp(x, 0, w), y: clamp(y, 0, h) };
    lens.hidden = false;
    const size = lens.offsetWidth || LENS_FALLBACK;
    const inner = size / 2 - lens.clientLeft;
    const zoom = Number($("#zoom").value);
    lens.style.left = `${lensPos.x - size / 2}px`;
    lens.style.top = `${lensPos.y - size / 2 - (lift ? size * 0.65 : 0)}px`;
    const content = $("#lens-content");
    content.style.width = `${w}px`;
    content.style.transform = `translate(${inner - lensPos.x * zoom}px, ${inner - lensPos.y * zoom}px) scale(${zoom})`;
  }

  function setLoupe(on) {
    loupeOn = on;
    $("#tool-loupe").setAttribute("aria-pressed", String(on));
    $("#stage").classList.toggle("loupe-on", on);
    if (!on) hideLens();
  }

  function pointer(e) {
    const box = $("#stage").getBoundingClientRect();
    moveLens(e.clientX - box.left - 1, e.clientY - box.top - 1, e.pointerType === "touch");
  }

  function openModal(id) {
    const d = $(id);
    if (d.open) return;
    hideLens();
    d.showModal();
  }

  function openExif() {
    if (!session || !session.id) return;
    $("#exif-list").innerHTML = byId[session.id].exif.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    openModal("#exif-modal");
  }

  function openWire() {
    if (!session || !session.id) return;
    $("#wire-list").innerHTML = byId[session.id].wire.map(([k, v]) => `<div class="record"><b>${k}</b><p>${v}</p></div>`).join("");
    openModal("#wire-modal");
  }

  function renderGuide(query) {
    const q = String(query || "").trim().toLowerCase();
    const hits = GUIDE.filter((g) => `${g.title} ${g.steps.join(" ")} ${g.limit}`.toLowerCase().includes(q));
    $("#guide-list").innerHTML = hits.length ? hits.map((g) =>
      `<details class="panel guide-card" ${q ? "open" : ""}><summary><i data-lucide="${g.icon}"></i>${g.title}</summary><ol>${g.steps.map((s) => `<li>${s}</li>`).join("")}</ol><p class="limit">${g.limit}</p></details>`
    ).join("") : '<p class="muted">No techniques match that search.</p>';
    icons();
  }

  const actions = {
    "start-gauntlet": startGauntlet,
    "continue-campaign": () => {
      const id = nextCampaignId();
      if (id) startCampaign(id);
      else navigate("campaign");
    },
    "open-help": () => openModal("#help-modal"),
    "open-reset": () => openModal("#reset-modal"),
    "confirm-reset": () => {
      state = blank();
      save();
      $("#reset-modal").close();
      renderDashboard();
      toast("Progress reset.");
    },
    "toggle-loupe": () => setLoupe(!loupeOn),
    "open-exif": openExif,
    "open-wire": openWire,
    next,
    quit: () => navigate(session && session.mode === "campaign" ? "campaign" : "dashboard")
  };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-action],[data-nav],[data-case],[data-verdict],[data-pin],[data-review],[data-close]");
    if (!t) return;
    const d = t.dataset;
    if ("close" in d) return t.closest("dialog").close();
    if (d.action) return actions[d.action]();
    if (d.nav) return navigate(d.nav);
    if (d.case) return startCampaign(d.case);
    if (d.verdict) return choose(d.verdict);
    if (d.pin !== undefined) return openPin(Number(d.pin));
    if (d.review !== undefined) return reviewCase(Number(d.review));
  });

  $("#pins").addEventListener("pointerover", (e) => {
    const p = e.target.closest(".pin");
    if (p && e.pointerType === "mouse") openPin(Number(p.dataset.pin));
  });

  $$("dialog").forEach((d) => {
    d.addEventListener("click", (e) => {
      if (e.target !== d) return;
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
    });
  });

  $("#verdict-form").addEventListener("submit", (e) => {
    e.preventDefault();
    submit();
  });
  $("#confidence").addEventListener("input", updateStakes);
  $("#zoom").addEventListener("input", () => {
    $("#zoom-label").textContent = `${Number($("#zoom").value)}×`;
    if (lensPos) moveLens(lensPos.x, lensPos.y);
  });
  $("#guide-search").addEventListener("input", (e) => renderGuide(e.target.value));

  const stage = $("#stage");
  stage.addEventListener("pointermove", pointer);
  stage.addEventListener("pointerdown", pointer);
  stage.addEventListener("pointerleave", hideLens);
  stage.addEventListener("pointercancel", hideLens);
  stage.addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") hideLens(); });
  stage.addEventListener("blur", hideLens);
  stage.addEventListener("keydown", (e) => {
    const moves = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (e.key === "Escape") return hideLens();
    if (!moves[e.key] || !loupeOn || e.target !== stage) return;
    e.preventDefault();
    const step = e.shiftKey ? 40 : 14;
    const from = lensPos || { x: stage.clientWidth / 2, y: stage.clientHeight / 2 };
    moveLens(from.x + moves[e.key][0] * step, from.y + moves[e.key][1] * step);
  });

  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector("dialog[open]")) return;
    if ($("#view-play").hidden || !session) return;
    if (e.target.matches('input[type="search"]')) return;
    const keys = Object.keys(window.VERDICTS);
    const k = e.key.toLowerCase();
    if (["1", "2", "3"].includes(k)) choose(keys[Number(k) - 1]);
    else if (k === "l") setLoupe(!loupeOn);
    else if (k === "e") openExif();
    else if (k === "w") openWire();
    else if (k === "enter") {
      const control = e.target.closest("button, a, summary");
      if (control && control.getAttribute("aria-pressed") !== "true") return;
      if (control && control.id === "tool-loupe") return;
      e.preventDefault();
      if (session.answered) next();
      else submit();
    }
  });

  window.addEventListener("resize", hideLens);

  $("#rubric").innerHTML = Object.entries(window.VERDICTS).map(([k, v]) => `<div class="tone-${k}"><dt>${v.label}</dt><dd>${v.short}.</dd></div>`).join("");
  if (!window.lucide) document.body.classList.add("no-icons");
  setLoupe(!window.matchMedia("(pointer: coarse)").matches);
  navigate("dashboard");
})();
