// render/nebula.js — large soft nebula clouds behind the starfield.
import { mulberry32 } from '../engine/rng.js';
export function makeNebulae(count = 6, seed = 4242) {
  const rng = mulberry32(seed);
  const palette = ['255,122,42', '110,231,255', '199,125,255', '255,209,102', '125,255,158'];
  const out = [];
  for (let i = 0; i < count; i++) {
    out.push({ x: rng() * 1280, y: rng() * 800, r: 160 + rng() * 260, color: palette[i % palette.length], alpha: 0.06 + rng() * 0.06 });
  }
  return out;
}
export function drawNebulae(ctx, nebulae) {
  for (const n of nebulae) {
    const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
    g.addColorStop(0, `rgba(${n.color},${n.alpha})`);
    g.addColorStop(1, `rgba(${n.color},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(n.x - n.r, n.y - n.r, n.r * 2, n.r * 2);
  }
}
