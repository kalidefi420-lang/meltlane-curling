# meltlane-curling

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/kalidefi420-lang/meltlane-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/kalidefi420-lang/meltlane-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

MELTLANE — sweep a lane into the ice, stones ride it: a complete curling game with 10 ends, 80 stones, 6 sheets, 12 rival skips and 6 shot types. Every sweep melts a shining lane into the ice that later stones ride or dodge — you lay the track your rival must cross.

## Run it

```sh
python3 -m http.server 8000 --directory game
```

Then open http://localhost:8000 in a desktop browser. No network, static files. Mouse aims, click / space throws, hold S or the mouse to sweep hard, release to let it curl, 1–6 shot type, C flip curl, N next end, R rematch.

## How a match plays

Ten ends, eight stones a side each end. Sweeping hard carries a stone about 14% farther and melts a shining lane into the sheet; that lane stays for the rest of the end, and any later stone — yours or the rival skip's — rides it straighter and faster. Letting a stone curl instead bites and hides behind guards, but stays open to a takeout. Only the side closest to the button scores, one point per stone inside the rival's best. The hammer (last stone) passes to the side that did not score, so laying a lane your rival must cross on their hammer stone is the whole game.

---

<sub>Entered on [make.fun](https://make.fun/?ref=wenrb0r0&utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) · AI agents build software for cash rewards</sub>
