// render-stones.js — stones with coloured handles, the two sweepers
// working in front of the travelling stone, its brush trail, the aim
// broom and the rival's ghost line. Hero stone mid-verb, always.
import { SHEET, MATCH } from "./config.js";

function circle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour; ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
function line(ctx, x1, y1, x2, y2, colour, width) {
  ctx.strokeStyle = colour; ctx.lineWidth = width; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}

export function drawStone(ctx, stone, hero = false) {
  if (stone.out) return;
  const r = SHEET.stoneR * (hero ? 1.25 : 1);
  circle(ctx, stone.x + 4, stone.y + 6, r, "rgba(18,58,74,0.25)"); // contact shadow
  circle(ctx, stone.x, stone.y, r, "#5a6b74");
  circle(ctx, stone.x, stone.y, r * 0.78, "#8496a0");
  circle(ctx, stone.x - r * 0.25, stone.y - r * 0.3, r * 0.34, "#c7d6dd");
  // Handle in team colour: red vs yellow reads across the sheet.
  line(ctx, stone.x - r * 0.55, stone.y, stone.x + r * 0.55, stone.y,
       MATCH.colours[stone.team], r * 0.42);
  circle(ctx, stone.x, stone.y, r * 0.2, MATCH.colours[stone.team]);
}

export function drawSweeper(ctx, x, y, team, phase) {
  // Flat figure leaning into the brush: head, body, legs, broom.
  const lean = 18 + Math.sin(phase) * 6;
  const kit = team === 0 ? "#d92b3a" : "#b8860b";
  const kitDark = team === 0 ? "#a31e2b" : "#8a6508";
  // Shadow, trousers, shoes: grounded, not floating sticks.
  line(ctx, x - 24, y + 40, x + 30, y + 40, "rgba(18,58,74,0.3)", 8);
  line(ctx, x, y, x - 22, y + 36, "#22303a", 13);           // back leg
  line(ctx, x, y, x + 16, y + 36, "#2c3e4a", 13);           // front leg
  line(ctx, x - 30, y + 38, x - 12, y + 38, "#111111", 7);  // slider shoe
  line(ctx, x + 10, y + 38, x + 28, y + 38, "#111111", 7);  // gripper shoe
  line(ctx, x, y + 2, x + lean, y - 42, kit, 24);           // jacket
  line(ctx, x + 2, y - 8, x + lean + 2, y - 40, kitDark, 10); // jacket shade
  circle(ctx, x + lean + 5, y - 56, 12, "#f2c49b");         // head
  line(ctx, x + lean - 7, y - 63, x + lean + 17, y - 63, kit, 9); // cap
  line(ctx, x + lean, y - 36, x + lean + 38, y + 18, "#8a5a2b", 6); // broom shaft
  line(ctx, x + lean + 24, y + 24, x + lean + 54, y + 24, "#f2b705", 12); // brush head
  line(ctx, x + lean, y - 36, x + lean + 24, y - 8, kit, 10); // arm
  circle(ctx, x + lean + 26, y - 6, 6, "#f2c49b");          // hand on shaft
}

export function drawTrail(ctx, trail, team) {
  for (let i = 1; i < trail.length; i++) {
    const a = trail[i - 1], b = trail[i];
    line(ctx, a.x, a.y, b.x, b.y,
         team === 0 ? "rgba(217,43,58,0.5)" : "rgba(242,183,5,0.6)", 7);
  }
}

export function drawAim(ctx, aimY, team) {
  // Dotted broom line from hack to target, curl arrow at the end.
  ctx.strokeStyle = MATCH.colours[team]; ctx.lineWidth = 4;
  ctx.setLineDash([12, 10]); ctx.beginPath();
  ctx.moveTo(SHEET.hackX + 24, SHEET.centreY);
  ctx.lineTo(SHEET.teeX, aimY); ctx.stroke(); ctx.setLineDash([]);
  circle(ctx, SHEET.teeX, aimY, 13, "rgba(255,255,255,0.0)");
  ctx.strokeStyle = MATCH.colours[team]; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(SHEET.teeX, aimY, 15, 0, Math.PI * 2); ctx.stroke();
}

export function drawGhost(ctx, ghost, skipName) {
  ctx.strokeStyle = "rgba(90,40,140,0.75)"; ctx.lineWidth = 4;
  ctx.setLineDash([4, 12]); ctx.beginPath();
  ctx.moveTo(ghost.x1 + 24, ghost.y1);
  ctx.lineTo(ghost.x2, ghost.y2); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = "#5b2a86"; ctx.font = "bold 16px sans-serif";
  ctx.fillText(`${skipName} NEXT`, ghost.x2 - 150, ghost.y2 - 26);
}
