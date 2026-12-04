// render/stars.js — starfield background with twinkle and nebula clouds.
import { mulberry32 } from '../engine/rng.js';
export function makeStarfield(count = 260, seed = 1337) {
  const rng = mulberry32(seed);
  const stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({ x: rng() * 1280, y: rng() * 800, r: 0.5 + rng() * 1.6, tw: rng() * Math.PI * 2, sp: 0.5 + rng() * 2,
      color: rng() < 0.7 ? '#e8eefc' : (rng() < 0.5 ? '#ffd166' : '#6ee7ff') });
  }
  const nebulae = [];
  for (let i = 0; i < 7; i++) {
    nebulae.push({ x: rng() * 1280, y: rng() * 800, r: 120 + rng() * 220,
      color: ['255,122,42', '110,231,255', '199,125,255', '255,209,102'][i % 4] });
  }
  return { stars, nebulae };
}
export function drawStarfield(ctx, field, t, w = 1280, h = 800) {
  for (const n of field.nebulae) {
    const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
    g.addColorStop(0, `rgba(${n.color},0.10)`);
    g.addColorStop(1, `rgba(${n.color},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(n.x - n.r, n.y - n.r, n.r * 2, n.r * 2);
  }
  for (const s of field.stars) {
    const a = 0.45 + 0.55 * Math.abs(Math.sin(t * s.sp + s.tw));
    ctx.globalAlpha = a;
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
