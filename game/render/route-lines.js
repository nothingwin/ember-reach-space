// route-lines.js — dashed route from the Kestrel to her target with a
// fuel-cost tag, faint inter-system lanes, and the drift velocity vector.
import { SYSTEMS } from '../sim/galaxy-map-data.js';
import { txt, FONT_SM, FONT_XS } from './text-draw.js';
const LANES = [
  ['ember', 'vesper'], ['vesper', 'halcyon'], ['halcyon', 'cinder'], ['ember', 'thalassa'],
  ['thalassa', 'korrath'], ['korrath', 'fen'], ['fen', 'crown'], ['korrath', 'void'],
  ['vesper', 'korrath'], ['halcyon', 'fen'], ['cinder', 'crown'], ['thalassa', 'void'],
];
export function drawLanes(ctx) {
  ctx.strokeStyle = 'rgba(110,150,220,0.13)'; ctx.lineWidth = 1;
  ctx.setLineDash([3, 7]);
  for (const [a, b] of LANES) {
    const A = SYSTEMS.find((s) => s.id === a), B = SYSTEMS.find((s) => s.id === b);
    ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
  }
  ctx.setLineDash([]);
}
export function drawRoute(ctx, G, plan, t) {
  if (!plan) return;
  const p = plan.planet;
  ctx.strokeStyle = plan.feasible ? '#ffd76a' : '#ff5c5c';
  ctx.lineWidth = 1.8;
  ctx.setLineDash([8, 6]);
  ctx.lineDashOffset = -t * 26;
  ctx.beginPath(); ctx.moveTo(G.ship.x, G.ship.y); ctx.lineTo(p.x, p.y); ctx.stroke();
  ctx.setLineDash([]);
  // fuel cost tag near the midpoint, pushed off the line perpendicular
  const dx = p.x - G.ship.x, dy = p.y - G.ship.y, dl = Math.hypot(dx, dy) || 1;
  const mx = (G.ship.x + p.x) / 2 + (-dy / dl) * -30, my = (G.ship.y + p.y) / 2 + (dx / dl) * -30;
  const label = `FUEL ${plan.cost.toFixed(1)}${plan.viaRevealed ? ' · LANE -20%' : ''}`;
  ctx.font = FONT_SM;
  const w = ctx.measureText(label).width + 12;
  ctx.fillStyle = 'rgba(8,12,24,0.92)';
  ctx.strokeStyle = plan.feasible ? '#ffd76a' : '#ff5c5c';
  ctx.beginPath(); ctx.roundRect(mx - w / 2, my - 22, w, 17, 4); ctx.fill(); ctx.stroke();
  txt(ctx, label, mx, my - 9.5, FONT_SM, plan.feasible ? '#ffd76a' : '#ff8a8a', 'center');
  txt(ctx, `${Math.round(plan.distance)} LY · TANK ${Math.round(plan.fuel)}/${Math.round(plan.tank)}`, mx, my + 16, FONT_XS, '#9fc2ee', 'center');
}
export function drawDriftVector(ctx, G) {
  const s = G.ship;
  if (s.speed < 8) return;
  ctx.strokeStyle = 'rgba(125,255,206,0.75)'; ctx.lineWidth = 1.4;
  const ex = s.x + s.vx * 0.55, ey = s.y + s.vy * 0.55;
  ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.fillStyle = '#7dffce';
  ctx.beginPath(); ctx.arc(ex, ey, 2.2, 0, 7); ctx.fill();
  txt(ctx, 'DRIFT', ex + 5, ey - 4, FONT_XS, '#7dffce');
}
