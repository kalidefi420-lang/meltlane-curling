// delivery-aim.js — aim with the mouse, set weight with the wheel or
// arrows, pick the shot with 1-6, release with space/click. The aim
// line shows the broom; the stone curls off it, which is the game.
import { SHEET } from "./config.js";
import { shotById } from "./shots-data.js";

export class DeliveryAim {
  constructor() {
    this.aimY = SHEET.centreY - 40;
    this.weightTrim = 0;
    this.shotId = "draw";
    this.spin = 1;
  }

  setFromMouse(mx, my) {
    if (mx > SHEET.hackX) this.aimY = Math.max(SHEET.y + 30,
      Math.min(SHEET.y + SHEET.h - 30, my));
  }

  trim(delta) {
    this.weightTrim = Math.max(-0.18, Math.min(0.18,
      this.weightTrim + delta));
  }

  chooseShot(id) { this.shotId = shotById(id).id; }
  flipSpin() { this.spin *= -1; }

  releaseParams() {
    const shot = shotById(this.shotId);
    const dx = SHEET.teeX - SHEET.hackX;
    const dy = this.aimY - SHEET.centreY;
    return {
      angle: Math.atan2(dy, dx),
      weight: shot.weight + this.weightTrim,
      spin: this.spin,
      shot,
    };
  }
}
