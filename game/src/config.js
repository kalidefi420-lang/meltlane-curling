// config.js — sheet geometry and match constants for GUARDRAIL.
// Freeze a guard into a rail: the next stone rides it or smashes it.
// The sheet is drawn from above, hack on the left, house on the right,
// exactly as the brief's screenshot contract asks: house, both teams'
// stones, brush trail, end/hammer/score always on screen.
export const W = 1280;
export const H = 720;

export const SHEET = {
  x: 70, y: 150, w: 1140, h: 400,
  hackX: 150,          // delivery point
  hogX: 430,           // hog line: stone must cross or it is removed
  teeX: 1030,          // centre of the house
  centreY: 350,
  houseR: [150, 100, 52, 20], // 12ft, 8ft, 4ft, button (scaled)
  stoneR: 17,
};

export const MATCH = {
  ends: 12,
  stonesPerEnd: 8,        // per team, 192 stones a match (12 x 16)
  teams: ["YOU", "RIVAL"],
  colours: ["#d92b3a", "#f2b705"], // red vs yellow handles
  freeGuardStones: 5,      // first five stones: guards cannot be removed
};

export const PHYSICS = {
  friction: 0.42,          // pebbled ice deceleration, px/s^2 scaled
  laneFriction: 0.24,      // melted lane: stones ride farther
  curl: 26,                // lateral curl acceleration at low speed
  laneCurlFactor: 0.35,    // a melt lane straightens the stone
  sweepCarry: 1.14,        // hard sweep = +14% carry, priced in the fork
  restitution: 0.92,       // stone-on-stone energy kept
  stopSpeed: 6,
};

export const FORK = {
  hard: { label: "RIDE THE RAIL", price: "guides you home · stays for both" },
  curl: { label: "SMASH THE RAIL", price: "takeout + rail gone · may roll out" },
};
