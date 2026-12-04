// render/surface.js — planet surface view: terrain, rover, harvest nodes.
import { mulberry32 } from '../engine/rng.js';
import { hashString } from '../engine/utils.js';
import { drawShip } from './ship.js';

export function makeSurface(planet, deepScan) {
  const rng = mulberry32(hashString(planet.id + ':surface'));
  const nodes = [];
  const kinds = Object.entries(planet.res).filter(([, v]) => v > 0);
  for (const [res, amount] of kinds) {
    const count = 2 + Math.floor(amount / 20);
    for (let i = 0; i < count; i++) {
      nodes.push({ res, amount: Math.ceil(amount / count), x: 120 + rng() * 760, y: 430 + rng() * 260,
        taken: false, rich: deepScan && rng() < 0.3, pulse: rng() * Math.PI * 2 });
    }
  }
  const hills = [];
  for (let i = 0; i <= 16; i++) hills.push(560 + (rng() - 0.5) * 90);
  return { planet, nodes, hills, rover: { x: 640, y: 620 } };
}
export function drawSurface(ctx, surface, t, hazardLevel) {
  const p = surface.planet;
  // Sky gradient tinted by planet color.
  const sky = ctx.createLinearGradient(0, 0, 0, 800);
  sky.addColorStop(0, '#0b1026');
  sky.addColorStop(0.55, '#141126');
  sky.addColorStop(1, p.color);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 800);
  // Distant sun / star.
  ctx.fillStyle = 'rgba(255,209,102,0.9)';
  ctx.beginPath(); ctx.arc(1080, 110, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,209,102,0.25)';
  ctx.beginPath(); ctx.arc(1080, 110, 60, 0, Math.PI * 2); ctx.fill();
  // Terrain silhouette.
  ctx.fillStyle = '#1a1426';
  ctx.beginPath();
  ctx.moveTo(0, 800);
  ctx.lineTo(0, surface.hills[0]);
  surface.hills.forEach((h, i) => ctx.lineTo((i / 16) * 1280, h));
  ctx.lineTo(1280, 800);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#241c33';
  ctx.beginPath();
  ctx.moveTo(0, 800);
  ctx.lineTo(0, 640);
  for (let i = 0; i <= 16; i++) ctx.lineTo((i / 16) * 1280, 640 + Math.sin(i * 1.3) * 18);
  ctx.lineTo(1280, 800);
  ctx.closePath(); ctx.fill();
  // Hazard warning strip.
  if (hazardLevel >= 3) {
    ctx.fillStyle = 'rgba(255,77,94,0.15)';
    ctx.fillRect(0, 0, 1280, 34);
  }
  // Harvest nodes.
  for (const n of surface.nodes) {
    if (n.taken) continue;
    const pulse = 0.6 + 0.4 * Math.sin(t * 3 + n.pulse);
    const color = { aether: '#c77dff', helium: '#6ee7ff', xeno: '#ffd166', bio: '#7dff9e' }[n.res];
    ctx.globalAlpha = pulse;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(n.x, n.y - (n.rich ? 16 : 11));
    ctx.lineTo(n.x + 9, n.y); ctx.lineTo(n.x, n.y + (n.rich ? 16 : 11)); ctx.lineTo(n.x - 9, n.y);
    ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(n.x, n.y, n.rich ? 22 : 15, 0, Math.PI * 2); ctx.stroke();
    ctx.font = '700 11px sans-serif';
    ctx.fillStyle = '#e8eefc';
    ctx.textAlign = 'center';
    ctx.fillText(n.res.toUpperCase() + ' +' + n.amount, n.x, n.y - 24);
  }
  // Rover + landed ship.
  drawShip(ctx, surface.rover.x, surface.rover.y - 60, -Math.PI / 2, { scale: 1.6 });
  ctx.fillStyle = '#dfe6f5';
  ctx.fillRect(surface.rover.x - 26, surface.rover.y - 8, 52, 14);
  ctx.fillStyle = '#1c2742';
  ctx.beginPath(); ctx.arc(surface.rover.x - 14, surface.rover.y + 8, 8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(surface.rover.x + 14, surface.rover.y + 8, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#6ee7ff';
  ctx.fillRect(surface.rover.x - 6, surface.rover.y - 14, 12, 6);
}
