// sheets-data.js — GUARDRAIL's 24 named rinks. Each rink changes the
// ice: pebble depth sets base friction, hall temperature sets how long
// a frozen rail holds, so breadth is a system, not a backdrop list.
// The 12-end championship travels: two ends a rink, night rink hosts
// end 11, championship ice hosts the twelfth.
const RINK_ROWS = [
  ["KETTLE HALL", "Braefoot"], ["GLASSHOUSE RINK", "Fenwick"],
  ["NORTHLIGHT BARN", "Kirkoswald"], ["SALTFLAT SHED", "Portessie"],
  ["IRONBRIDGE ICE", "Dunmore"], ["COPPER ROOF RINK", "Alderby"],
  ["HARBOUR LIGHTS", "Portessie"], ["QUARRY BOWL", "Stenhouse"],
  ["TIMBERLINE HALL", "Braefoot"], ["FERRYMAN'S SHEET", "Fenwick"],
  ["SIGNAL BOX RINK", "Kirkoswald"], ["BRICKWORKS ICE", "Dunmore"],
  ["ORCHARD BARN", "Alderby"], ["TIDEWALL RINK", "Portessie"],
  ["GRANITE YARD", "Stenhouse"], ["LANTERN ROW ICE", "Braefoot"],
  ["WINDMILL SHEET", "Fenwick"], ["FOUNDRY HALL", "Dunmore"],
  ["PINEWOOD RINK", "Kirkoswald"], ["MARKET CROSS ICE", "Alderby"],
  ["SEAWALL SHED", "Portessie"], ["HIGHFIELD BARN", "Stenhouse"],
  ["MIDNIGHT SHEET", "Lochmaben"], ["CHAMPIONSHIP ICE", "Perth"],
];
const BOARDS = ["#0e6e7e", "#1b7f5a", "#274b8f", "#8f4b27", "#7a2e5a",
  "#14666b", "#935116", "#2e5e4e", "#5b2a86", "#8c2f39", "#205375",
  "#6b4e12"];
const BANNERS = ["#d92b3a", "#f2b705", "#e8f4fb", "#0e6e7e", "#f2b705",
  "#d92b3a"];
const NOTES = ["honest curl, rails hold", "warm hall, rails soften fast",
  "cold barn, rails bite hard", "sea air, keen ice",
  "heavy pebble, smash country", "true ice, no excuses"];

export const SHEETS = RINK_ROWS.map(([name, town], i) => ({
  name, town,
  pebble: 0.9 + ((i * 7) % 5) * 0.055,
  laneLife: 0.8 + ((i * 3) % 6) * 0.1,
  boards: BOARDS[i % BOARDS.length],
  banner: BANNERS[i % BANNERS.length],
  note: NOTES[i % NOTES.length],
  night: i === 22,
}));

export const RINK_COUNT = SHEETS.length; // 24 rinks, claimed in title

export function sheetForEnd(end) {
  if (end >= 12) return SHEETS[23];
  if (end === 11) return SHEETS[22];
  return SHEETS[Math.min(21, (end - 1) * 2 + (end % 2))];
}
