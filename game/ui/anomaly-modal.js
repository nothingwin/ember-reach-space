// anomaly-modal.js — the anomaly choice event: what was found, the
// fiction of it, and 2-3 risk/reward choices with their odds shown.
import { panel, button } from '../render/panel-kit.js';
import { txt, FONT, FONT_SM, FONT_XS } from '../render/text-draw.js';
import { wrapText } from '../engine/utils.js';

export function drawAnomalyModal(ctx, G) {
  const m = G.anomalyOpen; if (!m) return;
  const def = m.def;
  ctx.fillStyle = 'rgba(2,3,8,0.62)'; ctx.fillRect(0, 0, 1024, 640);
  panel(ctx, 262, 130, 500, 380, `ANOMALY — ${def.name}`, def.color);
  txt(ctx, `Detected in ${m.systemName} · SOL ${G.day}`, 512, 178, FONT_SM, '#9fc2ee', 'center');
  ctx.fillStyle = def.color;
  ctx.beginPath(); ctx.arc(512, 216, 15, 0, 7); ctx.fill();
  txt(ctx, def.icon, 512, 220, 'bold 9px "Segoe UI", sans-serif', '#0a0d16', 'center');
  let y = 252;
  for (const line of wrapText(ctx, def.text, 440)) { txt(ctx, line, 512, y, FONT, '#eaf3ff', 'center'); y += 18; }
  y += 8;
  if (G.anomalyOutcome) {
    for (const line of wrapText(ctx, G.anomalyOutcome, 440)) { txt(ctx, line, 512, y + 10, FONT, '#7dffce', 'center'); y += 18; }
    button(G, ctx, 'anomaly-close', 412, y + 26, 200, 36, 'CARRY ON');
    return;
  }
  for (const ch of def.choices) {
    button(G, ctx, 'anomaly-choice', 292, y, 440, 40, '', { data: ch.label });
    txt(ctx, ch.label, 306, y + 17, 'bold 13px "Segoe UI", sans-serif', '#eaf3ff');
    txt(ctx, `${ch.hint}  ·  success ${Math.round(ch.chance * 100)}%`, 306, y + 33, FONT_XS, '#9fc2ee');
    y += 48;
  }
  txt(ctx, 'Hull and cargo ride on the roll. There is no undo in the Reach.', 512, y + 8, FONT_XS, '#8fa8c8', 'center');
}
