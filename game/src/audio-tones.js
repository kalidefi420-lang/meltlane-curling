// audio-tones.js — small synthesized sounds, no files: stone rumble,
// brush swish, stone-on-stone clack, end-count chime. Guarded so the
// game never breaks where audio is unavailable.
export class Tones {
  constructor() { this.ctx = null; }

  ensure() {
    if (!this.ctx && typeof window !== "undefined" && window.AudioContext) {
      this.ctx = new window.AudioContext();
    }
    return this.ctx;
  }

  blip(freq, dur = 0.12, type = "sine", gain = 0.08) {
    const ctx = this.ensure();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type; osc.frequency.value = freq;
    g.gain.setValueAtTime(gain, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + dur);
  }

  clack() { this.blip(190, 0.07, "square", 0.12); }
  swish() { this.blip(620, 0.16, "triangle", 0.04); }
  release() { this.blip(240, 0.2, "sine", 0.06); }
  count(points) {
    for (let i = 0; i < Math.max(1, points); i++) {
      setTimeout(() => this.blip(520 + i * 110, 0.18), i * 130);
    }
  }
}
