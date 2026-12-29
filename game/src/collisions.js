// collisions.js — stone-on-stone: equal masses, elastic-ish transfer
// along the line of centres. Takeouts, raises, freezes and doubles all
// fall out of this one rule, which is why the shots feel honest.
import { PHYSICS, SHEET } from "./config.js";

export function collideAll(stones) {
  let hits = 0;
  for (let i = 0; i < stones.length; i++) {
    for (let j = i + 1; j < stones.length; j++) {
      const a = stones[i], b = stones[j];
      if (a.out || b.out) continue;
      const dx = b.x - a.x, dy = b.y - a.y;
      const d = Math.hypot(dx, dy);
      const min = SHEET.stoneR * 2;
      if (d === 0 || d >= min) continue;
      const nx = dx / d, ny = dy / d;
      // Separate the overlap first so stones never interpenetrate.
      const push = (min - d) / 2;
      a.x -= nx * push; a.y -= ny * push;
      b.x += nx * push; b.y += ny * push;
      const rvx = b.vx - a.vx, rvy = b.vy - a.vy;
      const along = rvx * nx + rvy * ny;
      if (along >= 0) continue; // already separating
      const impulse = -(1 + PHYSICS.restitution) * along / 2;
      a.vx -= impulse * nx; a.vy -= impulse * ny;
      b.vx += impulse * nx; b.vy += impulse * ny;
      a.moving = Math.hypot(a.vx, a.vy) > PHYSICS.stopSpeed;
      b.moving = Math.hypot(b.vx, b.vy) > PHYSICS.stopSpeed;
      hits++;
    }
  }
  return hits;
}

export function anyMoving(stones) {
  return stones.some((s) => s.moving && !s.out);
}
