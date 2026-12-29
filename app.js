import { CASES, CASE_BY_ID, CATEGORIES, VERDICTS, QUICK_CHECK } from "./cases.js";
import { loadState, saveState, emptyState, scoreFor, createSession, recordAnswer, summarize, percent } from "./engine.js";
import { refreshIcons, createCarousel, createMarquee, createLens, createTooltips, createCoach, createHint, createBreakdown } from "./ui.js";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const TIPS = [
  ["TIP", "Check background signs and reflections for warped letters."],
  ["FACT", "Real photos are often shared with the wrong date or place."],
  ["TIP", "A familiar voice is not proof. Call back on a number you know."],
  ["FACT", "Screenshots of headlines are easy to edit."],
  ["TIP", "Read where a chart’s scale starts."],
  ["TIP", "If a post makes you angry or afraid, pause before sharing."],
  ["FACT", "Not everything surprising is fake. Check before you dismiss it."]
];

const SESSION_NAMES = { quick: "Quick 3-Case Check", all: "All 12 Cases" };

let state = loadState();
let session = null;
let choice = null;
let answered = false;

const persist = () => { if (!saveState(state)) toast("Your progress could not be saved in this browser."); };

const carousel = createCarousel($("#hero"));
createMarquee($("#ticker"), TIPS);
createTooltips($("#tooltip"));
const coach = createCoach($("#coach"));
const hint = createHint($("#hint-button"), $("#hint-text"));
const breakdown = createBreakdown({ pins: $("#pins"), callout: $("#callout") });
const lens = createLens({ stage: $("#stage"), lens: $("#lens"), content: $("#lens-content"), zoom: $("#zoom"), toggle: $("#tool-zoom"), onUse: () => coach.mark("zoom") });

let toastTimer = 0;
function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3000);
}

function applyPreferences() {
  const root = document.documentElement;
  root.dataset.theme = state.theme;
  root.classList.toggle("large-text", state.largeText);
  const light = state.theme === "light";
  $("#theme-toggle").setAttribute("aria-pressed", String(light));
  $("#theme-label").textContent = light ? "Dark mode" : "Light mode";
  $("#text-toggle").setAttribute("aria-pressed", String(state.largeText));
  $('meta[name="theme-color"]').content = light ? "#f8fafc" : "#05080f";
  lens.hide();
}

function showView(name) {
  $$(".view").forEach((v) => (v.hidden = v.id !== `view-${name}`));
  carousel.setActive(name === "home");
  refreshIcons();
}

function goSection(id) {
  session = null;
  coach.stop();
  renderLibrary();
  showView("home");
  const target = id === "top" ? null : $(`#${id}`);
  if (target) target.scrollIntoView();
  else window.scrollTo(0, 0);
  $$("[data-section]").forEach((a) => a.toggleAttribute("aria-current", a.dataset.section === id));
}

function renderLibrary() {
  $("#library").innerHTML = CASES.map((c, i) => {
    const record = state.cases[c.id];
    const status = record ? (record.latest ? "Solved" : "Try again") : "Not tried";
    return `<li><button type="button" class="case ${record ? (record.latest ? "solved" : "missed") : ""}" data-case="${c.id}"><span class="mono">Case ${i + 1}</span><strong>${record ? c.title : CATEGORIES[c.category].label}</strong><span>${status}</span></button></li>`;
  }).join("");
  const tried = Object.entries(state.cases).filter(([id]) => CASE_BY_ID[id]).map(([, r]) => r);
  $("#progress-line").textContent = tried.length
    ? `${tried.length} of ${CASES.length} cases tried · ${percent(tried, (r) => r.latest)}% correct on latest tries · ${state.points} points · best streak ${state.best}`
    : "Your progress will appear here and stays on this device.";
}

function start(name, ids) {
  session = createSession(name, ids);
  showView("play");
  openCase();
}

function startMode(mode) {
  if (mode === "quick") return start(SESSION_NAMES.quick, QUICK_CHECK);
  if (mode === "all") return start(SESSION_NAMES.all, CASES.map((c) => c.id));
  start(CATEGORIES[mode].label, CASES.filter((c) => c.category === mode).map((c) => c.id));
}

const currentCase = () => CASE_BY_ID[session.ids[session.index]];

function openCase() {
  const item = currentCase();
  choice = null;
  answered = false;
  breakdown.clear();
  $("#evidence").innerHTML = item.svg;
  lens.reset(item.svg);
  lens.set(!window.matchMedia("(pointer: coarse)").matches);
  hint.reset(item.hint);
  $("#session-name").textContent = `${session.name} · case ${session.index + 1} of ${session.ids.length}`;
  $("#case-title").textContent = "Is this post what it claims to be?";
  $("#session-progress span").style.width = `${(session.index / session.ids.length) * 100}%`;
  $("#verdict-form").hidden = false;
  $("#debrief").hidden = true;
  $("#hint-box").hidden = false;
  $("#submit").disabled = true;
  $$("[data-verdict]").forEach((b) => b.setAttribute("aria-pressed", "false"));
  paintStakes();
  if (session.index === 0 && !state.coached) coach.start();
  else coach.stop();
  window.scrollTo(0, 0);
  $("#case-title").focus({ preventScroll: true });
}

function choose(key) {
  if (!session || answered) return;
  choice = key;
  $$("[data-verdict]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.verdict === key)));
  $("#submit").disabled = false;
}

function paintStakes() {
  const sure = Number($("#confidence").value);
  $("#confidence-value").textContent = `${sure}% sure`;
  $("#stakes").textContent = `If right: +${scoreFor(sure, true)} points. If wrong: ${scoreFor(sure, false)} points.`;
}

function submit() {
  if (!choice || answered) return;
  const item = currentCase();
  const result = recordAnswer(state, session, item, choice, Number($("#confidence").value), hint.used());
  answered = true;
  state.coached = true;
  persist();
  coach.stop();
  lens.set(false);
  breakdown.show(item);
  $("#case-title").textContent = item.title;
  $("#verdict-form").hidden = true;
  $("#hint-box").hidden = true;
  const last = session.index === session.ids.length - 1;
  $("#debrief").innerHTML = `
<div class="result tone-${item.verdict}"><p class="eyebrow">${result.correct ? "You got it" : "Not this time"}</p><h2>${VERDICTS[item.verdict].label}</h2><p>${VERDICTS[item.verdict].short}.</p><p class="muted">You chose ${VERDICTS[result.choice].label} at ${result.confidence}% sure.</p><p class="mono">${result.points >= 0 ? "+" : ""}${result.points} points</p></div>
<h3>What gave it away</h3>
<ol class="clues">${item.clues.map((c, i) => `<li><button type="button" data-pin="${i}"><b>${i + 1}</b><span>${c.title}</span></button></li>`).join("")}</ol>
<p class="takeaway"><strong>Remember:</strong> ${item.tip}</p>
<button type="button" class="btn primary block" data-action="next" id="next-button">${last ? "See my results" : "Next case"}</button>`;
  $("#debrief").hidden = false;
  $("#next-button").focus({ preventScroll: true });
}

function next() {
  if (!session || !answered) return;
  session.index += 1;
  if (session.index < session.ids.length) openCase();
  else showSummary();
}

function showSummary() {
  const s = summarize(session, CASE_BY_ID);
  const g = s.growth;
  const headline = g.kind === "none" ? "Play again to measure it" : g.after === g.before ? `Holding steady at ${g.after}%` : `Accuracy ${g.after > g.before ? "rose" : "fell"} from ${g.before}% to ${g.after}%`;
  const note = {
    repeat: `Compares your very first try with today’s try on the ${g.size} case${g.size === 1 ? "" : "s"} you had seen before. Remembering answers can raise this.`,
    halves: `Compares your first ${g.size} answer${g.size === 1 ? "" : "s"} with your last ${g.size} in this session. Cases differ, so treat it as a rough guide.`,
    none: "This set is too short to compare on the first try. Choose Practice these again to see your first and second tries side by side."
  }[g.kind];
  const bar = (label, value) => `<div class="meter"><div><span>${label}</span><span class="mono">${value}%</span></div><div class="bar"><span style="width:${value}%"></span></div></div>`;
  const ids = session.ids;
  const name = session.name;
  $("#summary").innerHTML = `
<p class="eyebrow">Training Results Card · ${name}</p>
<h1 id="summary-title" tabindex="-1">${s.right} of ${s.total} correct</h1>
<div class="result-grid">
<div class="stat"><span>Accuracy</span><strong class="mono">${s.accuracy}%</strong><p class="muted">${s.points >= 0 ? "+" : ""}${s.points} points this session</p></div>
<div class="stat"><span>Skill growth</span><strong>${headline}</strong>${g.kind === "none" ? "" : bar("First attempts", g.before) + bar("Latest attempts", g.after)}<p class="muted">${note}</p></div>
</div>
<p class="takeaway"><strong>Your takeaway:</strong> ${s.takeaway}</p>
<p>${s.calibration}</p>
<div class="actions"><button type="button" class="btn primary" id="again">Practice these again</button><button type="button" class="btn" data-section="practice">Choose another set</button></div>`;
  $("#again").addEventListener("click", () => start(name, ids));
  showView("summary");
  window.scrollTo(0, 0);
  $("#summary-title").focus({ preventScroll: true });
}

function openDialog(id) {
  lens.hide();
  const dialog = $(id);
  if (!dialog.open) dialog.showModal();
}

function openRecords(dialogId, listId, rows, key) {
  $(listId).innerHTML = rows.map(([label, value]) => `<div class="record"><dt>${label}</dt><dd>${value}</dd></div>`).join("");
  coach.mark(key);
  openDialog(dialogId);
}

const actions = {
  theme: () => { state.theme = state.theme === "dark" ? "light" : "dark"; applyPreferences(); persist(); },
  "large-text": () => { state.largeText = !state.largeText; applyPreferences(); persist(); },
  help: () => openDialog("#help-dialog"),
  zoom: () => lens.toggle(),
  info: () => openRecords("#info-dialog", "#info-list", currentCase().info, "info"),
  source: () => openRecords("#source-dialog", "#source-list", currentCase().sources, "source"),
  next,
  exit: () => goSection("practice"),
  "skip-guide": () => { coach.stop(); state.coached = true; persist(); },
  "ask-reset": () => openDialog("#reset-dialog"),
  reset: () => {
    state = { ...emptyState(), theme: state.theme, largeText: state.largeText };
    persist();
    renderLibrary();
    $("#reset-dialog").close();
    toast("Your progress was cleared.");
  }
};

document.addEventListener("click", (e) => {
  const target = e.target.closest("[data-action],[data-section],[data-mode],[data-case],[data-verdict],[data-pin],[data-close]");
  if (!target) return;
  const data = target.dataset;
  if ("close" in data) return target.closest("dialog").close();
  if (data.action) return actions[data.action]();
  if (data.section) { e.preventDefault(); return goSection(data.section); }
  if (data.mode) return startMode(data.mode);
  if (data.case) return start("Single Case", [data.case]);
  if (data.verdict) return choose(data.verdict);
  if (data.pin !== undefined) return breakdown.open(Number(data.pin));
});

$$("dialog").forEach((d) => d.addEventListener("click", (e) => { if (e.target === d) d.close(); }));
$("#verdict-form").addEventListener("submit", (e) => { e.preventDefault(); submit(); });
$("#confidence").addEventListener("input", paintStakes);

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || $("#view-play").hidden || document.querySelector("dialog[open]")) return;
  const index = ["1", "2", "3"].indexOf(e.key);
  if (index >= 0) choose(Object.keys(VERDICTS)[index]);
});

$("#verdicts").innerHTML = Object.entries(VERDICTS).map(([key, v], i) =>
  `<div class="verdict-row tone-${key}"><button type="button" class="verdict" data-verdict="${key}" aria-pressed="false"><strong>${i + 1}. ${v.label}</strong><span>${v.short}</span></button><button type="button" class="help-dot" data-tip="${v.help}" aria-label="What does ${v.label} mean?">?</button></div>`
).join("");

if (!window.lucide) document.body.classList.add("no-icons");
applyPreferences();
renderLibrary();
showView("home");
