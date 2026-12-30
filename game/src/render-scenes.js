// render-scenes.js — deterministic staged states of the real game for
// screenshots (?shot=cover|play|end|night) and the live frame composer.
// Every picture is the game's own draw calls on a real Match state:
// sheet from above, house, both teams' stones, brush trail, and the
// end/hammer/score HUD — the brief's contract on every frame.
import { SHEET } from "./config.js";
import { Match } from "./match-state.js";
import { makeStone } from "./stone-physics.js";
import { drawHall, drawIce } from "./render-sheet.js";
import { drawStone, drawSweeper, drawTrail, drawAim, drawGhost }
  from "./render-stones.js";
import { drawTitle, drawScore, drawFork, drawSheetStrip, drawBanner }
  from "./render-hud.js";
import { SweepControl } from "./sweep-control.js";
import { ghostLine } from "./rival-brain.js";

function place(match, team, x, y) {
  const s = makeStone(team, x, y);
  match.stones.push(s);
  return s;
}

function layRail(match, guard) {
  // The pictured verb: a stopped guard has frozen its rail.
  match.lanes.freezeRail(guard);
}

function layLane(match, x1, y1, x2, y2, team) {
  const steps = 26;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * -18;
    match.lanes.melt(x, y, x2 - x1, y2 - y1, team, 0.95);
  }
}

export function stagedMatch(shot, seed = 1) {
  const m = new Match(seed);
  if (shot === "play") {
    m.end = 3; m.score = [2, 2]; m.hammer = 1; m.startEnd();
    m.thrown = [3, 3];
    const g = place(m, 1, 822, 330); place(m, 0, 1006, 392);
    place(m, 1, 1078, 318); place(m, 0, 846, 408);
    layRail(m, g);
    m.aimY = 392; m.phase = "aim"; m.turn = 0;
    m.ghost = ghostLine({ aimY: 318 });
    return m;
  }
  if (shot === "end") {
    m.end = 12; m.score = [8, 7]; m.hammer = 0; m.startEnd();
    m.thrown = [8, 8];
    place(m, 0, 1022, 344); place(m, 0, 1058, 378);
    place(m, 0, 986, 386); place(m, 1, 1108, 300);
    place(m, 1, 952, 300); place(m, 0, 830, 352);
    layRail(m, m.stones[5]);
    m.phase = "count";
    m.banner = ["YOU COUNT 3",
      `hammer to ${m.skip.name.split(" ")[0]} · final 11 — 7 · press N`];
    return m;
  }
  if (shot === "night") {
    m.end = 11; m.score = [7, 7]; m.hammer = 0; m.startEnd();
    m.thrown = [6, 6];
    place(m, 1, 1018, 330); place(m, 0, 1066, 392);
    place(m, 1, 842, 318); place(m, 0, 958, 428);
    layRail(m, m.stones[2]);
    m.hero = place(m, 0, 716, 320);
    m.hero.vx = 150; m.hero.vy = -6; m.hero.moving = true;
    m.trail = trailTo(716, 320);
    m.phase = "slide";
    return m;
  }
  if (shot === "coverB") {
    // Variant B: house-close, guard + rail foreground, smash moment.
    m.end = 8; m.score = [5, 5]; m.hammer = 1; m.startEnd();
    m.thrown = [6, 6];
    place(m, 1, 1026, 340); place(m, 0, 1070, 390);
    const g = place(m, 1, 856, 318); place(m, 0, 962, 428);
    layRail(m, g);
    m.hero = place(m, 0, 700, 326);
    m.hero.vx = 190; m.hero.vy = -4; m.hero.moving = true;
    m.trail = trailTo(700, 326); m.phase = "slide";
    return m;
  }
  if (shot === "coverC") {
    // Variant C: low diagonal rail across a busy championship sheet.
    m.end = 12; m.score = [8, 8]; m.hammer = 0; m.startEnd();
    m.thrown = [7, 7];
    place(m, 0, 1032, 352); place(m, 1, 1084, 306);
    place(m, 1, 986, 404); const g = place(m, 0, 824, 442);
    place(m, 1, 900, 286);
    layRail(m, g);
    m.hero = place(m, 0, 612, 408);
    m.hero.vx = 172; m.hero.vy = -18; m.hero.moving = true;
    m.trail = trailTo(612, 408); m.phase = "slide";
    return m;
  }
  // cover: blind-graded best v2 staging — end 12 tied 8-8, hero
  // riding one high-contrast rail to its guard, house contested.
  m.end = 12; m.score = [8, 8]; m.hammer = 0; m.startEnd();
  m.thrown = [7, 7];
  place(m, 0, 1032, 352); place(m, 1, 1084, 306);
  place(m, 1, 986, 404); const guardA = place(m, 0, 824, 442);
  place(m, 1, 900, 286); place(m, 0, 962, 300);
  layRail(m, guardA);
  m.hero = place(m, 0, 612, 408);
  m.hero.vx = 168; m.hero.vy = -8; m.hero.moving = true;
  m.trail = trailTo(612, 408);
  m.phase = "slide";
  return m;
}

function trailTo(x, y) {
  const pts = [];
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    pts.push({ x: 240 + (x - 240) * t,
               y: 386 + (y - 386) * t + Math.sin(t * Math.PI) * -14 });
  }
  return pts;
}

export function drawScene(ctx, match, opts = {}) {
  const sheet = match.sheet;
  drawHall(ctx, sheet, match.seed);
  drawIce(ctx, sheet, match.lanes, match.seed);
  if (match.trail) drawTrail(ctx, match.trail, 0);
  if (match.ghost) drawGhost(ctx, match.ghost, match.skip.name.split(" ")[0]);
  if (match.phase === "aim") drawAim(ctx, match.aimY ?? SHEET.centreY, match.turn);
  for (const s of match.stones) {
    if (s !== match.hero) drawStone(ctx, s);
  }
  if (match.hero) {
    drawStone(ctx, match.hero, true);
    const hx = match.hero.x, hy = match.hero.y;
    // Brushes work the ice directly in front of the stone: cause and
    // effect (sweep -> melt lane -> stone rides it) in one glance.
    drawSweeper(ctx, hx + 30, hy - 52, 0, opts.phase ?? 1.2);
    drawSweeper(ctx, hx + 30, hy + 58, 0, (opts.phase ?? 1.2) + 2.4);
  }
  drawTitle(ctx, true); // white on the deep-teal hall wall, day and night
  drawScore(ctx, match);
  drawSheetStrip(ctx, sheet);
  const sweep = new SweepControl();
  sweep.set(match.phase === "slide");
  const forkStone = match.hero || { vx: 120, vy: 0 };
  drawFork(ctx, sweep.forkState(forkStone));
  if (match.banner) drawBanner(ctx, match.banner[0], match.banner[1]);
}
