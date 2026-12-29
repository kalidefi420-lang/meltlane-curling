// sweep-control.js — hold S / mouse to sweep hard, release to let it
// curl. This is the priced fork under the player's thumb: hard sweep
// buys +14% carry and melts a lane both teams inherit; letting it
// curl bites behind the guard but leaves the stone open.
import { FORK } from "./config.js";

export class SweepControl {
  constructor() {
    this.hard = false;
    this.sweptDistance = 0;
  }

  set(hard) { this.hard = !!hard; }
  level() { return this.hard ? 1 : 0; }

  forkState(stone) {
    // What the HUD fork pills promise right now, priced in outcomes.
    const speed = Math.hypot(stone.vx, stone.vy);
    return {
      hard: { ...FORK.hard, active: this.hard,
              gain: `+${Math.round(speed * 0.14)} carry now` },
      curl: { ...FORK.curl, active: !this.hard,
              gain: speed < 120 ? "curl biting now" : "curl comes late" },
    };
  }
}
