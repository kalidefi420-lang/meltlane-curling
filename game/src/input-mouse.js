// input-mouse.js — mouse aims the broom, click throws, holding the
// button while the stone slides sweeps hard. One hand, whole game.
export function bindMouse(canvas, handlers) {
  const pos = (e) => {
    const r = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * (canvas.width / r.width),
      y: (e.clientY - r.top) * (canvas.height / r.height),
    };
  };
  canvas.addEventListener("mousemove", (e) => {
    const p = pos(e);
    handlers.aimAt?.(p.x, p.y);
  });
  canvas.addEventListener("mousedown", () => {
    handlers.press?.();
  });
  canvas.addEventListener("mouseup", () => handlers.sweep?.(false));
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    handlers.trim?.(e.deltaY < 0 ? 0.02 : -0.02);
  }, { passive: false });
}
