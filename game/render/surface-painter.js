// surface-painter.js — terrain and sky for each biome. Terrain height is a
// seeded sum of sines so the rover, nodes and ship all sit on the same
// ground every visit.
import { makeRng } from '../engine/rng.js';
export const SKIES = {
  lava: ['#2b0d06', '#57200c', '#ff7a59'], ice: ['#0d2438', '#274b66', '#aef3ff'],
  ocean: ['#06283d', '#0d4d6e', '#59b7ff'], desert: ['#2e1c07', '#6e4d16', '#ffd76a'],
  crystal: ['#0a0d26', '#1d2350', '#8be9ff'], jungle: ['#06240f', '#14532a', '#7dff8a'],
  living: ['#04282b', '#0b4f4a', '#7dffce'], gasgiant: ['#2b1608', '#6e4520', '#e8c08a'],
  asteroid: ['#0a0a12', '#1d1d2a', '#d9c8ff'], station: ['#0a0d16', '#1c2436', '#ffb347'],
};
export function terrainY(planet, x) {
  let h = 7; for (const ch of planet.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const rng = makeRng(h);
  const a = rng.range(6, 14), b = rng.range(10, 22), c = rng.range(3, 7);
  return 512 + Math.sin(x * 0.011 + a) * 16 + Math.sin(x * 0.004 + b) * 22 + Math.sin(x * 0.03 + c) * 5;
}
export function drawSurfaceWorld(ctx, G) {
  const S = G.surface, planet = S.planet, t = G.time;
  const [top, mid, glow] = SKIES[planet.type] || SKIES.desert;
  const sky = ctx.createLinearGradient(0, 0, 0, 640);
  sky.addColorStop(0, top); sky.addColorStop(0.72, mid); sky.addColorStop(1, '#0a0a10');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1024, 640);
  // sky bodies + biome dressing
  ctx.fillStyle = glow; ctx.globalAlpha = 0.8;
  ctx.beginPath(); ctx.arc(688, 84, 26, 0, 7); ctx.fill();
  ctx.globalAlpha = 0.25; ctx.beginPath(); ctx.arc(688, 84, 48, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  // a banded sister planet and drifting motes fill the upper sky
  ctx.globalAlpha = 0.5; ctx.fillStyle = mid;
  ctx.beginPath(); ctx.arc(180, 120, 34, 0, 7); ctx.fill();
  ctx.globalAlpha = 0.35; ctx.strokeStyle = glow; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(180, 120, 52, 13, -0.3, 0, 7); ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  for (let i = 0; i < 60; i++) ctx.fillRect((i * 173) % 1000, (i * 97) % 300, 1.4, 1.4);
  if (planet.type === 'living' || planet.type === 'jungle') {
    for (let i = 0; i < 26; i++) {
      const mx = (i * 89 + Math.sin(t * 0.6 + i) * 14) % 780, my = 90 + ((i * 53) % 300) + Math.cos(t * 0.8 + i * 2) * 8;
      ctx.fillStyle = `rgba(125,255,206,${0.35 + 0.3 * Math.sin(t * 2 + i)})`;
      ctx.beginPath(); ctx.arc(mx, my, 1.8, 0, 7); ctx.fill();
    }
  }
  // distant ridge behind the near terrain
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.moveTo(0, 640);
  for (let x = 0; x <= 1024; x += 16) ctx.lineTo(x, terrainY(planet, x) - 64 - Math.sin(x * 0.006 + 2) * 18);
  ctx.lineTo(1024, 640); ctx.closePath(); ctx.fill();
  drawBiomeBackdrop(ctx, planet, t, glow);
  // terrain
  ctx.beginPath(); ctx.moveTo(0, 640);
  for (let x = 0; x <= 1024; x += 8) ctx.lineTo(x, terrainY(planet, x));
  ctx.lineTo(1024, 640); ctx.closePath();
  const tg = ctx.createLinearGradient(0, 460, 0, 640);
  tg.addColorStop(0, mid); tg.addColorStop(1, '#05050a');
  ctx.fillStyle = tg; ctx.fill();
  ctx.strokeStyle = glow; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = 0; x <= 1024; x += 8) { const y = terrainY(planet, x); x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
  ctx.stroke();
}
function drawBiomeBackdrop(ctx, planet, t, glow) {
  const rng = makeRng(planet.id.length * 77 + 5);
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  if (planet.type === 'crystal' || planet.type === 'living') {
    for (let i = 0; i < 9; i++) {
      const x = 30 + i * 105 + rng.range(-16, 16), h = rng.range(50, 130), y = terrainY(planet, x);
      ctx.fillStyle = planet.type === 'crystal' ? 'rgba(139,233,255,0.35)' : 'rgba(20,60,50,0.8)';
      ctx.beginPath(); ctx.moveTo(x - 12, y); ctx.lineTo(x, y - h); ctx.lineTo(x + 12, y); ctx.closePath(); ctx.fill();
      if (planet.type === 'living') { ctx.fillStyle = `rgba(125,255,206,${0.5 + 0.3 * Math.sin(t * 2 + i)})`; ctx.beginPath(); ctx.arc(x, y - h, 3.4, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.28)'; }
    }
  } else if (planet.type === 'lava') {
    for (let i = 0; i < 6; i++) {
      const x = 60 + i * 160 + rng.range(-20, 20), y = terrainY(planet, x);
      ctx.fillStyle = 'rgba(30,10,6,0.9)';
      ctx.beginPath(); ctx.moveTo(x - 34, y); ctx.lineTo(x, y - rng.range(46, 84)); ctx.lineTo(x + 34, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffb347'; ctx.fillRect(x - 2, y - 60, 4, 12);
    }
  } else if (planet.type === 'jungle' || planet.type === 'ocean') {
    for (let i = 0; i < 10; i++) {
      const x = 20 + i * 100 + rng.range(-14, 14), y = terrainY(planet, x), h = rng.range(36, 78);
      ctx.fillStyle = 'rgba(8,40,22,0.85)';
      ctx.fillRect(x - 3, y - h, 6, h);
      ctx.beginPath(); ctx.arc(x, y - h, rng.range(13, 22), 0, 7); ctx.fill();
    }
  } else {
    for (let i = 0; i < 8; i++) {
      const x = 40 + i * 125 + rng.range(-18, 18), y = terrainY(planet, x), h = rng.range(24, 64);
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath(); ctx.moveTo(x - 26, y); ctx.lineTo(x, y - h); ctx.lineTo(x + 26, y); ctx.closePath(); ctx.fill();
    }
  }
}
