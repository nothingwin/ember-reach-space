// discovery-log-panel.js — the map's right panel: the dated discovery log.
// Six-plus named entries are visible at once; the newest discovery is first.
import { panel } from '../render/panel-kit.js';
import { txt, FONT_XS } from '../render/text-draw.js';
import { wrapText } from '../engine/utils.js';

export function drawDiscoveryLogPanel(ctx, G) {
  panel(ctx, 800, 54, 216, 330, 'DISCOVERY LOG', '#7dffce');
  txt(ctx, `${G.discoveries.length} discoveries`, 1008, 71, FONT_XS, '#8fa8c8', 'right');
  let y = 76;
  for (const e of G.log.entries.slice(0, 7)) {
    txt(ctx, `SOL ${e.day} · ${e.tag}`, 808, y + 10, 'bold 10px "Segoe UI", sans-serif', '#7dffce');
    const lines = wrapText(ctx, e.text, 198).slice(0, 2);
    lines.forEach((line, i) => txt(ctx, line, 808, y + 23 + i * 12, FONT_XS, '#c8dcf5'));
    y += 26 + lines.length * 12 + 6;
    if (y > 356) break;
  }
  if (!G.log.entries.length) txt(ctx, 'Nothing logged yet. Fly, scan, discover.', 800, 96, FONT_XS, '#8fa8c8');
}
