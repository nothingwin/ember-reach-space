// render/ship.js — draws the Kestrel survey ship with thrust flame and shield ring.
export function drawShip(ctx, x, y, angle, opts = {}) {
  const { scale = 1, thrust = 0, shield = false, color = '#ffb37a' } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle + Math.PI / 2);
  ctx.scale(scale, scale);
  if (thrust > 0) {
    const len = 14 + thrust * 22 + Math.random() * 6;
    const g = ctx.createLinearGradient(0, 10, 0, 10 + len);
    g.addColorStop(0, '#ffd166');
    g.addColorStop(0.5, '#ff7a2a');
    g.addColorStop(1, 'rgba(255,77,94,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-5, 10); ctx.lineTo(0, 10 + len); ctx.lineTo(5, 10); ctx.closePath();
    ctx.fill();
  }
  // Hull: dart silhouette.
  ctx.fillStyle = '#dfe6f5';
  ctx.beginPath();
  ctx.moveTo(0, -20); ctx.lineTo(13, 12); ctx.lineTo(6, 8); ctx.lineTo(0, 12); ctx.lineTo(-6, 8); ctx.lineTo(-13, 12);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ff7a2a';
  ctx.beginPath();
  ctx.moveTo(0, -20); ctx.lineTo(5, 4); ctx.lineTo(-5, 4); ctx.closePath(); ctx.fill();
  // Cockpit.
  ctx.fillStyle = '#6ee7ff';
  ctx.beginPath(); ctx.arc(0, -6, 3.5, 0, Math.PI * 2); ctx.fill();
  // Wing lights.
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(-11, 9, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(11, 9, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  if (shield) {
    ctx.beginPath();
    ctx.arc(x, y, 30 * scale, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(110,231,255,0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}
export function drawShipIcon(ctx, x, y, scale = 1) {
  drawShip(ctx, x, y, -Math.PI / 2, { scale });
}
