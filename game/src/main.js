// main.js — MELTLANE entry: live match loop, rival turns, screenshot
// staging (?shot=cover|play|end|night&seed=n), keyboard + mouse play.
// Static files only, no network, desktop browser.
import { W, H, SHEET } from "./config.js";
import { Match } from "./match-state.js";
import { DeliveryAim } from "./delivery-aim.js";
import { SweepControl } from "./sweep-control.js";
import { callShot, ghostLine } from "./rival-brain.js";
import { makeRng } from "./rng.js";
import { SHOTS } from "./shots-data.js";
import { drawScene, stagedMatch } from "./render-scenes.js";
import { bindKeys } from "./input-keys.js";
import { bindMouse } from "./input-mouse.js";
import { Tones } from "./audio-tones.js";
import { loadCareer, recordMatch } from "./save-progress.js";

const canvas = document.getElementById("game");
canvas.width = W; canvas.height = H;
const ctx = canvas.getContext("2d");
const params = new URLSearchParams(location.search);
const seed = Number(params.get("seed") || 1);
const shot = params.get("shot");

if (shot) {
  drawScene(ctx, stagedMatch(shot, seed), { phase: 1.2 });
} else {
  const tones = new Tones();
  const career = loadCareer();
  let match = new Match(seed);
  let aim = new DeliveryAim();
  const sweep = new SweepControl();
  const rng = makeRng(seed * 31 + 7);
  let rivalTimer = 0;
  let lanesLaid = 0;

  function playerThrow() {
    if (match.phase !== "aim" || match.turn !== 0) return;
    const p = aim.releaseParams();
    match.throwStone(p.angle, p.weight, p.spin);
    tones.release();
  }

  function rivalThrow() {
    const call = callShot(match.skip, match.stones, match.lanes, rng,
                          match.stonesLeft(1));
    match.ghost = ghostLine(call);
    match.banner = null;
    const angle = Math.atan2(call.aimY - SHEET.centreY,
                             SHEET.teeX - SHEET.hackX);
    match.throwStone(angle, call.weight, call.spin);
    tones.release();
  }

  bindKeys(window, {
    shot: (i) => aim.chooseShot(SHOTS[i].id),
    throwStone: playerThrow,
    sweep: (on) => { sweep.set(on); if (on) tones.swish(); },
    flipCurl: () => aim.flipSpin(),
    aim: (d) => { aim.aimY += d; },
    trim: (d) => aim.trim(d),
    nextEnd: () => match.nextEnd(),
    rematch: () => { match = new Match(seed + career.matches + 1); },
  });
  bindMouse(canvas, {
    aimAt: (x, y) => aim.setFromMouse(x, y),
    press: () => {
      if (match.phase === "aim") playerThrow();
      else sweep.set(true);
    },
    sweep: (on) => sweep.set(on),
    trim: (d) => aim.trim(d),
  });

  let last = performance.now();
  let recorded = false;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (match.phase === "slide") {
      const before = match.lanes.segments.length;
      match.step(dt, match.turn === 0 ? sweep.level() : 0.35);
      lanesLaid += Math.max(0, match.lanes.segments.length - before);
      if (match.phase === "count" && match.lastCount) {
        const c = match.lastCount;
        match.banner = c.team === -1
          ? ["BLANK END", "hammer stays · press N"]
          : [`${c.team === 0 ? "YOU" : match.skip.name.split(" ")[0]} COUNT ${c.points}`,
             `score ${match.score[0]} — ${match.score[1]} · press N`];
        tones.count(c.points);
      }
      if (match.phase === "done" && !recorded) {
        recorded = true;
        recordMatch(career, match.winner() === 0, lanesLaid,
                    Math.max(...match.history.map((h) => h.points), 0));
        match.banner = [match.winner() === 0 ? "YOU WIN THE MATCH"
                                             : `${match.skip.name} WINS`,
                        `final ${match.score[0]} — ${match.score[1]} · press R`];
      }
    } else if (match.phase === "aim" && match.turn === 1) {
      rivalTimer += dt;
      if (rivalTimer > 1.1) { rivalTimer = 0; rivalThrow(); }
    }
    match.aimY = aim.aimY;
    drawScene(ctx, match, { phase: now / 140 });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
