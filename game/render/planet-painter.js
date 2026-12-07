// planet-painter.js — procedural portraits for every site type. Each
// planet's look is seeded by its id, so Cindervale always burns the same
// way and Glassmere always grows the same crystals.
import { makeRng } from '../engine/rng.js';
function seedOf(id) { let h = 7; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; }
const BASE = {
  lava: ['#3a1408', '#66200c'], ice: ['#bfe6f7', '#7fb8d9'], ocean: ['#0d4d8f', '#082f5e'],
  desert: ['#d9a75c', '#a8793a'], crystal: ['#1b2340', '#0c1024'], jungle: ['#1e6b34', '#0d4020'],
  living: ['#0f4d4a', '#082e35'], gasgiant: ['#c98d5f', '#8f5a34'], asteroid: ['#6b6f78', '#43464e'],
  station: ['#2a3242', '#171d29'],
};
export function drawPlanet(ctx, p, t, scale = 1) {
  const rng = makeRng(seedOf(p.id));
  const r = p.r * scale;
  const [c1, c2] = BASE[p.type] || BASE.desert;
  ctx.save(); ctx.translate(p.x, p.y);
  if (p.type === 'asteroid') {
    ctx.fillStyle = c1; ctx.strokeStyle = '#23252b';
    ctx.beginPath();
    for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283, rr = r * (0.7 + rng.next() * 0.45); const x = Math.cos(a) * rr, y = Math.sin(a) * rr; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(rng.range(-r / 2, r / 2), rng.range(-r / 2, r / 2), rng.range(2, 4.5), 0, 7); ctx.fill(); }
    ctx.restore(); return;
  }
  if (p.type === 'station') {
    ctx.strokeStyle = '#9fb6d9'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
    ctx.strokeStyle = 'rgba(159,182,217,0.6)'; ctx.lineWidth = 1.4;
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + t * 0.15; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke(); }
    ctx.fillStyle = '#ffd76a'; ctx.beginPath(); ctx.arc(0, 0, 3.6, 0, 7); ctx.fill();
    ctx.fillStyle = '#7fd4ff';
    for (let i = 0; i < 6; i++) { const a = rng.range(0, 6.28); ctx.fillRect(Math.cos(a) * r - 1, Math.sin(a) * r - 1, 2, 2); }
    ctx.restore(); return;
  }
  const g = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.15, 0, 0, r);
  g.addColorStop(0, c1); g.addColorStop(1, c2);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.clip();
  if (p.type === 'lava') {
    ctx.strokeStyle = '#ffb347'; ctx.lineWidth = 1.6; ctx.shadowColor = '#ff7a59'; ctx.shadowBlur = 6;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath(); let x = rng.range(-r, r), y = rng.range(-r, r); ctx.moveTo(x, y);
      for (let j = 0; j < 3; j++) { x += rng.range(-r / 2, r / 2); y += rng.range(-6, 10); ctx.lineTo(x, y); }
      ctx.stroke();
    }
    ctx.shadowBlur = 0;
  } else if (p.type === 'ice') {
    ctx.strokeStyle = 'rgba(20,60,90,0.55)'; ctx.lineWidth = 1.2;
    for (let i = 0; i < 7; i++) { ctx.beginPath(); let x = rng.range(-r, 0), y = rng.range(-r, r); ctx.moveTo(x, y); ctx.lineTo(x + rng.range(6, r), y + rng.range(-8, 8)); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.arc(-r * 0.3, -r * 0.35, r * 0.4, 0, 7); ctx.fill();
  } else if (p.type === 'ocean') {
    ctx.strokeStyle = 'rgba(160,220,255,0.5)'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(rng.range(-r, r), rng.range(-r, r), rng.range(4, 10), 0.4, 2.4); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.arc(-r * 0.32, -r * 0.38, r * 0.3, 0, 7); ctx.fill();
  } else if (p.type === 'desert') {
    ctx.strokeStyle = 'rgba(120,80,30,0.5)'; ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) { const y = -r + (i + 1) * (r / 3); ctx.beginPath(); ctx.moveTo(-r, y); ctx.quadraticCurveTo(0, y + rng.range(-5, 5), r, y); ctx.stroke(); }
  } else if (p.type === 'crystal') {
    for (let i = 0; i < 8; i++) {
      const a = rng.range(0, 6.28), d = rng.range(0, r * 0.6), h = rng.range(5, 12);
      const x = Math.cos(a) * d, y = Math.sin(a) * d;
      ctx.fillStyle = i % 2 ? '#8be9ff' : '#c792ff';
      ctx.beginPath(); ctx.moveTo(x - 2.4, y + 2); ctx.lineTo(x, y - h); ctx.lineTo(x + 2.4, y + 2); ctx.closePath(); ctx.fill();
    }
  } else if (p.type === 'jungle') {
    for (let i = 0; i < 10; i++) { ctx.fillStyle = `rgba(${40 + rng.int(0, 40)},${140 + rng.int(0, 60)},60,0.5)`; ctx.beginPath(); ctx.arc(rng.range(-r, r), rng.range(-r, r), rng.range(3, 7), 0, 7); ctx.fill(); }
  } else if (p.type === 'living') {
    const pulse = 0.6 + 0.4 * Math.sin(t * 2 + seedOf(p.id) % 6);
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = i % 2 ? `rgba(125,255,206,${0.5 * pulse})` : `rgba(255,106,213,${0.45 * pulse})`;
      ctx.beginPath(); ctx.arc(rng.range(-r * 0.8, r * 0.8), rng.range(-r * 0.8, r * 0.8), rng.range(1.6, 3.6), 0, 7); ctx.fill();
    }
  } else if (p.type === 'gasgiant') {
    const bands = ['#e0aa72', '#b57e4c', '#e8c08a', '#a06a3c', '#dc9f66'];
    for (let i = 0; i < 5; i++) { ctx.fillStyle = bands[i]; ctx.fillRect(-r, -r + i * (2 * r / 5), 2 * r, 2 * r / 5); }
    ctx.fillStyle = 'rgba(255,120,60,0.65)'; ctx.beginPath(); ctx.ellipse(r * 0.3, r * 0.25, r * 0.28, r * 0.13, 0, 0, 7); ctx.fill();
  }
  // terminator shading
  const sh = ctx.createLinearGradient(-r, 0, r, 0);
  sh.addColorStop(0, 'rgba(255,255,255,0.10)'); sh.addColorStop(0.55, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,10,0.42)');
  ctx.fillStyle = sh; ctx.fillRect(-r, -r, 2 * r, 2 * r);
  ctx.restore();
  if (p.type === 'gasgiant') {
    ctx.strokeStyle = 'rgba(232,192,138,0.85)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.5, r * 0.42, -0.32, 0, 7); ctx.stroke();
    ctx.strokeStyle = 'rgba(232,192,138,0.4)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.72, r * 0.5, -0.32, 0, 7); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(180,210,255,0.35)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
  ctx.restore();
}
