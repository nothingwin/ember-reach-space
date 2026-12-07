// shipyard-screen.js — refit yard: big credits, the Kestrel rendered with
// her installed modules, six stat bars, and all 22 upgrades in 6 category
// columns with prices in credits (+ resource costs) and install state.
import { panel, bar, button } from '../render/panel-kit.js';
import { txt, FONT_SM, FONT_XS, FONT_H } from '../render/text-draw.js';
import { drawShip } from '../render/ship-painter.js';
import { UPGRADES, UPGRADE_CATEGORIES } from '../sim/upgrade-catalog.js';
import { fmt } from '../engine/utils.js';

const STAT_ROWS = [
  ['DRIVE', 'thrust', 260], ['SHIELD', 'armor', 0.75], ['CARGO', 'cargo', 66],
  ['SENSOR', 'scanRadius', 340], ['DRILL', 'drillYield', 2.7], ['TANK', 'tank', 250],
];
export function drawShipyardScreen(ctx, G) {
  ctx.fillStyle = 'rgba(3,5,12,0.85)'; ctx.fillRect(0, 0, 1024, 640);
  panel(ctx, 16, 52, 992, 540, 'KESTREL DOCK — SHIPYARD & REFIT', '#ffd76a');
  const ownedCount = UPGRADES.filter((u) => G.upgrades[u.id]).length;
  txt(ctx, 'All prices in credits; some modules also draw on cargo resources.', 996, 84, FONT_XS, '#8fa8c8', 'right');
  // ship render + stats (left column)
  ctx.fillStyle = 'rgba(10,18,36,0.8)'; ctx.strokeStyle = '#2c4470';
  ctx.beginPath(); ctx.roundRect(28, 92, 196, 120, 6); ctx.fill(); ctx.stroke();
  drawShip(ctx, 126, 152, -0.35, G, 3.2);
  txt(ctx, 'SV KESTREL — SURVEY FIT', 126, 202, FONT_XS, '#9fc2ee', 'center');
  let y = 236;
  for (const [label, key, max] of STAT_ROWS) {
    txt(ctx, label, 28, y, FONT_XS, '#8fa8c8');
    const v = G.stats[key];
    bar(ctx, 78, y - 8, 118, 9, Math.min(1, v / max), '#7fd4ff');
    txt(ctx, key === 'armor' ? `${Math.round(v * 100)}%` : `${Math.round(v)}`, 224, y, FONT_XS, '#eaf3ff', 'right');
    y += 20;
  }
  txt(ctx, `HULL ${Math.ceil(G.hull)}/${Math.round(G.stats.hullMax)} · FUEL ${Math.floor(G.ship.fuel)}/${Math.round(G.stats.tank)}`, 28, y + 6, FONT_XS, '#ffd76a');
  button(G, ctx, 'repair', 28, y + 16, 196, 26, 'REPAIR HULL (3 CR / %)', { font: FONT_XS });
  button(G, ctx, 'back-map', 28, y + 48, 196, 26, '← BACK', { font: FONT_XS });
  txt(ctx, `${fmt(G.credits)} CR`, 28, y + 116, 'bold 30px "Segoe UI", sans-serif', '#ffd76a');
  txt(ctx, `${ownedCount}/22 MODULES INSTALLED`, 28, y + 138, FONT_SM, '#b9d2f2');
  txt(ctx, 'Credits are earned from contracts,', 28, y + 158, FONT_XS, '#8fa8c8');
  txt(ctx, 'cargo sales and anomaly salvage.', 28, y + 171, FONT_XS, '#8fa8c8');
  // upgrade columns
  const colX = 240, colW = 124;
  UPGRADE_CATEGORIES.forEach((cat, ci) => {
    const x = colX + ci * (colW + 4);
    txt(ctx, cat.name, x + colW / 2, 108, 'bold 12px "Segoe UI", sans-serif', cat.color, 'center');
    ctx.fillStyle = cat.color; ctx.fillRect(x, 114, colW, 2);
    let cy = 122;
    for (const u of UPGRADES.filter((uu) => uu.cat === cat.id)) {
      const owned = !!G.upgrades[u.id];
      const resCost = Object.entries(u.res || {}).map(([k, v]) => `${v} ${k.toUpperCase()}`).join(' ');
      const afford = G.credits >= u.cost && Object.entries(u.res || {}).every(([k, v]) => (G.resources[k] || 0) >= v);
      ctx.fillStyle = owned ? 'rgba(24,58,38,0.85)' : 'rgba(14,24,46,0.9)';
      ctx.strokeStyle = owned ? '#3f7d55' : afford ? cat.color : '#33415e';
      ctx.beginPath(); ctx.roundRect(x, cy, colW, 102, 5); ctx.fill(); ctx.stroke();
      txt(ctx, u.name, x + 6, cy + 15, 'bold 10px "Segoe UI", sans-serif', owned ? '#7dff8a' : '#eaf3ff');
      txt(ctx, u.blurb, x + 6, cy + 29, FONT_XS, '#9fc2ee');
      txt(ctx, `${u.cost} CR`, x + 6, cy + 45, FONT_XS, '#ffd76a');
      if (resCost) txt(ctx, `+ ${resCost}`, x + 6, cy + 57, FONT_XS, '#ff9d5c');
      if (owned) txt(ctx, 'INSTALLED ✓', x + colW / 2, cy + 84, 'bold 10px "Segoe UI", sans-serif', '#7dff8a', 'center');
      else button(G, ctx, 'buy-upgrade', x + 8, cy + 66, colW - 16, 26, 'INSTALL', { font: FONT_XS, data: u.id, disabled: !afford });
      cy += 108;
    }
  });
  txt(ctx, 'Installed modules change the ship herself — watch her silhouette and stat bars grow.', 624, 622 - 34, FONT_XS, '#8fa8c8', 'center');
}
