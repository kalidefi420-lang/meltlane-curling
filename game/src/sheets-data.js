// sheets-data.js — the six named sheets. Each sheet changes the ice:
// pebble depth sets base friction, hall temperature sets how long a
// melted lane survives, so breadth is a system, not a backdrop list.
export const SHEETS = [
  { name: "KETTLE HALL", town: "Braefoot", pebble: 1.0, laneLife: 1.0,
    boards: "#0e6e7e", banner: "#d92b3a", note: "home ice, honest curl" },
  { name: "GLASSHOUSE RINK", town: "Fenwick", pebble: 0.9, laneLife: 1.3,
    boards: "#1b7f5a", banner: "#f2b705", note: "warm hall, lanes live long" },
  { name: "NORTHLIGHT BARN", town: "Kirkoswald", pebble: 1.12, laneLife: 0.8,
    boards: "#274b8f", banner: "#e8f4fb", note: "cold barn, heavy pebble" },
  { name: "SALTFLAT SHED", town: "Portessie", pebble: 0.95, laneLife: 1.1,
    boards: "#8f4b27", banner: "#0e6e7e", note: "sea air, keen ice" },
  { name: "MIDNIGHT SHEET", town: "Lochmaben", pebble: 1.05, laneLife: 0.9,
    boards: "#232946", banner: "#f2b705", note: "night final under lamps", night: true },
  { name: "CHAMPIONSHIP ICE", town: "Perth", pebble: 1.0, laneLife: 1.0,
    boards: "#5b2a86", banner: "#d92b3a", note: "true ice, no excuses" },
];

export function sheetForEnd(end) {
  // Ends 1-2 Kettle, then rotate; the night sheet hosts end 9 and
  // championship ice hosts the tenth, so the match visibly travels.
  if (end >= 10) return SHEETS[5];
  if (end === 9) return SHEETS[4];
  return SHEETS[Math.min(3, Math.floor((end - 1) / 2))];
}
