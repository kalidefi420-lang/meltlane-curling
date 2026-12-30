// match-state.js — twelve ends, eight stones a team an end (192 a
// match), hammer flips
// on a score, blank keeps it, extra end if tied. The state machine is
// deliberately boring so the ice can be interesting.
import { MATCH, SHEET } from "./config.js";
import { IceLanes } from "./ice-lanes.js";
import { makeStone, release, stepStone } from "./stone-physics.js";
import { collideAll, anyMoving } from "./collisions.js";
import { countEnd } from "./scoring-ends.js";
import { nextHammer } from "./hammer-rule.js";
import { sheetForEnd } from "./sheets-data.js";
import { skipForMatch } from "./skips-data.js";

export class Match {
  constructor(seed = 1) {
    this.seed = seed;
    this.skip = skipForMatch(seed);
    this.end = 1;
    this.score = [0, 0];
    this.hammer = 0;
    this.history = [];
    this.startEnd();
  }

  startEnd() {
    this.sheet = sheetForEnd(this.end);
    this.lanes = new IceLanes(this.sheet.laneLife);
    this.stones = [];
    this.thrown = [0, 0];
    this.turn = 1 - this.hammer; // hammer throws last
    this.phase = "aim";          // aim -> slide -> count -> done
    this.lastCount = null;
  }

  stonesLeft(team) { return MATCH.stonesPerEnd - this.thrown[team]; }
  matchOver() {
    return this.end > MATCH.ends && this.score[0] !== this.score[1];
  }

  throwStone(angle, weight, spin) {
    const stone = makeStone(this.turn, SHEET.hackX, SHEET.centreY);
    release(stone, angle, weight, spin);
    this.stones.push(stone);
    this.thrown[this.turn]++;
    this.phase = "slide";
    this.live = stone;
    return stone;
  }

  // Advance the slide; sweep applies to the live stone only.
  step(dt, sweep = 0) {
    if (this.phase !== "slide") return;
    for (const s of this.stones) {
      stepStone(s, dt, this.lanes, this.sheet.pebble,
                s === this.live ? sweep : 0, s.team);
    }
    collideAll(this.stones);
    if (!anyMoving(this.stones)) this.settle();
  }

  settle() {
    // Hog-line rule: a stone that never crossed is removed.
    if (this.live && !this.live.out && this.live.x < SHEET.hogX &&
        this.stones.every((s) => s === this.live || s.out ||
          Math.hypot(s.x - this.live.x, s.y - this.live.y) > 60)) {
      this.live.out = true;
    }
    // GUARDRAIL: a guard stopping between hog line and house freezes
    // its rail for the next stone — ride it or smash it.
    if (this.live && !this.live.out &&
        this.live.x > SHEET.hogX && this.live.x < SHEET.teeX - 150) {
      this.lanes.freezeRail(this.live);
      this.railTeam = this.live.team;
    }
    this.lanes.age();
    const done = this.thrown[0] >= MATCH.stonesPerEnd &&
                 this.thrown[1] >= MATCH.stonesPerEnd;
    if (done) {
      this.lastCount = countEnd(this.stones);
      if (this.lastCount.team >= 0)
        this.score[this.lastCount.team] += this.lastCount.points;
      this.history.push({ end: this.end, ...this.lastCount,
                          score: [...this.score] });
      this.hammer = nextHammer(this.hammer, this.lastCount);
      this.phase = this.end >= MATCH.ends &&
        this.score[0] !== this.score[1] ? "done" : "count";
    } else {
      this.turn = this.stonesLeft(1 - this.turn) > 0 &&
        (this.thrown[1 - this.turn] <= this.thrown[this.turn] ||
         this.stonesLeft(this.turn) === 0) ? 1 - this.turn : this.turn;
      this.phase = "aim";
    }
  }

  nextEnd() {
    if (this.phase !== "count") return;
    this.end++;
    this.startEnd();
  }

  winner() {
    if (!this.matchOver() && this.phase !== "done") return -1;
    return this.score[0] > this.score[1] ? 0 : 1;
  }
}
