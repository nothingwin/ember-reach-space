// briefing-screen.js — orbit briefing for the planet under the Kestrel:
// big procedural portrait, yields, hazard, survey state, and the actions
// (land, dock/shipyard at stations, refuel, refine, sell).
import { panel, button } from '../render/panel-kit.js';
import { txt, FONT, FONT_SM, FONT_XS, FONT_H } from '../render/text-draw.js';
import { drawPlanet } from '../render/planet-painter.js';
import { systemById } from '../sim/galaxy-map-data.js';
import { RESOURCES } from '../sim/resource-defs.js';
import { hazardKindFor } from '../sim/hazard-sim.js';
import { fmt } from '../engine/utils.js';

export function drawBriefingScreen(ctx, G) {
  const p = G.briefingPlanet; if (!p) return;
  ctx.fillStyle = 'rgba(3,5,12,0.66)'; ctx.fillRect(0, 0, 1024, 640);
  panel(ctx, 172, 66, 680, 500, `ORBIT BRIEFING — ${p.name.toUpperCase()}`, '#6ea8ff');
  const portrait = { ...p, x: 300, y: 240, r: 86 };
  drawPlanet(ctx, portrait, G.time, 1);
  const sys = systemById(p.system);
  txt(ctx, p.name, 420, 130, 'bold 24px "Segoe UI", sans-serif', '#eaf3ff');
  txt(ctx, `${sys.name} · ${p.type.toUpperCase()} · HAZARD ${p.hazard}/10`, 420, 154, FONT, '#ffd76a');
  txt(ctx, `Survey progress: ${G.surveyed[p.id] || 0}% · ${G.visited[p.id] ? 'visited' : 'first approach'}`, 420, 176, FONT_SM, '#b9d2f2');
  // description wrapped
  const words = p.desc.split(' '); let line = '', ly = 204;
  for (const w of words) { if ((line + ' ' + w).length > 62) { txt(ctx, line, 420, ly, FONT, '#dbe9ff'); line = w; ly += 18; } else line = line ? line + ' ' + w : w; }
  txt(ctx, line, 420, ly, FONT, '#dbe9ff');
  txt(ctx, 'SURFACE YIELDS', 420, ly + 30, FONT_H, '#eaf3ff');
  let yy = ly + 52;
  for (const [res, amt] of Object.entries(p.yields)) {
    const def = RESOURCES.find((r) => r.id === res);
    ctx.fillStyle = def.color; ctx.fillRect(420, yy - 9, 9, 9);
    txt(ctx, `${def.name} — rich veins (~${amt} per node field)`, 436, yy, FONT_SM, '#dbe9ff');
    yy += 18;
  }
  txt(ctx, `Surface hazard: ${hazardKindFor(p.type).name}`, 420, yy + 8, FONT_SM, '#ff9d5c');
  txt(ctx, `Aboard: CR ${fmt(G.credits)} · FUEL ${Math.floor(G.ship.fuel)}/${Math.round(G.stats.tank)} · HULL ${Math.ceil(G.hull)}% · HE-3 ${G.resources.helium}`, 420, 516, FONT_SM, '#ffd76a');
  const isStation = p.type === 'station';
  button(G, ctx, 'land', 196, 420, 200, 40, isStation ? 'DOCK & BOARD' : 'LAND & SURVEY  [E]', { edge: '#7dff8a', color: '#1d4d2a' });
  if (isStation) button(G, ctx, 'open-shipyard', 196, 468, 200, 34, 'OPEN SHIPYARD  [Y]', { edge: '#ffd76a' });
  button(G, ctx, 'buy-fuel', 420, 420, 150, 34, 'BUY FUEL +40 (80 CR)', { font: FONT_XS });
  button(G, ctx, 'refine', 582, 420, 150, 34, 'REFINE HE-3 → FUEL', { font: FONT_XS });
  button(G, ctx, 'sell-all', 420, 462, 150, 34, 'SELL ALL CARGO', { font: FONT_XS });
  button(G, ctx, 'back-map', 582, 462, 150, 34, 'RETURN TO MAP', { font: FONT_XS });
  txt(ctx, isStation ? 'Stations refit the ship and pay the best prices.' : 'Landing opens a 75-second survey window. Hazards strike without mercy — shields help.', 512, 548, FONT_XS, '#8fa8c8', 'center');
}
