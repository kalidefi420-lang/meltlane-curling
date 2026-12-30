// ice-lanes.js — THE mechanic, GUARDRAIL. A guard stone that stops in
// the guard zone freezes a shining rail into the ice behind it. The
// next stone crossing that rail is guided straighter and farther
// (laneFriction, laneCurlFactor) — ride it home, or smash it with a
// takeout and lose the guide. Sweeping also polishes a short trail.
// You build the track your rival must cross — she may ride it better.
import { PHYSICS } from "./config.js";

export class IceLanes {
  constructor(laneLife = 1) {
    this.laneLife = laneLife;
    this.segments = []; // {x1,y1,x2,y2,team,heat}
  }

  // Called while sweepers work in front of a travelling stone.
  melt(x, y, vx, vy, team, heat = 1) {
    const back = 46; // lane is laid behind the brush, ahead of stone
    const sp = Math.hypot(vx, vy) || 1;
    const ux = vx / sp, uy = vy / sp;
    this.segments.push({
      x1: x - ux * back, y1: y - uy * back,
      x2: x + ux * 26, y2: y + uy * 26,
      team, heat,
    });
    if (this.segments.length > 900) this.segments.splice(0, 200);
  }

  // A stopped guard freezes its rail: a long bright segment from the
  // hog line to the guard stone, team-coloured, full heat.
  freezeRail(guard) {
    const steps = 22;
    for (let i = 0; i < steps; i++) {
      const t0 = i / steps, t1 = (i + 1) / steps;
      const bend = Math.sin(t0 * Math.PI) * -16;
      this.segments.push({
        x1: 430 + (guard.x - 430) * t0,
        y1: guard.y + bend + (350 - guard.y) * (1 - t0) * 0.35,
        x2: 430 + (guard.x - 430) * t1,
        y2: guard.y + Math.sin(t1 * Math.PI) * -16 +
            (350 - guard.y) * (1 - t1) * 0.35,
        team: guard.team, heat: 1, rail: true,
      });
    }
    return this.segments.length;
  }

  // Smashing a guard breaks its rail: segments near it shatter away.
  smashRailAt(x, y) {
    const before = this.segments.length;
    this.segments = this.segments.filter((s) =>
      Math.hypot((s.x1 + s.x2) / 2 - x, (s.y1 + s.y2) / 2 - y) > 190);
    return before - this.segments.length;
  }

  // How strongly point (x,y) sits on a frozen rail: 0 dull, 1 full rail.
  laneAt(x, y) {
    let best = 0;
    for (const s of this.segments) {
      if (x < Math.min(s.x1, s.x2) - 32 || x > Math.max(s.x1, s.x2) + 32 ||
          y < Math.min(s.y1, s.y2) - 32 || y > Math.max(s.y1, s.y2) + 32) continue;
      const dx = s.x2 - s.x1, dy = s.y2 - s.y1;
      const len2 = dx * dx + dy * dy || 1;
      let t = ((x - s.x1) * dx + (y - s.y1) * dy) / len2;
      t = Math.max(0, Math.min(1, t));
      const px = s.x1 + dx * t, py = s.y1 + dy * t;
      const d = Math.hypot(x - px, y - py);
      if (d < 30) best = Math.max(best, (1 - d / 30) * s.heat);
    }
    return best;
  }

  frictionAt(x, y, pebble = 1) {
    const lane = this.laneAt(x, y);
    const base = PHYSICS.friction * pebble;
    return base + (PHYSICS.laneFriction - base) * lane;
  }

  curlFactorAt(x, y) {
    const lane = this.laneAt(x, y);
    return 1 + (PHYSICS.laneCurlFactor - 1) * lane;
  }

  // Lanes refreeze a little between stones; warm halls keep them.
  age() {
    const decay = 0.06 / this.laneLife;
    for (const s of this.segments) s.heat -= decay;
    this.segments = this.segments.filter((s) => s.heat > 0.15);
  }

  clear() { this.segments = []; }
}
