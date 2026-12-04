// render/hud.js — canvas HUD extras: fuel/hull bars and route line on the map.
import { bar, text } from './canvas.js';
import { systemById } from '../content/systems.js';
export function drawMapHud(ctx, wallet, exp, galaxy) {
  // Top-left cluster, stacked below the DOM HUD (the discovery log covers the bottom-left).
  const sysName = systemById(galaxy.ship.system)?.name || galaxy.ship.system.toUpperCase();
  text(ctx, 'KESTREL — ' + sysName, 24, 92, { size: 13, color: '#9aa8c7', bold: true });
  bar(ctx, 24, 104, 170, 8, wallet.fuel / wallet.fuelMax, '#ff7a2a');
  text(ctx, 'FUEL', 200, 108, { size: 11, color: '#ffb37a' });
  bar(ctx, 24, 120, 170, 8, wallet.hull / wallet.hullMax, '#7dff9e');
  text(ctx, 'HULL', 200, 124, { size: 11, color: '#7dff9e' });
  text(ctx, 'SOL ' + exp.day + '  ·  SCORE ' + exp.score, 1256, 100, { size: 13, color: '#e8eefc', align: 'right', bold: true });
}
export function drawRoute(ctx, from, to, progress) {
  if (!from || !to) return;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,122,42,0.8)';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 8]);
  ctx.beginPath(); ctx.moveTo(from.x, from.y); ctx.lineTo(to.x, to.y); ctx.stroke();
  ctx.setLineDash([]);
  const x = from.x + (to.x - from.x) * progress;
  const y = from.y + (to.y - from.y) * progress;
  ctx.fillStyle = '#ffd166';
  ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
export function drawSystemLabel(ctx, s, mapped) {
  ctx.font = '700 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = s.color;
  ctx.fillText(s.name, s.x, s.y - 44);
  ctx.font = '11px sans-serif';
  ctx.fillStyle = mapped ? '#7dff9e' : '#9aa8c7';
  ctx.fillText((mapped ? '✓ MAPPED · ' : '') + s.star.toUpperCase(), s.x, s.y - 28);
}
