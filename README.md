# MELTLANE

**Sweep a lane into the ice — later stones ride it.**

A complete curling game in the browser: 10 ends, 8 stones a team an
end (80 stones), 6 named sheets, 12 rival skips with readable
behaviour, 6 shot types (draw, guard, takeout, freeze, raise, peel),
hammer rule, free-guard zone, hog-line rule.

The mechanic: sweeping hard buys +14% carry now **and melts a shining
lane into the pebbled ice that stays for the rest of the end**. Any
later stone crossing it rides farther and straighter — whichever team
laid it. You lay the track your rival must cross, and she may ride it
better than you. Letting the stone curl instead bites and hides behind
the guard, open to the takeout. That priced fork is under your thumb
on every stone.

## Play

Open `game/index.html` in a desktop browser. No network, static files.

- Mouse aims the broom, click / space throws
- Hold **S** or the mouse to sweep hard; release to let it curl
- **1–6** shot type, **C** flip curl, arrows trim weight/aim
- **N** next end, **R** rematch

Screenshots: `game/index.html?shot=cover|play|end|night&seed=1`

## Layout

- `main.ts` — kit-starter entry: copies `game/` + `screenshots/` to
  `$MAKEFUN_OUTPUT_DIR` and writes the dossier via `vendor/`
- `game/src/` — 23 named modules: ice lanes, stone physics, collisions,
  rival brain, scoring, hammer, sheets/skips/shots data, renderers
