const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let state = { nodes: [], xp: 0, best: {} };
try { state = JSON.parse(localStorage.getItem("rvs3")) || state; } catch (e) {}

function save() {
  const rank = state.xp >= 600 ? "Master Detective" : state.xp >= 250 ? "Detective" : "Rookie";
  $("#rank").textContent = `${rank} · ${state.xp} XP`;
  $$(".station").forEach(s => s.classList.toggle("complete", !!state.nodes[s.dataset.node]));
  try { localStorage.setItem("rvs3", JSON.stringify(state)); } catch (e) {}
}
function complete(n) { if (!state.nodes[n]) { state.nodes[n] = true; state.xp += 100; } save(); }

// Views
function show(view) {
  $$(".view").forEach(v => v.hidden = v.id !== "view-" + view);
  $$(".tab[data-view]").forEach(t => t.dataset.view === view ? t.setAttribute("aria-current", "page") : t.removeAttribute("aria-current"));
  history.replaceState(null, "", "#" + view);
  scrollTo({ top: 0, behavior: "instant" });
  resize();
}

// Drawn stand-in when a picture cannot load
function fallback(text) {
  const c = document.createElement("canvas"); c.width = 900; c.height = 600;
  const x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 900, 600);
  g.addColorStop(0, "#0c4a6e"); g.addColorStop(1, "#312e81");
  x.fillStyle = g; x.fillRect(0, 0, 900, 600);
  x.fillStyle = "#F1F5F9"; x.textAlign = "center"; x.font = "32px sans-serif";
  x.fillText("Picture could not load", 450, 280); x.fillText(text, 450, 340);
  return c.toDataURL();
}

function loupe(frame, button) {
  const pic = frame.querySelector("img"), lens = frame.querySelector(".lens");
  let on = false;
  function move(e) {
    if (!on || !pic.naturalWidth) return;
    const r = frame.getBoundingClientRect();
    const scale = Math.min(r.width / pic.naturalWidth, r.height / pic.naturalHeight);
    const w = pic.naturalWidth * scale, h = pic.naturalHeight * scale;
    const px = e.clientX - r.left, py = e.clientY - r.top;
    const ix = px - (r.width - w) / 2, iy = py - (r.height - h) / 2;
    lens.style.left = px - 110 + "px"; lens.style.top = py - 110 + "px";
    lens.style.backgroundImage = `url("${pic.src}")`;
    lens.style.backgroundSize = `${w * 2.5}px ${h * 2.5}px`;
    lens.style.backgroundPosition = `${106 - ix * 2.5}px ${106 - iy * 2.5}px`;
    lens.hidden = false;
  }
  button.onclick = () => {
    on = !on;
    button.setAttribute("aria-pressed", on);
    frame.classList.toggle("zooming", on);
    lens.hidden = true;
    if (on) {
      const r = frame.getBoundingClientRect();
      move({ clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 });
    }
  };
  frame.onpointermove = frame.onpointerdown = move;
}

// Shared by the practice lab and the test
function run(box, items, finish) {
  let i = 0;
  const results = [];
  function round() {
    const it = items[i];
    box.innerHTML = `
      <p><strong>Picture ${i + 1} of ${items.length}</strong> · ${it.category} · <span class="pill">${it.difficulty}</span></p>
      <progress max="${items.length}" value="${i}"></progress>
      <h3>“${it.title}”</h3>
      <div class="frame"><img alt="Picture to judge"><div class="lens" hidden></div></div>
      <div class="source">Source: online image library. The exact link appears after you answer.</div>
      <div class="row"><button class="zoom" aria-pressed="false">2.5x Forensic Magnifier</button>
      <button class="real pick" data-ai="false">Real Photo</button><button class="fake pick" data-ai="true">Synthetic / AI</button></div>
      <div class="out" aria-live="polite"></div>`;
    const q = s => box.querySelector(s), pic = q("img"), picks = [...box.querySelectorAll(".pick")];
    const next = () => {
      const b = document.createElement("button");
      b.className = "btn"; b.textContent = i === items.length - 1 ? "Finish" : "Next picture";
      b.onclick = () => { if (++i < items.length) { round(); box.scrollIntoView(); } else finish(results); };
      q(".out").append(b);
    };
    pic.onerror = () => {
      pic.onerror = null; pic.src = fallback(it.fallbackPrompt);
      picks.forEach(p => p.disabled = true);
      next();
    };
    pic.src = it.imageUrl;
    loupe(q(".frame"), q(".zoom"));
    picks.forEach(p => p.onclick = () => {
      const ok = (p.dataset.ai === "true") === it.isAI;
      results.push({ it, ok });
      if (ok) state.xp += 10;
      save();
      picks.forEach(x => x.disabled = true);
      const file = it.page || "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(it.file.replaceAll(" ", "_"));
      q(".source").innerHTML = `Source: <a href="${file}" target="_blank" rel="noopener">${it.sourceText}</a>`;
      q(".out").innerHTML = `<div class="glass accent reveal"><h3>${ok ? "Correct!" : "Tricky one!"} This is ${it.isAI ? "AI-made" : "a real photo"}.</h3><ul>${it.clues.map(c => `<li>${c}</li>`).join("")}</ul></div>`;
      next();
    });
  }
  round();
}

function startTest(category) {
  $$("#filters button").forEach(b => b.setAttribute("aria-pressed", b.textContent === category));
  const items = GAME_ITEMS.filter(x => category === "All" || x.category === category).sort(() => Math.random() - .5);
  run($("#test"), items, results => {
    const score = results.filter(r => r.ok).length, pct = score / results.length;
    state.best[category] = Math.max(state.best[category] || 0, score);
    if (category === "All") complete(4); else save();
    const missed = results.filter(r => !r.ok).map(r => `<li>${r.it.title}: ${r.it.clues[1]}</li>`).join("");
    $("#test").innerHTML = `<div class="certificate"><h2>Digital Detective Certificate</h2>
      <p>${pct >= .8 ? "Master Detective" : pct >= .6 ? "Sharp-Eyed Detective" : "Detective in Training"}</p>
      <h3>${score} of ${results.length} correct in ${category}</h3><p>Best: ${state.best[category]}</p></div>
      ${missed ? `<h3>Worth another look</h3><ul>${missed}</ul>` : ""}<button class="btn" id="again">Play again</button>`;
    $("#again").onclick = () => startTest(category);
  });
}

// Station content
const cards = list => list.map(([h, p]) => `<h3>${h}</h3><p>${p}</p>`).join("");
$("#lessons").innerHTML = cards(LESSONS);
$("#anatomy").innerHTML = cards(ANATOMY);
function practice() {
  run($("#practice"), PRACTICE_ITEMS, () => {
    complete(2);
    $("#practice").innerHTML = "<p><strong>Warm-ups complete. Well done.</strong></p>";
  });
}
const solved = new Set();
$("#scams").innerHTML = SCAMS.map(([text, good, bad], i) => `<div class="glass"><p>${text}</p><div class="row">${(i % 2 ? [bad, good] : [good, bad]).map(a => `<button data-s="${i}" data-ok="${a === good}">${a}</button>`).join("")}</div><p class="say" aria-live="polite"></p></div>`).join("");
$$("[data-s]").forEach(b => b.onclick = () => {
  const ok = b.dataset.ok === "true";
  b.closest(".glass").querySelector(".say").textContent = ok ? "Good choice. Checking first protects you." : "That is what a scammer hopes for. Try again.";
  if (ok && solved.add(b.dataset.s).size === SCAMS.length) complete(3);
});

// Ambient particles and 3D helix
const amb = $("#ambient-bg"), ax = amb.getContext("2d");
const hel = $("#helix-canvas"), hx = hel.getContext("2d");
let mouse = 0, spin = 0;
const dust = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 2 + .5 }));
function resize() {
  amb.width = innerWidth; amb.height = innerHeight;
  hel.width = hel.clientWidth; hel.height = hel.clientHeight;
}
function glowDot(ctx, x, y, r, color) {
  ctx.fillStyle = color; ctx.shadowColor = color; ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
}
function draw(t) {
  ax.clearRect(0, 0, amb.width, amb.height);
  dust.forEach(d => glowDot(ax, d.x * amb.width, (d.y * amb.height + (calm ? 0 : t * d.r / 200)) % amb.height, d.r, "#7dd3fc88"));
  if (!$("#view-helix").hidden) {
    const W = hel.width, H = hel.height, radius = Math.min(W * .13, 150);
    spin += ((scrollY / 260 + mouse) - spin) * (calm ? 1 : .08);
    hx.clearRect(0, 0, W, H);
    for (let y = -20, k = 0; y < H + 20; y += 28, k++) {
      const a = y / 110 + spin + (calm ? 0 : t / 2500);
      const x1 = W / 2 + Math.cos(a) * radius, x2 = W / 2 - Math.cos(a) * radius, z = Math.sin(a);
      hx.strokeStyle = k % 2 ? "#38bdf855" : "#818cf855"; hx.lineWidth = 2;
      hx.beginPath(); hx.moveTo(x1, y); hx.lineTo(x2, y); hx.stroke();
      glowDot(hx, x1, y, 5 + z * 3, "#38BDF8");
      glowDot(hx, x2, y, 5 - z * 3, "#818CF8");
    }
    // laser beam to the card nearest the middle of the screen
    const box = hel.getBoundingClientRect();
    $$(".station").forEach((s, n) => {
      const r = s.getBoundingClientRect(), mid = r.top + r.height / 2;
      if (s.classList.contains("expanded") || Math.abs(mid - innerHeight / 2) > innerHeight * .35) return;
      const edge = (n % 2 ? r.left : r.right) - box.left, y = mid - box.top;
      hx.strokeStyle = "#FBBF24"; hx.shadowColor = "#FBBF24"; hx.shadowBlur = 18;
      hx.beginPath(); hx.moveTo(W / 2, y); hx.lineTo(edge, y); hx.stroke(); hx.shadowBlur = 0;
    });
  }
  requestAnimationFrame(draw);
}

// Wiring
$$("[data-view]").forEach(b => b.onclick = () => show(b.dataset.view));
$$(".open").forEach(b => b.onclick = () => {
  const s = b.closest(".station"), body = s.querySelector(".body");
  body.hidden = !body.hidden;
  s.classList.toggle("expanded", !body.hidden);
  b.textContent = body.hidden ? "Open station" : "Close station";
});
$$(".done").forEach(b => b.onclick = () => complete(+b.closest(".station").dataset.node));
["All", "Portraits", "Everyday Scenes", "Nature", "News & Viral", "Scam Ads"].forEach(c => {
  const b = document.createElement("button");
  b.textContent = c; b.onclick = () => startTest(c); $("#filters").append(b);
});
$("#enter").onclick = () => $("#stations").firstElementChild.scrollIntoView({ block: "center" });
$("#enter").onpointermove = e => {
  if (calm) return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .15}px,${(e.clientY - r.top - r.height / 2) * .3}px)`;
};
$("#enter").onpointerleave = e => e.currentTarget.style.transform = "";
$("#reset").onclick = () => { try { localStorage.removeItem("rvs3"); } catch (e) {} location.reload(); };
addEventListener("pointermove", e => mouse = e.clientX / innerWidth - .5);
addEventListener("resize", resize);
practice(); startTest("All"); save();
show(["why", "game"].includes(location.hash.slice(1)) ? location.hash.slice(1) : "helix");
requestAnimationFrame(draw);
