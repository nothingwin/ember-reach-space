// render/route.js — travel route arcs and destination markers on the galaxy map.
export function drawRouteArc(ctx, from, to, progress, color = '#ff7a2a') {
  const mx = (from.x + to.x) / 2;
  const my = Math.min(from.y, to.y) - 60;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = 0.85;
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 8]);
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.quadraticCurveTo(mx, my, to.x, to.y);
  ctx.stroke();
  ctx.setLineDash([]);
  // Moving beacon along the curve.
  const t = progress;
  const bx = (1 - t) * (1 - t) * from.x + 2 * (1 - t) * t * mx + t * t * to.x;
  const by = (1 - t) * (1 - t) * from.y + 2 * (1 - t) * t * my + t * t * to.y;
  ctx.fillStyle = '#ffd166';
  ctx.beginPath(); ctx.arc(bx, by, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
export function drawDestinationMarker(ctx, x, y, t) {
  const pulse = 3 + Math.sin(t * 4) * 2;
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y, 18 + pulse, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 26, y); ctx.lineTo(x - 18, y); ctx.moveTo(x + 18, y); ctx.lineTo(x + 26, y);
  ctx.moveTo(x, y - 26); ctx.lineTo(x, y - 18); ctx.moveTo(x, y + 18); ctx.lineTo(x, y + 26); ctx.stroke();
}
