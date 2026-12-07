// galaxy-scene.js — draws the whole galaxy map frame: nebula, starfield,
// lanes, system stars, planets with names, anomaly markers, route, scan
// pulse, the Kestrel with her drift vector, and particles.
import { SYSTEMS } from '../sim/galaxy-map-data.js';
import { PLANETS } from '../sim/planet-catalog.js';
import { drawNebula } from './nebula.js';
import { drawStarfield } from './starfield.js';
import { drawPlanet } from './planet-painter.js';
import { drawShip } from './ship-painter.js';
import { drawLanes, drawRoute, drawDriftVector } from './route-lines.js';
import { drawScanPulse, drawRevealedPing } from './scan-fx.js';
import { txt, FONT_XS, FONT_SM } from './text-draw.js';

export function drawGalaxyScene(ctx, G, plan) {
  const t = G.time;
  const bg = ctx.createLinearGradient(0, 0, 0, 640);
  bg.addColorStop(0, '#060a18'); bg.addColorStop(0.6, '#05070f'); bg.addColorStop(1, '#03040a');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 1024, 640);
  const cam = G.camera.offset(t);
  ctx.save(); ctx.translate(-cam.x, -cam.y);
  drawNebula(ctx);
  drawStarfield(ctx, t, cam.x, cam.y);
  drawLanes(ctx);
  // system stars (names are drawn after the planets so they always read)
  for (const s of SYSTEMS) {
    const pulse = 5 + Math.sin(t * 1.7 + s.x) * 1.2;
    const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 26);
    g.addColorStop(0, s.color); g.addColorStop(0.25, s.color + '88'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(s.x, s.y, 26, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(s.x, s.y, 2.6, 0, 7); ctx.fill();
    ctx.fillStyle = s.color; ctx.beginPath(); ctx.arc(s.x, s.y, pulse * 0.5, 0, 7); ctx.fill();
  }
  // planets
  for (const p of PLANETS) {
    const known = !p.hidden || G.revealed[p.id];
    if (!known) continue;
    if (p.hidden && G.revealed[p.id]) drawRevealedPing(ctx, p.x, p.y - p.r - 8, t);
    drawPlanet(ctx, p, t);
    const isTarget = G.target === p.id;
    if (isTarget) {
      ctx.strokeStyle = '#ffd76a'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r + 6 + Math.sin(t * 4) * 1.5, 0, 7); ctx.stroke();
    }
    if (G.visited[p.id]) { ctx.fillStyle = '#7dffce'; ctx.beginPath(); ctx.arc(p.x + p.r * 0.7, p.y - p.r * 0.7, 2.4, 0, 7); ctx.fill(); }
    txt(ctx, p.name, p.x, p.y + p.r + 11, FONT_XS, isTarget ? '#ffd76a' : '#c8dcf5', 'center');
  }
  // anomaly markers
  for (const a of G.anomalyMarkers) {
    if (a.consumed || !a.revealed) continue;
    drawRevealedPing(ctx, a.x, a.y, t + 2, a.def.color);
    txt(ctx, a.def.name, a.x, a.y + 16, FONT_XS, a.def.color, 'center');
  }
  drawScanPulse(ctx, G);
  drawRoute(ctx, G, plan, t);
  drawDriftVector(ctx, G);
  // system names last (before the ship), haloed on all four sides so they
  // read over planets, route lines and the scan ring alike
  for (const s of SYSTEMS) {
    const charted = G.chartedSystems[s.id];
    ctx.font = 'bold 11px "Segoe UI", sans-serif'; ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(2,4,10,0.9)';
    for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) ctx.fillText(s.name, s.x + ox, s.y - 30 + oy);
    ctx.fillStyle = charted ? '#7dffce' : s.color;
    ctx.fillText(s.name, s.x, s.y - 30);
    txt(ctx, charted ? 'CHARTED ✓' : `HAZARD ${s.hazard} · WEALTH ${s.wealth}`, s.x, s.y + 40, FONT_XS, charted ? '#7dffce' : '#8fa8c8', 'center');
  }
  drawShip(ctx, G.ship.x, G.ship.y, G.ship.angle, G);
  txt(ctx, 'KESTREL', G.ship.x, G.ship.y + 26, FONT_XS, '#eaf3ff', 'center');
  G.fx.draw(ctx);
  ctx.restore();
  if (G.scanBanner > 0) {
    const w = 470;
    ctx.fillStyle = 'rgba(24,10,44,0.92)'; ctx.strokeStyle = '#c792ff'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(512 - w / 2, 54, w, 30, 6); ctx.fill(); ctx.stroke();
    txt(ctx, 'RESONANCE SIGNATURE — UNCHARTED SITE REVEALED', 512, 73, 'bold 13px "Segoe UI", sans-serif', '#e6ccff', 'center');
  }
}
