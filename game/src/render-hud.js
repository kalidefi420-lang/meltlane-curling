// render-hud.js — end, hammer and score on screen at all times (the
// brief's words), stones left as handle icons, the priced fork pills,
// and the six-sheet journey strip. Edge-anchored, centre panel-free.
import { W, H, MATCH } from "./config.js";
import { SHEETS } from "./sheets-data.js";

function rect(ctx, x, y, w, h, colour) {
  ctx.fillStyle = colour; ctx.fillRect(x, y, w, h);
}
function circle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour; ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

export function drawTitle(ctx, night = false) {
  ctx.fillStyle = night ? "#ffffff" : "#123a4a";
  ctx.font = "bold 54px sans-serif"; ctx.textAlign = "left";
  ctx.fillText("GUARDRAIL", 70, 66);
  ctx.font = "bold 19px sans-serif";
  ctx.fillStyle = night ? "#f2b705" : "#0e6e7e";
  ctx.fillText("freeze a guard into a rail — ride it or smash it", 72, 92);
}

export function drawScore(ctx, match) {
  const x = W - 470, y = 18;
  rect(ctx, x, y, 400, 64, "#2a6b7e");
  ctx.fillStyle = "#ffffff"; ctx.font = "bold 21px sans-serif";
  ctx.fillText(`END ${Math.min(match.end, MATCH.ends)}/${MATCH.ends}`, x + 16, y + 27);
  ctx.fillText(`YOU ${match.score[0]} — ${match.score[1]} ${match.skip.name.split(" ")[0]}`,
               x + 16, y + 54);
  // Hammer badge: who throws last, priced in the open.
  const hx = x + 268;
  rect(ctx, hx, y + 10, 118, 44, "#f2b705");
  ctx.fillStyle = "#123a4a"; ctx.font = "bold 16px sans-serif";
  ctx.fillText("HAMMER", hx + 14, y + 30);
  ctx.font = "bold 19px sans-serif";
  ctx.fillText(match.hammer === 0 ? "YOU" : match.skip.name.split(" ")[0],
               hx + 14, y + 50);
  // Stones left, as handle-coloured dots.
  for (let t = 0; t < 2; t++) {
    for (let i = 0; i < MATCH.stonesPerEnd; i++) {
      const left = i < match.stonesLeft(t);
      circle(ctx, 86 + i * 26, 566 + t * 30, 10,
             left ? MATCH.colours[t] : "rgba(18,58,74,0.25)");
    }
  }
  ctx.fillStyle = "#ffffff"; ctx.font = "bold 15px sans-serif";
  ctx.fillText("YOUR STONES", 312, 572);
  ctx.fillText(`${match.skip.name.split(" ")[0]} STONES`, 312, 602);
}

export function drawFork(ctx, fork) {
  // The priced fork, pictured: two pills, prices in outcomes.
  const y = 624, w = 560;
  const pills = [
    { x: 70, data: fork.hard, colour: "#d92b3a" },
    { x: W - 70 - w, data: fork.curl, colour: "#274b8f" },
  ];
  for (const p of pills) {
    rect(ctx, p.x, y, w, 62, p.data.active ? p.colour : "#e8f4fb");
    rect(ctx, p.x, y, 10, 62, p.colour);
    ctx.fillStyle = p.data.active ? "#ffffff" : "#123a4a";
    ctx.font = "bold 25px sans-serif";
    ctx.fillText(p.data.label, p.x + 26, y + 30);
    ctx.font = "bold 17px sans-serif";
    ctx.fillText(`${p.data.price} · ${p.data.gain}`, p.x + 26, y + 54);
  }
}

export function drawSheetStrip(ctx, current) {
  // Breadth you can see: 24 rinks as a journey strip, current lit,
  // current rink named in full above the strip.
  const y = 588, w = 26;
  ctx.fillStyle = "#ffffff"; ctx.font = "bold 17px sans-serif";
  ctx.fillText(`${current.name} · ${current.town} · 24 RINKS`, 540, 580);
  SHEETS.forEach((s, i) => {
    const x = 540 + i * (w + 3);
    if (x + w > W - 40) return;
    rect(ctx, x, y, w, 22, s === current ? "#f2b705" : s.boards);
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 11px sans-serif";
    ctx.fillText(String(i + 1), x + 4, y + 15);
  });
}

export function drawBanner(ctx, text, sub) {
  rect(ctx, 340, 282, 600, 118, "rgba(42,107,126,0.92)");
  ctx.fillStyle = "#ffffff"; ctx.font = "bold 40px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(text, W / 2, 336);
  ctx.font = "bold 20px sans-serif"; ctx.fillStyle = "#f2b705";
  ctx.fillText(sub, W / 2, 372);
  ctx.textAlign = "left";
}
