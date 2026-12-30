// render-sheet.js — the hall and the ice, flat 2D from above: crowd
// band, banners, boards, pebbled sheet, hog line, house rings, and the
// frozen guard-rails shining through the pebble with posts. Bright
// ice, dark share low, art richness from crowd/banners/texture layers.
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
  rect(ctx, 0, 0, W, H, night ? "#1a2340" : "#5b9db0");
  // Hall light gradient: warm lamps pool over the sheet, cool at edges.
  for (let i = 0; i < 40; i++) {
    const t = i / 40;
    rect(ctx, i * 32, 0, 32, 150,
         `rgba(${40 + Math.round(90 * Math.sin(t * Math.PI))},` +
         `${110 + Math.round(60 * Math.sin(t * Math.PI))},170,0.22)`);
  }
  rect(ctx, 0, 0, W, 104, night ? "rgba(29,36,64,0.72)" : "rgba(52,110,128,0.55)");
  rect(ctx, 0, 552, W, H - 552, night ? "#232946" : "#9a6b40");
  for (let x = 0; x < W; x += 64) rect(ctx, x, 552, 3, H - 552, "rgba(0,0,0,0.18)");
  for (let y = 584; y < H; y += 34) rect(ctx, 0, y, W, 2, "rgba(255,220,170,0.14)");
  // Crowd band: rows of heads in club colours, denser at the house end.
  const rng = makeRng(seed * 7919);
  const coats = ["#d92b3a", "#f2b705", "#0e6e7e", "#274b8f", "#e8f4fb",
                 "#5b2a86", "#1b7f5a", "#e8734a", "#8f4b27", "#3a86c8",
                 "#c2185b", "#00897b", "#7cb342", "#fb8c00", "#5e35b1",
                 "#00acc1", "#d81b60", "#43a047", "#fdd835", "#3949ab"];
  const skins = ["#f2c49b", "#c98a5a", "#8a5a3b", "#f7d7b5", "#6b4226"];
  for (let row = 0; row < 3; row++) {
    for (let x = 24; x < W - 16; x += 24) {
      const jx = x + (rng() - 0.5) * 9, jy = 126 + row * 16 + (rng() - 0.5) * 4;
      circle(ctx, jx, jy, 9, coats[Math.floor(rng() * coats.length)]);
      circle(ctx, jx, jy - 8, 4.6, skins[Math.floor(rng() * skins.length)]);
    }
  }
  // Wall panelling + floor grain: tonal layers, not flat fills.
  for (let i = 0; i < 1100; i++) {
    const wx = rng() * W, wy = rng() * 150;
    const tone = 70 + Math.floor(rng() * 110);
    circle(ctx, wx, wy, 1.3 + rng() * 2.2,
           `rgba(${tone},${tone + 45},${tone + 62},0.5)`);
  }
  for (let i = 0; i < 800; i++) {
    const fx = rng() * W, fy = 552 + rng() * (H - 552);
    const tone = 110 + Math.floor(rng() * 100);
    circle(ctx, fx, fy, 1.2 + rng() * 2,
           `rgba(${tone + 40},${tone},${Math.floor(tone * 0.55)},0.45)`);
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
  rect(ctx, x, y, w, h, sheet.night ? "#b9d9ea" : "#e8f4fb");    // ice
  // Frozen patches and skate scratches: tonal variety across the sheet.
  const rng = makeRng(seed * 104729);
  const tints = ["rgba(207,230,242,0.55)", "rgba(232,244,251,0.55)",
                 "rgba(188,220,240,0.5)", "rgba(210,233,244,0.55)",
                 "rgba(170,205,230,0.45)", "rgba(240,248,255,0.6)",
                 "rgba(195,225,245,0.5)", "rgba(220,238,248,0.55)",
                 "rgba(180,215,238,0.48)", "rgba(235,245,252,0.58)"];
  for (let i = 0; i < 190; i++) {
    const r = 14 + rng() * 34;
    circle(ctx, x + r + rng() * (w - 2 * r), y + r + rng() * (h - 2 * r), r,
           tints[Math.floor(rng() * tints.length)]);
  }
  for (let i = 0; i < 240; i++) {
    const sx = x + rng() * w, sy = y + rng() * h;
    line(ctx, sx, sy, sx + 30 + rng() * 90, sy + (rng() - 0.5) * 26,
         rng() < 0.5 ? "rgba(255,255,255,0.65)" : "rgba(120,170,200,0.5)", 2);
  }
  // Pebble: thousands of frozen droplets catch the light, each a
  // slightly different blue-white so the ice has real tonal depth.
  for (let i = 0; i < 4200; i++) {
    const px = x + rng() * w, py = y + rng() * h;
    const tone = 140 + Math.floor(rng() * 115);
    circle(ctx, px, py, 1.4 + rng() * 1.6,
           `rgb(${tone - 28},${tone - 8},${tone})`);
  }
  // Skate-polished sheen bands sweeping the sheet diagonally.
  for (let i = 0; i < 26; i++) {
    const sx = x + rng() * w, sy = y + rng() * h;
    line(ctx, sx, sy, sx + 140 + rng() * 220, sy + 24 + rng() * 40,
         `rgba(${200 + Math.floor(rng() * 55)},235,250,0.16)`,
         5 + rng() * 8);
  }
  // Frozen guard-rails: shining ribbons with posts, team-coloured.
  for (const s of lanes.segments) {
    line(ctx, s.x1, s.y1, s.x2, s.y2,
         s.team === 0 ? "rgba(255,190,60,0.92)" : "rgba(90,200,255,0.92)",
         19 + 15 * s.heat);
  }
  for (const s of lanes.segments) {
    line(ctx, s.x1, s.y1, s.x2, s.y2, "rgba(255,255,255,0.85)", 6);
    if (s.rail) circle(ctx, s.x1, s.y1, 5, s.team === 0 ? "#d92b3a" : "#274b8f");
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
