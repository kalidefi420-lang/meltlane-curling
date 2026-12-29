// render-sheet.js — the hall and the ice, flat 2D from above: crowd
// band, banners, boards, pebbled sheet, hog line, house rings, and the
// melted lanes shining through the pebble. Bright ice, dark share low.
import { W, H, SHEET } from "./config.js";
import { makeRng } from "./rng.js";

function rect(ctx, x, y, w, h, colour) {
  ctx.fillStyle = colour; ctx.fillRect(x, y, w, h);
}
function circle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour; ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
function ring(ctx, x, y, r, colour, width) {
  ctx.strokeStyle = colour; ctx.lineWidth = width; ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
}
function line(ctx, x1, y1, x2, y2, colour, width) {
  ctx.strokeStyle = colour; ctx.lineWidth = width; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}

export function drawHall(ctx, sheet, seed = 1) {
  const night = !!sheet.night;
  // Hall walls in deep teal bands, wooden floor below the sheet:
  // mid-tone surround so the bright ice reads as the hero surface.
  rect(ctx, 0, 0, W, H, night ? "#141b33" : "#2e6b7e");
  rect(ctx, 0, 0, W, 104, night ? "#1d2440" : "#1f5568");
  rect(ctx, 0, 552, W, H - 552, night ? "#232946" : "#7a5230");
  for (let x = 0; x < W; x += 64) rect(ctx, x, 552, 3, H - 552, "rgba(0,0,0,0.18)");
  for (let y = 584; y < H; y += 34) rect(ctx, 0, y, W, 2, "rgba(255,220,170,0.14)");
  // Crowd band: rows of heads in club colours, denser at the house end.
  const rng = makeRng(seed * 7919);
  const coats = ["#d92b3a", "#f2b705", "#0e6e7e", "#274b8f", "#e8f4fb",
                 "#5b2a86", "#1b7f5a", "#e8734a", "#8f4b27", "#3a86c8"];
  const skins = ["#f2c49b", "#c98a5a", "#8a5a3b", "#f7d7b5", "#6b4226"];
  for (let row = 0; row < 2; row++) {
    for (let x = 30; x < W - 20; x += 30) {
      const jx = x + (rng() - 0.5) * 9, jy = 126 + row * 16 + (rng() - 0.5) * 4;
      circle(ctx, jx, jy, 9, coats[Math.floor(rng() * coats.length)]);
      circle(ctx, jx, jy - 8, 4.6, skins[Math.floor(rng() * skins.length)]);
    }
  }
  // Club banners on the far wall, between title and crowd.
  rect(ctx, 0, 104, W, 6, sheet.banner);
  const clubs = ["BRAEFOOT", "FENWICK", "KIRKOSWALD", "PORTESSIE", "PERTH"];
  clubs.forEach((c, i) => {
    const bx = 470 + i * 128;
    if (bx + 116 > 800) return;
    rect(ctx, bx, 14, 116, 30, coats[i * 2 % coats.length]);
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "center"; ctx.fillText(c, bx + 58, 34);
  });
  ctx.textAlign = "left";
}

export function drawIce(ctx, sheet, lanes, seed = 1) {
  const { x, y, w, h } = SHEET;
  rect(ctx, x - 14, y - 14, w + 28, h + 28, sheet.boards);       // boards
  rect(ctx, x, y, w, h, sheet.night ? "#b9d9ea" : "#dceef7");    // ice
  // Frozen patches and skate scratches: tonal variety across the sheet.
  const rng = makeRng(seed * 104729);
  const tints = ["rgba(207,230,242,0.55)", "rgba(232,244,251,0.55)",
                 "rgba(188,220,240,0.5)", "rgba(210,233,244,0.55)",
                 "rgba(170,205,230,0.45)"];
  for (let i = 0; i < 110; i++) {
    const r = 14 + rng() * 34;
    circle(ctx, x + r + rng() * (w - 2 * r), y + r + rng() * (h - 2 * r), r,
           tints[Math.floor(rng() * tints.length)]);
  }
  for (let i = 0; i < 130; i++) {
    const sx = x + rng() * w, sy = y + rng() * h;
    line(ctx, sx, sy, sx + 30 + rng() * 90, sy + (rng() - 0.5) * 26,
         rng() < 0.5 ? "rgba(255,255,255,0.65)" : "rgba(120,170,200,0.5)", 2);
  }
  // Pebble: thousands of frozen droplets catch the light.
  for (let i = 0; i < 3200; i++) {
    const px = x + rng() * w, py = y + rng() * h;
    circle(ctx, px, py, 1.7, rng() < 0.5 ? "#ffffff" : "#a9cfe2");
  }
  // Melted lanes: shining ribbons where brushes have been.
  for (const s of lanes.segments) {
    line(ctx, s.x1, s.y1, s.x2, s.y2,
         s.team === 0 ? "rgba(255,214,120,0.85)" : "rgba(150,220,255,0.85)",
         15 + 13 * s.heat);
  }
  for (const s of lanes.segments) {
    line(ctx, s.x1, s.y1, s.x2, s.y2, "rgba(255,255,255,0.75)", 5);
  }
  // Lines: centre, hog, tee, back.
  line(ctx, x + 8, SHEET.centreY, x + w - 8, SHEET.centreY, "#9fc9dd", 3);
  line(ctx, SHEET.hogX, y + 6, SHEET.hogX, y + h - 6, "#d92b3a", 5);
  line(ctx, SHEET.teeX, y + 6, SHEET.teeX, y + h - 6, "#9fc9dd", 3);
  line(ctx, SHEET.teeX + 168, y + 6, SHEET.teeX + 168, y + h - 6, "#274b8f", 4);
  // The house: blue, white, red, button — readable at thumbnail size.
  circle(ctx, SHEET.teeX, SHEET.centreY, SHEET.houseR[0], "#2b6cb0");
  circle(ctx, SHEET.teeX, SHEET.centreY, SHEET.houseR[1], "#ffffff");
  circle(ctx, SHEET.teeX, SHEET.centreY, SHEET.houseR[2], "#d92b3a");
  circle(ctx, SHEET.teeX, SHEET.centreY, SHEET.houseR[3], "#ffffff");
  ring(ctx, SHEET.teeX, SHEET.centreY, SHEET.houseR[0], "#123a4a", 3);
  // Hack: where every delivery starts.
  rect(ctx, SHEET.hackX - 26, SHEET.centreY - 30, 12, 60, "#123a4a");
  rect(ctx, SHEET.hackX - 26, SHEET.centreY - 30, 12, 14, "#d92b3a");
  ctx.fillStyle = "#123a4a"; ctx.font = "bold 15px sans-serif";
  ctx.fillText("HOG LINE", SHEET.hogX - 38, y + 26);
  ctx.fillText("HOUSE", SHEET.teeX - 30, y + 26);
}
