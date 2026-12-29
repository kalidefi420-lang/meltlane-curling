// rival-brain.js — the named skip calls her shot from the house she
// sees: take out your shot stone if she is aggressive, ride your melt
// lane if she loves lanes, guard the centre if she is patient. Her
// ghost line is drawn before she throws, so her behaviour is readable
// and the player plans against a person, not a dice roll.
import { SHEET } from "./config.js";
import { shotStone, guards } from "./scoring-ends.js";
import { range } from "./rng.js";

export function callShot(skip, stones, lanes, rng, stonesLeft) {
  const shot = shotStone(stones);
  const myGuards = guards(stones, 1).length;
  const laneHeat = lanes.laneAt(700, SHEET.centreY);
  // Ride the player's lane: aim down its shining centre.
  if (laneHeat > 0.35 && rng() < skip.laneLove) {
    return { shot: "draw", aimY: SHEET.centreY + range(rng, -14, 14),
             weight: 0.94, spin: 1, why: `${skip.name} rides your melt lane` };
  }
  if (shot && shot.team === 0 && rng() < skip.aggression) {
    return { shot: stonesLeft <= 2 ? "peel" : "takeout",
             aimY: shot.y, weight: 1.42, spin: shot.y > SHEET.centreY ? -1 : 1,
             why: `${skip.name} calls the takeout` };
  }
  if (myGuards === 0 && stonesLeft > 3 && rng() < 0.75) {
    return { shot: "guard", aimY: SHEET.centreY + range(rng, -26, 26),
             weight: 0.82, spin: 1, why: `${skip.name} guards the centre` };
  }
  const nerve = stonesLeft === 1 ? skip.nerve : 0.5;
  return { shot: "draw",
           aimY: SHEET.centreY + range(rng, -30, 30) * (1.2 - nerve),
           weight: range(rng, 0.96, 1.04), spin: rng() < 0.5 ? 1 : -1,
           why: `${skip.name} draws for shot` };
}

export function ghostLine(call) {
  // The pictured promise: a dotted line from hack to her target.
  return { x1: SHEET.hackX, y1: SHEET.centreY, x2: SHEET.teeX, y2: call.aimY };
}
