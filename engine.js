const STORE_KEY = "rvs-trainer-v2";

export const emptyState = () => ({ cases: {}, points: 0, streak: 0, best: 0, coached: false, theme: "dark", largeText: false });

const count = (v) => (Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0);

export function sanitize(raw) {
  const state = emptyState();
  if (!raw || typeof raw !== "object") return state;
  state.points = count(raw.points);
  state.streak = count(raw.streak);
  state.best = count(raw.best);
  state.coached = raw.coached === true;
  state.theme = raw.theme === "light" ? "light" : "dark";
  state.largeText = raw.largeText === true;
  Object.entries(raw.cases || {}).forEach(([id, r]) => {
    if (r && typeof r.first === "boolean" && typeof r.latest === "boolean") {
      state.cases[id] = { first: r.first, latest: r.latest, tries: Math.max(1, count(r.tries)) };
    }
  });
  return state;
}

export function loadState() {
  try {
    return sanitize(JSON.parse(localStorage.getItem(STORE_KEY)));
  } catch {
    return emptyState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function scoreFor(confidence, correct) {
  const p = confidence / 100;
  return correct ? 40 + Math.round(400 * (0.25 - (1 - p) ** 2)) : Math.round(400 * (0.25 - p * p));
}

export const createSession = (name, ids) => ({ name, ids, index: 0, results: [] });

export function recordAnswer(state, session, item, choice, confidence, usedHint) {
  const correct = choice === item.verdict;
  const before = state.points;
  state.points = Math.max(0, state.points + scoreFor(confidence, correct));
  state.streak = correct ? state.streak + 1 : 0;
  state.best = Math.max(state.best, state.streak);
  const prior = state.cases[item.id];
  state.cases[item.id] = { first: prior ? prior.first : correct, latest: correct, tries: prior ? prior.tries + 1 : 1 };
  const result = { id: item.id, category: item.category, choice, confidence, correct, usedHint, points: state.points - before, repeat: Boolean(prior), first: prior ? prior.first : correct };
  session.results.push(result);
  return result;
}

export const percent = (list, pick) => (list.length ? Math.round((list.filter(pick).length / list.length) * 100) : 0);

export function growth(results) {
  const repeats = results.filter((r) => r.repeat);
  if (repeats.length) {
    return { kind: "repeat", size: repeats.length, before: percent(repeats, (r) => r.first), after: percent(repeats, (r) => r.correct) };
  }
  const half = Math.floor(results.length / 2);
  if (half < 2) return { kind: "none", size: results.length, before: 0, after: 0 };
  return { kind: "halves", size: half, before: percent(results.slice(0, half), (r) => r.correct), after: percent(results.slice(-half), (r) => r.correct) };
}

export function calibration(results) {
  if (!results.length) return "";
  const sure = results.reduce((sum, r) => sum + r.confidence, 0) / results.length;
  const right = percent(results, (r) => r.correct);
  if (sure - right > 15) return "You felt surer than your results showed. Pause and check one more clue before deciding.";
  if (right - sure > 15) return "You did better than you expected. You can trust your checks a little more.";
  return "Your confidence matched your results well.";
}

export function summarize(session, caseById) {
  const results = session.results;
  const missed = results.find((r) => !r.correct);
  return {
    total: results.length,
    right: results.filter((r) => r.correct).length,
    accuracy: percent(results, (r) => r.correct),
    points: results.reduce((sum, r) => sum + r.points, 0),
    growth: growth(results),
    calibration: calibration(results),
    takeaway: missed ? caseById[missed.id].tip : "Keep the habit: check the source before you share, even when something looks right."
  };
}
