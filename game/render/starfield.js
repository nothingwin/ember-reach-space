// starfield.js — three parallax layers of stars with gentle twinkle,
// generated once from a fixed seed so every frame (and screenshot) matches.
import { makeRng } from '../engine/rng.js';
let layers = null;
export function buildStarfield() {
  const rng = makeRng(4242);
  layers = [0, 1, 2].map((layer) => {
    const stars = [];
    const n = [130, 90, 55][layer];
    for (let i = 0; i < n; i++) stars.push({ x: rng.range(0, 1024), y: rng.range(0, 640), r: rng.range(0.5, 1.1 + layer * 0.7), tw: rng.range(0, 6.28), hue: rng.pick(['#ffffff', '#cfe3ff', '#ffe9c9', '#ffc9e3']) });
    return { stars, depth: 0.25 + layer * 0.3 };
  });
}
export function drawStarfield(ctx, t, camX, camY) {
  if (!layers) buildStarfield();
  for (const L of layers) {
    for (const s of L.stars) {
      const a = 0.45 + 0.4 * Math.sin(t * 1.4 + s.tw);
      ctx.globalAlpha = a;
      ctx.fillStyle = s.hue;
      const x = s.x - camX * L.depth, y = s.y - camY * L.depth;
      ctx.fillRect(x, y, s.r, s.r);
    }
  }
  ctx.globalAlpha = 1;
}
