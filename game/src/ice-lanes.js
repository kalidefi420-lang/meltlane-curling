// ice-lanes.js — THE mechanic. Sweeping melts a shining lane into the
// pebbled ice; the lane persists for the rest of the end. Any later
// stone crossing it rides farther and straighter (laneFriction,
// laneCurlFactor), whichever team laid it. You lay the track your
// rival must cross — and she may ride it better than you.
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

  // How strongly point (x,y) sits on melted ice: 0 dull, 1 full lane.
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
