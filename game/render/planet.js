// render/planet.js — draws planets with banding, craters and glow.
import { mulberry32 } from '../engine/rng.js';
import { hashString } from '../engine/utils.js';
export function drawPlanet(ctx, p, t, opts = {}) {
  const { selected = false, visited = false, label = true } = opts;
  const g = ctx.createRadialGradient(p.x - p.r * 0.35, p.y - p.r * 0.35, p.r * 0.1, p.x, p.y, p.r * 1.6);
  g.addColorStop(0, p.color + '55');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 1.6, 0, Math.PI * 2); ctx.fill();
  const body = ctx.createRadialGradient(p.x - p.r * 0.4, p.y - p.r * 0.4, p.r * 0.1, p.x, p.y, p.r);
  body.addColorStop(0, lighten(p.color));
  body.addColorStop(0.55, p.color);
  body.addColorStop(1, darken(p.color));
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
  // Bands and craters, deterministic per planet.
  const rng = mulberry32(hashString(p.id));
  ctx.save();
  ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.clip();
  ctx.globalAlpha = 0.25;
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 ? '#ffffff' : '#000000';
    const y = p.y - p.r + (i + 0.5) * (p.r * 2 / 4) + (rng() - 0.5) * 6;
    ctx.fillRect(p.x - p.r, y, p.r * 2, 3 + rng() * 5);
  }
  ctx.globalAlpha = 0.35;
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(p.x + (rng() - 0.5) * p.r * 1.4, p.y + (rng() - 0.5) * p.r * 1.4, 2 + rng() * 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  // Terminator shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath(); ctx.arc(p.x + p.r * 0.25, p.y + p.r * 0.2, p.r * 0.85, 0, Math.PI * 2); ctx.fill();
  if (visited) {
    ctx.strokeStyle = '#7dff9e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r + 4, 0, Math.PI * 2); ctx.stroke();
  }
  if (selected) {
    const pulse = 3 + Math.sin(t * 4) * 2;
    ctx.strokeStyle = '#ff7a2a'; ctx.lineWidth = 2.5;
    ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r + 8 + pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
  if (label) {
    ctx.font = '700 12px sans-serif';
    ctx.fillStyle = '#e8eefc';
    ctx.textAlign = 'center';
    ctx.fillText(p.name, p.x, p.y + p.r + 16);
    ctx.font = '11px sans-serif';
    ctx.fillStyle = '#9aa8c7';
    ctx.fillText(p.kind, p.x, p.y + p.r + 30);
  }
}
function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
function lighten(hex) {
  const [r, g, b] = hexToRgb(hex);
  return `rgb(${Math.min(255, r + 70)},${Math.min(255, g + 70)},${Math.min(255, b + 70)})`;
}
function darken(hex) {
  const [r, g, b] = hexToRgb(hex);
  return `rgb(${Math.floor(r * 0.45)},${Math.floor(g * 0.45)},${Math.floor(b * 0.45)})`;
}
