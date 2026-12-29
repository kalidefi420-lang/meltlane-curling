// stone-physics.js — a stone slides, curls as it slows, rides melted
// lanes farther and straighter, and stops. Sweeping in front of it
// cuts friction now AND lays the lane later stones inherit.
import { PHYSICS, SHEET } from "./config.js";

export function makeStone(team, x, y) {
  return { team, x, y, vx: 0, vy: 0, spin: 1, moving: false, out: false };
}

export function release(stone, angle, weight, spin) {
  const speed = 265 * weight;
  stone.vx = Math.cos(angle) * speed;
  stone.vy = Math.sin(angle) * speed;
  stone.spin = spin; // +1 curls one way, -1 the other
  stone.moving = true;
  stone.out = false;
}

// Advance one stone dt seconds. sweep = 0 none, 1 hard sweep in front.
export function stepStone(stone, dt, lanes, pebble, sweep, team) {
  if (!stone.moving) return;
  const speed = Math.hypot(stone.vx, stone.vy);
  if (speed <= PHYSICS.stopSpeed) {
    stone.vx = 0; stone.vy = 0; stone.moving = false;
    return;
  }
  const ux = stone.vx / speed, uy = stone.vy / speed;
  let friction = lanes.frictionAt(stone.x, stone.y, pebble) * 92;
  if (speed < 26) friction *= 2.2; // pebble grabs a dying stone
  if (sweep > 0) {
    // Hard sweep: +14% carry now, and the brush melts the lane.
    friction *= 1 / PHYSICS.sweepCarry;
    lanes.melt(stone.x + ux * 34, stone.y + uy * 34,
               stone.vx, stone.vy, team, 0.55 + 0.45 * sweep);
  }
  // Curl grows as the stone slows; a melt lane straightens it.
  const curlAmt = PHYSICS.curl * stone.spin *
    lanes.curlFactorAt(stone.x, stone.y) *
    Math.max(0, 1 - speed / 300);
  stone.vx += (-uy * curlAmt - ux * friction) * dt;
  stone.vy += (ux * curlAmt - uy * friction) * dt;
  stone.x += stone.vx * dt;
  stone.y += stone.vy * dt;
  // Side boards: a stone that leaves the sheet is out of play.
  if (stone.y < SHEET.y + SHEET.stoneR || stone.y > SHEET.y + SHEET.h - SHEET.stoneR ||
      stone.x > SHEET.x + SHEET.w - 6) {
    stone.out = true; stone.moving = false; stone.vx = 0; stone.vy = 0;
  }
}

export function distToButton(stone) {
  return Math.hypot(stone.x - SHEET.teeX, stone.y - SHEET.centreY);
}

export function inHouse(stone) {
  return !stone.out && distToButton(stone) <= SHEET.houseR[0] + SHEET.stoneR;
}
