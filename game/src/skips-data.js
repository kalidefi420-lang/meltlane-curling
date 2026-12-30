// skips-data.js — sixteen rival skips (aces). Each has a behaviour the
// player can read: aggression sets takeout appetite, laneLove sets how
// eagerly they ride YOUR frozen rails, nerve sets last-stone risk.
export const SKIPS = [
  { name: "MARA VANE", club: "Braefoot", aggression: 0.55, laneLove: 0.8, nerve: 0.6,
    tell: "rides your lane like she laid it" },
  { name: "TOMAS REEK", club: "Fenwick", aggression: 0.9, laneLove: 0.3, nerve: 0.7,
    tell: "peels every guard you love" },
  { name: "INNES CALDER", club: "Kirkoswald", aggression: 0.4, laneLove: 0.5, nerve: 0.9,
    tell: "draws to the button, ice in veins" },
  { name: "PETRA LUND", club: "Portessie", aggression: 0.7, laneLove: 0.65, nerve: 0.5,
    tell: "freezes on your shot stone" },
  { name: "HUGO BRANT", club: "Lochmaben", aggression: 0.85, laneLove: 0.2, nerve: 0.4,
    tell: "double takeout or nothing" },
  { name: "SABLE OKONKWO", club: "Perth", aggression: 0.6, laneLove: 0.9, nerve: 0.85,
    tell: "sweeps lanes, then steals them" },
  { name: "RUTH ELLERY", club: "Braefoot", aggression: 0.35, laneLove: 0.45, nerve: 0.55,
    tell: "guards the centre line all end" },
  { name: "KASPAR VOSS", club: "Fenwick", aggression: 0.75, laneLove: 0.55, nerve: 0.65,
    tell: "raises his own guard into shot" },
  { name: "MIO TANAKA", club: "Kirkoswald", aggression: 0.5, laneLove: 0.75, nerve: 0.95,
    tell: "last-stone draw, every time" },
  { name: "ELIF DEMIR", club: "Portessie", aggression: 0.65, laneLove: 0.4, nerve: 0.6,
    tell: "hits and rolls behind cover" },
  { name: "JONAH PRICE", club: "Lochmaben", aggression: 0.8, laneLove: 0.35, nerve: 0.45,
    tell: "clears the house, trusts the hammer" },
  { name: "ADA KOWALSKA", club: "Perth", aggression: 0.58, laneLove: 0.85, nerve: 1.0,
    tell: "champion: freezes rails for herself" },
  { name: "FREYA NILSEN", club: "Dunmore", aggression: 0.62, laneLove: 0.95, nerve: 0.72,
    tell: "rides any rail, even yours" },
  { name: "CALLUM REID", club: "Alderby", aggression: 0.95, laneLove: 0.1, nerve: 0.5,
    tell: "smashes rails on sight" },
  { name: "YUKI AMANO", club: "Stenhouse", aggression: 0.45, laneLove: 0.7, nerve: 0.88,
    tell: "freezes the perfect guard-rail" },
  { name: "OTTO BERGER", club: "Lochmaben", aggression: 0.7, laneLove: 0.5, nerve: 0.66,
    tell: "banks off the rail into shot" },
];

export function skipForMatch(seed) {
  return SKIPS[Math.abs(seed) % SKIPS.length];
}
