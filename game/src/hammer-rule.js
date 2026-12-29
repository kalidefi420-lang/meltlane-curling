// hammer-rule.js — last stone advantage. Whoever scores gives the
// hammer away; a blank end keeps it. With the hammer you play for two,
// without it you play to steal or force one — the priced fork in match
// form, and the HUD always shows who holds it.
export function nextHammer(hammer, count) {
  if (count.team === -1) return hammer;      // blank: hammer stays
  return 1 - count.team;                      // scorer gives it away
}

export function hammerLabel(hammer, team) {
  return hammer === team ? "HAMMER" : "—";
}

export function endAdvice(hammer, team, end, endsTotal, scoreDiff) {
  const mine = hammer === team;
  if (end === endsTotal && scoreDiff < 0 && !mine)
    return "steal or lose: bury the draw";
  if (mine) return "hammer: blank or take two";
  return "no hammer: steal, or force one";
}
