// shots-data.js — eight shot types. Weight is release speed, line is the
// aim offset from the broom, and each shot names what it is for so the
// fork UI can price it in stones, not adjectives.
export const SHOTS = [
  { id: "draw", name: "DRAW", weight: 1.0, purpose: "stop in the house, count one",
    risk: "sits open for the takeout" },
  { id: "guard", name: "GUARD", weight: 0.82, purpose: "block the centre line",
    risk: "free-guard zone protects it early" },
  { id: "takeout", name: "TAKEOUT", weight: 1.45, purpose: "remove their shot stone",
    risk: "your stone may roll out too" },
  { id: "freeze", name: "FREEZE", weight: 0.97, purpose: "stop touching their stone",
    risk: "a touch too heavy promotes theirs" },
  { id: "raise", name: "RAISE", weight: 1.18, purpose: "tap your guard into shot",
    risk: "the guard can jam and stay" },
  { id: "peel", name: "PEEL", weight: 1.6, purpose: "clear guard and shooter both",
    risk: "opens the house you were hiding in" },
  { id: "rail-ride", name: "RAIL RIDE", weight: 1.05, purpose: "ride a frozen rail into the house",
    risk: "the rail stays for their next stone" },
  { id: "rail-smash", name: "RAIL SMASH", weight: 1.5, purpose: "smash rail and guard in one hit",
    risk: "shooter rolls out, house opens" },
];

export function shotById(id) {
  return SHOTS.find((s) => s.id === id) || SHOTS[0];
}
