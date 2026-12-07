// loop.js — requestAnimationFrame loop with a clamped delta so physics
// stays stable when the tab stutters. In ?shot= mode the loop renders one
// fixed-time frame repeatedly for deterministic screenshots.
export function startLoop(step, shotMode) {
  if (shotMode) {
    const render = () => { step(0, true); requestAnimationFrame(render); };
    requestAnimationFrame(render);
    return;
  }
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    step(dt, false);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
