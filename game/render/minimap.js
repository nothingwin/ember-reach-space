// render/minimap.js — tiny galaxy minimap drawn on the surface screen.
import { panel, text } from './canvas.js';
export function drawMinimap(ctx, galaxy, x = 1080, y = 60, w = 176, h = 130) {
  panel(ctx, x, y, w, h);
  text(ctx, 'REACH MAP', x + 10, y + 14, { size: 11, color: '#6ee7ff', bold: true });
  for (const s of galaxy.systems) {
    const px = x + 12 + (s.x / 1280) * (w - 24);
    const py = y + 26 + (s.y / 800) * (h - 40);
    ctx.fillStyle = s.mapped ? '#7dff9e' : s.color;
    ctx.beginPath(); ctx.arc(px, py, s.mapped ? 4 : 3, 0, Math.PI * 2); ctx.fill();
  }
  const ship = galaxy.ship;
  const sx = x + 12 + (ship.x / 1280) * (w - 24);
  const sy = y + 26 + (ship.y / 800) * (h - 40);
  ctx.fillStyle = '#ffd166';
  ctx.beginPath(); ctx.arc(sx, sy, 4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#ffd166';
  ctx.beginPath(); ctx.arc(sx, sy, 7, 0, Math.PI * 2); ctx.stroke();
}
