// save-progress.js — career record in localStorage: matches, wins,
// lanes laid, stones ridden home. Guarded; absence never breaks play.
const KEY = "meltlane-career-v1";

export function loadCareer() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* private mode: play on without a record */ }
  return { matches: 0, wins: 0, lanesLaid: 0, bestEnd: 0 };
}

export function saveCareer(career) {
  try { localStorage.setItem(KEY, JSON.stringify(career)); }
  catch { /* see above */ }
}

export function recordMatch(career, won, lanesLaid, bestEnd) {
  career.matches++;
  if (won) career.wins++;
  career.lanesLaid += lanesLaid;
  career.bestEnd = Math.max(career.bestEnd, bestEnd);
  saveCareer(career);
  return career;
}
