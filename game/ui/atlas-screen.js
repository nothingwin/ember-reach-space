// atlas-screen.js — the star atlas / codex: a 3x3 grid of the nine
// systems with chart %, and every site listed as charted, known or
// still hidden. This is the long-term map the whole survey builds.
import { panel, bar, button } from '../render/panel-kit.js';
import { txt, FONT_SM, FONT_XS } from '../render/text-draw.js';
import { SYSTEMS } from '../sim/galaxy-map-data.js';
import { planetsInSystem } from '../sim/planet-catalog.js';
import { systemChartPct, siteKnown, atlasTotals } from '../sim/star-atlas.js';

export function drawAtlasScreen(ctx, G) {
  ctx.fillStyle = 'rgba(3,5,12,0.85)'; ctx.fillRect(0, 0, 1024, 640);
  const tot = atlasTotals(G);
  panel(ctx, 22, 52, 980, 540, `STAR ATLAS — THE EMBER REACH · ${tot.charted}/9 SYSTEMS CHARTED · ${tot.known}/20 SITES KNOWN`, '#7dffce');
  const cw = 318, ch = 158;
  SYSTEMS.forEach((s, i) => {
    const x = 34 + (i % 3) * (cw + 8), y = 84 + Math.floor(i / 3) * (ch + 8);
    const pct = systemChartPct(G, s.id);
    ctx.fillStyle = 'rgba(12,20,40,0.85)';
    ctx.strokeStyle = G.chartedSystems[s.id] ? '#7dffce' : s.color;
    ctx.beginPath(); ctx.roundRect(x, y, cw, ch, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = s.color; ctx.beginPath(); ctx.arc(x + 16, y + 18, 5, 0, 7); ctx.fill();
    txt(ctx, s.name, x + 28, y + 23, 'bold 13px "Segoe UI", sans-serif', '#eaf3ff');
    txt(ctx, `${pct}%`, x + cw - 10, y + 23, 'bold 13px "Segoe UI", sans-serif', pct >= 100 ? '#7dffce' : '#ffd76a', 'right');
    bar(ctx, x + 10, y + 32, cw - 20, 6, pct / 100, s.color);
    txt(ctx, s.lore, x + 10, y + 54, FONT_XS, '#8fa8c8');
    let ly = y + 74;
    for (const p of planetsInSystem(s.id)) {
      const known = siteKnown(G, p) || G.visited[p.id];
      const label = known ? `${p.name} — ${p.type} · survey ${G.surveyed[p.id] || 0}%${G.visited[p.id] ? ' · visited' : ''}` : '??? — uncharted (resonance scan may reveal)';
      txt(ctx, known ? '●' : '○', x + 12, ly, FONT_XS, known ? '#7dffce' : '#5f7699');
      txt(ctx, label, x + 24, ly, FONT_XS, known ? '#c8dcf5' : '#5f7699');
      ly += 15;
    }
    if (G.chartedSystems[s.id]) txt(ctx, 'FULLY CHARTED ✓', x + cw - 10, y + ch - 10, FONT_XS, '#7dffce', 'right');
  });
  button(G, ctx, 'back-map', 412, 600, 200, 32, '← BACK');
}
