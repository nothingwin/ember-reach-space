// scan-fx.js — the resonance pulse: an expanding double ring from the
// Kestrel with a fading echo, plus the persistent ping on revealed sites.
import { txt, FONT_XS } from './text-draw.js';
export function drawScanPulse(ctx, G) {
  if (!G.scan.active) return;
  const { x, y } = G.ship;
  const R = G.scan.radius, max = G.stats.scanRadius;
  const a = 1 - R / max;
  ctx.strokeStyle = `rgba(199,146,255,${0.85 * a + 0.15})`;
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.stroke();
  ctx.strokeStyle = `rgba(139,233,255,${0.5 * a})`;
  ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(x, y, R * 0.82, 0, 7); ctx.stroke();
  ctx.fillStyle = `rgba(199,146,255,${0.05 * a})`;
  ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill();
}
export function drawRevealedPing(ctx, x, y, t, color = '#c792ff') {
  const r = 4 + Math.sin(t * 3.4) * 1.4;
  ctx.strokeStyle = color; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(x, y, r + 4, 0, 7); ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(x, y - 4); ctx.lineTo(x + 4, y); ctx.lineTo(x, y + 4); ctx.lineTo(x - 4, y); ctx.closePath(); ctx.fill();
}
