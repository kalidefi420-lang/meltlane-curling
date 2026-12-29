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
    place(m, 1, 822, 330); place(m, 0, 1006, 392);
    place(m, 1, 1078, 318); place(m, 0, 846, 408);
    layLane(m, 300, 392, 820, 336, 1);
    m.aimY = 392; m.phase = "aim"; m.turn = 0;
    m.ghost = ghostLine({ aimY: 318 });
    return m;
  }
  if (shot === "end") {
    m.end = 10; m.score = [7, 6]; m.hammer = 0; m.startEnd();
    m.thrown = [8, 8];
    place(m, 0, 1022, 344); place(m, 0, 1058, 378);
    place(m, 0, 986, 386); place(m, 1, 1108, 300);
    place(m, 1, 952, 300); place(m, 0, 830, 352);
    layLane(m, 280, 368, 990, 352, 0);
    m.phase = "count";
    m.banner = ["YOU COUNT 3",
      `hammer to ${m.skip.name.split(" ")[0]} · final 10 — 6 · press N`];
    return m;
  }
  if (shot === "night") {
    m.end = 9; m.score = [6, 6]; m.hammer = 0; m.startEnd();
    m.thrown = [6, 6];
    place(m, 1, 1018, 330); place(m, 0, 1066, 392);
    place(m, 1, 842, 318); place(m, 0, 958, 428);
    layLane(m, 260, 336, 700, 322, 0);
    m.hero = place(m, 0, 716, 320);
    m.hero.vx = 150; m.hero.vy = -6; m.hero.moving = true;
    m.trail = trailTo(716, 320);
    m.phase = "slide";
    return m;
  }
  // cover: end 7, hero stone travelling down its own melt lane,
  // sweepers working, house loaded with both teams, fork priced.
  m.end = 7; m.score = [5, 4]; m.hammer = 0; m.startEnd();
  m.thrown = [5, 5];
  place(m, 1, 1014, 326); place(m, 0, 1062, 384);
  place(m, 1, 1106, 392); place(m, 0, 830, 336);
  place(m, 1, 858, 424); place(m, 0, 962, 300);
  layLane(m, 250, 382, 660, 340, 0);
  layLane(m, 300, 300, 820, 330, 1);
  m.hero = place(m, 0, 664, 338);
  m.hero.vx = 168; m.hero.vy = -8; m.hero.moving = true;
  m.trail = trailTo(664, 338);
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
