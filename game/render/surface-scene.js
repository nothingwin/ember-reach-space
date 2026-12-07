// surface-scene.js — the landed scene: Kestrel on the ground, the rover,
// glowing harvest nodes, the drill beam, hazard visuals, and the side
// panel with cargo, upgrades and survey state.
import { drawSurfaceWorld, terrainY } from './surface-painter.js';
import { drawShip } from './ship-painter.js';
import { panel, bar, button } from './panel-kit.js';
import { txt, FONT, FONT_SM, FONT_XS, FONT_H } from './text-draw.js';
import { RESOURCES } from '../sim/resource-defs.js';
import { UPGRADES } from '../sim/upgrade-catalog.js';
import { cargoUsed } from '../sim/ship-stats.js';
import { hazardKindFor } from '../sim/hazard-sim.js';
import { fmt } from '../engine/utils.js';

export function drawSurfaceScene(ctx, G) {
  const S = G.surface, planet = S.planet, t = G.time;
  drawSurfaceWorld(ctx, G);
  // hazard warning visual
  if (S.stormWarn && S.storm > 0) {
    ctx.fillStyle = `rgba(255,60,40,${0.10 + 0.06 * Math.sin(t * 9)})`;
    ctx.fillRect(0, 46, 772, 60);
    txt(ctx, `⚠ ${hazardKindFor(planet.type).name} IN ${Math.ceil(S.storm)}s — SHIELD THE HULL`, 386, 82, 'bold 14px "Segoe UI", sans-serif', '#ffb0a0', 'center');
  }
  // landed Kestrel
  const shipY = terrainY(planet, 96);
  drawShip(ctx, 96, shipY - 14, -0.06, G, 1.9);
  txt(ctx, 'KESTREL — LANDED', 96, shipY + 16, FONT_XS, '#eaf3ff', 'center');
  // harvest nodes
  for (const n of S.nodes) {
    const y = terrainY(planet, n.x) - 12;
    const def = RESOURCES.find((r) => r.id === n.res);
    if (n.done) { ctx.fillStyle = 'rgba(120,130,150,0.5)'; ctx.fillRect(n.x - 3, y - 3, 6, 6); continue; }
    const pulse = 1 + Math.sin(t * 3 + n.bob) * 0.25;
    ctx.save(); ctx.translate(n.x, y); ctx.scale(pulse, pulse);
    ctx.shadowColor = def.color; ctx.shadowBlur = 12;
    ctx.fillStyle = def.color;
    ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(6, 0); ctx.lineTo(0, 8); ctx.lineTo(-6, 0); ctx.closePath(); ctx.fill();
    ctx.restore();
    txt(ctx, `${def.glyph} ${n.amount - n.taken}`, n.x, y - 14, FONT_XS, def.color, 'center');
  }
  // rover
  const rx = S.roverX, ry = terrainY(planet, rx);
  ctx.fillStyle = '#c8d4e6'; ctx.fillRect(rx - 14, ry - 16, 28, 9);
  ctx.fillStyle = '#31435f'; ctx.fillRect(rx - 9, ry - 22, 13, 7);
  ctx.fillStyle = '#7fd4ff'; ctx.fillRect(rx + 0, ry - 20, 3, 3);
  ctx.fillStyle = '#141a26';
  ctx.beginPath(); ctx.arc(rx - 9, ry - 5, 5, 0, 7); ctx.arc(rx + 9, ry - 5, 5, 0, 7); ctx.fill();
  ctx.strokeStyle = '#8fa8c8'; ctx.beginPath(); ctx.arc(rx - 9, ry - 5, 5, 0, 7); ctx.arc(rx + 9, ry - 5, 5, 0, 7); ctx.stroke();
  txt(ctx, 'ROVER-1', rx, ry + 14, FONT_XS, '#c8dcf5', 'center');
  // drill beam + progress
  if (S.drillNode) {
    const n = S.drillNode, y = terrainY(planet, n.x) - 12;
    ctx.strokeStyle = '#ffb347'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(rx + 8, ry - 14); ctx.lineTo(n.x, y); ctx.stroke();
    ctx.strokeStyle = '#ffd76a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(n.x, y, 13, -Math.PI / 2, -Math.PI / 2 + S.drill * Math.PI * 2); ctx.stroke();
  }
  drawSurfacePanel(ctx, G);
}
function drawSurfacePanel(ctx, G) {
  const S = G.surface, planet = S.planet;
  panel(ctx, 780, 52, 236, 540, `${planet.name.toUpperCase()} — SURFACE`, '#6ea8ff');
  txt(ctx, `SURVEY ${G.surveyed[planet.id] || 0}% · HAZARD ${planet.hazard}`, 790, 88, FONT_SM, '#ffd76a');
  txt(ctx, `WINDOW ${Math.max(0, Math.ceil(S.timeLeft))}s`, 790, 106, FONT_SM, '#eaf3ff');
  bar(ctx, 790, 112, 216, 7, Math.max(0, S.timeLeft / 75), '#7fd4ff');
  const hz = hazardKindFor(planet.type);
  txt(ctx, `NEXT HAZARD: ${hz.name}`, 790, 138, FONT_XS, hz.color);
  bar(ctx, 790, 144, 216, 6, Math.max(0, S.storm / 13), hz.color);
  txt(ctx, 'CARGO HOLD', 790, 172, FONT_H, '#eaf3ff');
  txt(ctx, `${cargoUsed(G)} / ${G.stats.cargo}`, 1006, 172, FONT_SM, '#ffd76a', 'right');
  let y = 182;
  for (const r of RESOURCES) {
    ctx.fillStyle = r.color; ctx.fillRect(790, y - 8, 8, 8);
    txt(ctx, r.name, 804, y, FONT_SM, '#dbe9ff');
    txt(ctx, `${G.resources[r.id]}`, 1006, y, FONT_SM, '#ffffff', 'right');
    y += 17;
  }
  txt(ctx, `CR ${fmt(G.credits)} · FUEL ${Math.floor(G.ship.fuel)} · HULL ${Math.ceil(G.hull)}%`, 790, y + 4, FONT_SM, '#ffd76a');
  y += 26;
  txt(ctx, 'INSTALLED MODULES', 790, y, FONT_H, '#eaf3ff'); y += 8;
  const owned = UPGRADES.filter((u) => G.upgrades[u.id]);
  if (!owned.length) txt(ctx, '(none — visit a shipyard)', 790, y + 12, FONT_SM, '#8fa8c8');
  for (const u of owned.slice(0, 8)) { y += 14; txt(ctx, `▸ ${u.name}`, 790, y, FONT_XS, '#b9d2f2'); }
  if (owned.length > 8) { y += 14; txt(ctx, `…and ${owned.length - 8} more`, 790, y, FONT_XS, '#8fa8c8'); }
  button(G, ctx, 'sell-all', 790, 500, 102, 30, 'SELL ALL');
  button(G, ctx, 'refine', 904, 500, 102, 30, 'REFINE HE3→FUEL', { font: FONT_XS });
  button(G, ctx, 'leave-surface', 790, 540, 216, 34, 'LIFT OFF — RETURN TO ORBIT', { color: '#7a4a1f', edge: '#ffb347' });
  txt(ctx, 'A/D or ←/→ drive · hold E to drill', 898, 606, FONT_XS, '#8fa8c8', 'center');
}
