// scoring-ends.js — count the end: only the team with the closest
// stone scores, one point per stone closer than the rival's best.
// A blank end (nobody in the house) keeps the hammer where it is.
import { distToButton, inHouse } from "./stone-physics.js";

export function countEnd(stones) {
  const inPlay = stones.filter(inHouse)
    .sort((a, b) => distToButton(a) - distToButton(b));
  if (!inPlay.length) return { team: -1, points: 0, shot: null, counting: [] };
  const team = inPlay[0].team;
  const counting = [];
  for (const s of inPlay) {
    if (s.team !== team) break;
    counting.push(s);
  }
  return { team, points: counting.length, shot: inPlay[0], counting };
}

export function shotStone(stones) {
  const inPlay = stones.filter(inHouse)
    .sort((a, b) => distToButton(a) - distToButton(b));
  return inPlay[0] || null;
}

export function guards(stones, team) {
  // Stones short of the house on the centre line: the wall a draw
  // hides behind and a peel exists to remove.
  return stones.filter((s) => !s.out && s.team === team &&
    s.x > 760 && s.x < 880 && Math.abs(s.y - 350) < 90);
}
