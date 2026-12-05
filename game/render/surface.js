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
      nodes.push({ res, amount: Math.ceil(amount / count), x: 90 + rng() * 1100, y: 415 + rng() * 275,
        taken: false, rich: deepScan && rng() < 0.3, pulse: rng() * Math.PI * 2 });
    }
  }
  const hills = [];
  for (let i = 0; i <= 16; i++) hills.push(560 + (rng() - 0.5) * 90);
  return { planet, nodes, hills, rover: { x: 640, y: 620 } };
}
export function drawSurface(ctx, surface, t, hazardLevel) {
  const p = surface.planet;
  const srng = mulberry32(hashString(p.id + ':sky'));
  // Sky gradient tinted by planet color.
  const sky = ctx.createLinearGradient(0, 0, 0, 800);
  sky.addColorStop(0, '#0b1026');
  sky.addColorStop(0.55, '#141126');
  sky.addColorStop(1, p.color);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 800);
  // Nebula bands drifting across the sky.
  const nebCols = ['199,125,255', '110,231,255', '255,122,42', '125,255,158'];
  for (let i = 0; i < 5; i++) {
    const nx = srng() * 1280, ny = 50 + srng() * 330, nr = 190 + srng() * 240;
    const g = ctx.createRadialGradient(nx, ny, 0, nx, ny, nr);
    g.addColorStop(0, `rgba(${nebCols[i % 4]},${0.10 + srng() * 0.07})`);
    g.addColorStop(1, `rgba(${nebCols[i % 4]},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(nx - nr, ny - nr, nr * 2, nr * 2);
  }
  // Dense starfield in the sky band.
  for (let i = 0; i < 210; i++) {
    const sx = srng() * 1280, sy = srng() * 540, sr = 0.5 + srng() * 1.7;
    const a = 0.3 + 0.7 * Math.abs(Math.sin(t * (0.6 + srng() * 1.8) + i * 1.7));
    ctx.globalAlpha = a * (1 - sy / 700);
    ctx.fillStyle = srng() < 0.72 ? '#e8eefc' : (srng() < 0.5 ? '#ffd166' : '#6ee7ff');
    ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Large ringed sister planet hanging in the sky.
  const px = 318, py = 168, pr = 92;
  const glow = ctx.createRadialGradient(px, py, pr * 0.4, px, py, pr * 2.1);
  glow.addColorStop(0, 'rgba(199,125,255,0.28)');
  glow.addColorStop(1, 'rgba(199,125,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(px - pr * 2.1, py - pr * 2.1, pr * 4.2, pr * 4.2);
  ctx.save();
  ctx.translate(px, py); ctx.rotate(-0.32);
  ctx.strokeStyle = 'rgba(190,200,235,0.4)';
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.ellipse(0, 0, pr * 1.65, pr * 0.42, 0, Math.PI, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(140,160,220,0.22)';
  ctx.lineWidth = 13;
  ctx.beginPath(); ctx.ellipse(0, 0, pr * 1.9, pr * 0.5, 0, Math.PI, Math.PI * 2); ctx.stroke();
  ctx.restore();
  const body = ctx.createRadialGradient(px - 34, py - 38, 8, px, py, pr);
  body.addColorStop(0, '#d9c8ff');
  body.addColorStop(0.45, '#9a7fe0');
  body.addColorStop(0.8, '#5b4396');
  body.addColorStop(1, '#2c1e52');
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  for (const [by, bh] of [[-52, 13], [-18, 9], [16, 15], [48, 10]]) {
    ctx.beginPath(); ctx.ellipse(px, py + by, pr, bh, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = 'rgba(20,8,50,0.35)';
  ctx.beginPath(); ctx.ellipse(px + 52, py + 30, pr * 0.85, pr * 1.05, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(px, py); ctx.rotate(-0.32);
  ctx.strokeStyle = 'rgba(210,220,250,0.55)';
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.ellipse(0, 0, pr * 1.65, pr * 0.42, 0, 0, Math.PI); ctx.stroke();
  ctx.strokeStyle = 'rgba(150,170,230,0.3)';
  ctx.lineWidth = 13;
  ctx.beginPath(); ctx.ellipse(0, 0, pr * 1.9, pr * 0.5, 0, 0, Math.PI); ctx.stroke();
  ctx.restore();
  // Small cratered moon.
  ctx.fillStyle = '#aebad6';
  ctx.beginPath(); ctx.arc(706, 218, 21, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(70,84,120,0.5)';
  for (const [cx, cy, cr] of [[-6, -4, 5], [7, 6, 4], [3, -10, 3]]) {
    ctx.beginPath(); ctx.arc(706 + cx, 218 + cy, cr, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = 'rgba(174,186,214,0.18)';
  ctx.beginPath(); ctx.arc(706, 218, 40, 0, Math.PI * 2); ctx.fill();
  // Distant sun / star (clear of the minimap corner).
  ctx.fillStyle = 'rgba(255,209,102,0.22)';
  ctx.beginPath(); ctx.arc(982, 138, 58, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,209,102,0.95)';
  ctx.beginPath(); ctx.arc(982, 138, 24, 0, Math.PI * 2); ctx.fill();
  // Atmospheric glow hugging the horizon.
  const hglow = ctx.createLinearGradient(0, 360, 0, 640);
  hglow.addColorStop(0, 'rgba(0,0,0,0)');
  hglow.addColorStop(1, 'rgba(255,170,90,0.20)');
  ctx.fillStyle = hglow;
  ctx.fillRect(0, 360, 1280, 280);
  // Terrain silhouette.
  ctx.fillStyle = '#1a1426';
  ctx.beginPath();
  ctx.moveTo(0, 800);
  ctx.lineTo(0, surface.hills[0]);
  surface.hills.forEach((h, i) => ctx.lineTo((i / 16) * 1280, h));
  ctx.lineTo(1280, 800);
  ctx.closePath(); ctx.fill();
  // Crystal spires standing on the far ridge.
  ctx.fillStyle = '#120c22';
  for (let i = 0; i < 7; i++) {
    const bx = 60 + srng() * 1180, bh = 40 + srng() * 90, bw = 13 + srng() * 16;
    const by = 585 + srng() * 30;
    ctx.beginPath();
    ctx.moveTo(bx - bw, by); ctx.lineTo(bx, by - bh); ctx.lineTo(bx + bw, by);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#241c33';
  ctx.beginPath();
  ctx.moveTo(0, 800);
  ctx.lineTo(0, 640);
  for (let i = 0; i <= 16; i++) ctx.lineTo((i / 16) * 1280, 640 + Math.sin(i * 1.3) * 18);
  ctx.lineTo(1280, 800);
  ctx.closePath(); ctx.fill();
  // Foreground ridge with glowing crystal clusters.
  ctx.fillStyle = '#0d0918';
  ctx.beginPath();
  ctx.moveTo(0, 800);
  ctx.lineTo(0, 748);
  for (let i = 0; i <= 12; i++) ctx.lineTo((i / 12) * 1280, 742 + Math.sin(i * 2.1 + 1) * 13);
  ctx.lineTo(1280, 800);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 6; i++) {
    const cx = 70 + srng() * 1140, cy = 742 + srng() * 34, cs = 6 + srng() * 9;
    const cc = nebCols[i % 4];
    ctx.fillStyle = `rgba(${cc},0.12)`;
    ctx.beginPath(); ctx.arc(cx, cy, cs * 2.0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = `rgba(${cc},0.9)`;
    for (const dx of [-cs, 0, cs * 0.8]) {
      ctx.beginPath();
      ctx.moveTo(cx + dx, cy - cs * (dx === 0 ? 1.7 : 1.1));
      ctx.lineTo(cx + dx + cs * 0.45, cy); ctx.lineTo(cx + dx - cs * 0.45, cy);
      ctx.closePath(); ctx.fill();
    }
  }
  // Drifting ember motes.
  ctx.fillStyle = 'rgba(255,170,90,0.55)';
  for (let i = 0; i < 26; i++) {
    const mx = (srng() * 1280 + t * (6 + srng() * 10)) % 1280;
    const my = 300 + srng() * 420 + Math.sin(t * 1.3 + i) * 9;
    ctx.beginPath(); ctx.arc(mx, my, 1.4 + srng() * 1.4, 0, Math.PI * 2); ctx.fill();
  }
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
