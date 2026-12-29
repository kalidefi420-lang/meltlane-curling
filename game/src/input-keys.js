// input-keys.js — keyboard map, shown on the help strip so a stranger
// can play without a manual: arrows aim/weight, 1-6 shot, space throw,
// hold S sweep, C flip curl, N next end, R rematch.
export const KEYS = {
  aimUp: ["ArrowUp", "w"], aimDown: ["ArrowDown", "s2"],
  heavier: ["ArrowRight"], lighter: ["ArrowLeft"],
  throwStone: [" ", "Enter"], sweep: ["s", "S"],
  flipCurl: ["c", "C"], nextEnd: ["n", "N"], rematch: ["r", "R"],
};

export function bindKeys(target, handlers) {
  target.addEventListener("keydown", (e) => {
    if (e.key >= "1" && e.key <= "6") handlers.shot?.(Number(e.key) - 1);
    else if (KEYS.throwStone.includes(e.key)) handlers.throwStone?.();
    else if (KEYS.sweep.includes(e.key)) handlers.sweep?.(true);
    else if (KEYS.flipCurl.includes(e.key)) handlers.flipCurl?.();
    else if (KEYS.nextEnd.includes(e.key)) handlers.nextEnd?.();
    else if (KEYS.rematch.includes(e.key)) handlers.rematch?.();
    else if (e.key === "ArrowUp") handlers.aim?.(-8);
    else if (e.key === "ArrowDown") handlers.aim?.(8);
    else if (e.key === "ArrowRight") handlers.trim?.(0.02);
    else if (e.key === "ArrowLeft") handlers.trim?.(-0.02);
  });
  target.addEventListener("keyup", (e) => {
    if (KEYS.sweep.includes(e.key)) handlers.sweep?.(false);
  });
}
