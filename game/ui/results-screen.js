// results-screen.js — the expedition debrief: big score and grade, the
// totals table, the named discovery list in two columns, per-system atlas
// completion, and the best-run comparison from meta-progression.
import { panel, bar, button } from '../render/panel-kit.js';
import { txt, FONT, FONT_SM, FONT_XS, FONT_H, shadowTxt } from '../render/text-draw.js';
import { RESOURCES } from '../sim/resource-defs.js';
import { SYSTEMS } from '../sim/galaxy-map-data.js';
import { systemChartPct } from '../sim/star-atlas.js';
import { computeScore, gradeFor } from '../sim/scoring.js';
import { fmt } from '../engine/utils.js';

export function drawResultsScreen(ctx, G, title = 'EXPEDITION COMPLETE') {
  ctx.fillStyle = 'rgba(3,5,12,0.82)'; ctx.fillRect(0, 0, 1024, 640);
  panel(ctx, 42, 40, 940, 560, title, '#ffd76a');
  const { parts, total } = computeScore(G);
  const grade = gradeFor(total);
  shadowTxt(ctx, `${fmt(total)}`, 190, 150, 'bold 44px "Segoe UI", sans-serif', '#ffffff');
  txt(ctx, 'FINAL SCORE', 190, 172, FONT_SM, '#9fc2ee', 'center');
  shadowTxt(ctx, grade, 190, 258, 'bold 84px "Segoe UI", sans-serif', grade === 'S' ? '#ffd76a' : '#7fd4ff');
  txt(ctx, 'GRADE', 190, 282, FONT_SM, '#9fc2ee', 'center');
  txt(ctx, `SOL ${G.day} · ${G.endReason || 'Survey concluded.'}`, 190, 306, FONT_XS, '#8fa8c8', 'center');
  txt(ctx, `Best run: ${fmt(G.meta.bestScore)} (${G.meta.bestGrade}) · Legacy Marks +${G.lastMarks || 0} (total ${G.meta.legacyMarks})`, 190, 326, FONT_XS, '#ffd76a', 'center');
  // totals table
  txt(ctx, 'EXPEDITION TOTALS', 330, 92, FONT_H, '#eaf3ff');
  let y = 116;
  const rows = [
    ['Credits earned', fmt(G.stats.creditsEarned)], ['Credits banked (cargo sold value)', fmt(G.credits)],
    ['Contracts completed', `${G.completedContracts.length} / 24`], ['Anomalies resolved', `${G.stats.anomaliesResolved}`],
    ['Hidden sites revealed', `${G.stats.revealed}`], ['Days surveyed', `${G.day}`],
  ];
  for (const [k, v] of rows) { txt(ctx, k, 330, y, FONT_SM, '#b9d2f2'); txt(ctx, v, 600, y, FONT_SM, '#ffffff', 'right'); y += 17; }
  y += 4;
  for (const r of RESOURCES) {
    ctx.fillStyle = r.color; ctx.fillRect(330, y - 8, 8, 8);
    txt(ctx, r.name, 344, y, FONT_SM, '#b9d2f2');
    txt(ctx, `${G.resources[r.id]}`, 600, y, FONT_SM, '#ffffff', 'right');
    y += 16;
  }
  txt(ctx, `Score breakdown: charting ${fmt(parts.charted)} · discoveries ${fmt(parts.discoveries)} · contracts ${fmt(parts.contracts)} · surveys ${fmt(parts.surveys)}`, 330, y + 8, FONT_XS, '#8fa8c8');
  // discoveries two columns
  txt(ctx, `DISCOVERIES — ${G.discoveries.length}`, 640, 92, FONT_H, '#eaf3ff');
  const list = G.discoveries.slice(0, 18);
  const half = Math.ceil(list.length / 2);
  list.forEach((d, i) => {
    const col = i < half ? 0 : 1, row = i % half;
    const x = 640 + col * 168, yy = 118 + row * 22;
    const name = d.name.length > 26 ? d.name.slice(0, 25) + '…' : d.name;
    txt(ctx, `◆ ${name}`, x, yy, FONT_XS, '#7dffce');
    txt(ctx, `SOL ${d.day} · ${d.kind}`, x + 6, yy + 11, '9px "Segoe UI", sans-serif', '#8fa8c8');
  });
  if (!list.length) txt(ctx, '(none — the Reach keeps its secrets)', 640, 120, FONT_SM, '#8fa8c8');
  // atlas completion
  txt(ctx, 'ATLAS COMPLETION BY SYSTEM', 640, 352, FONT_H, '#eaf3ff');
  let ay = 374;
  for (const s of SYSTEMS) {
    const pct = systemChartPct(G, s.id);
    txt(ctx, s.name, 640, ay, FONT_XS, '#b9d2f2');
    bar(ctx, 770, ay - 8, 120, 8, pct / 100, s.color);
    txt(ctx, `${pct}%`, 966, ay, FONT_XS, '#ffffff', 'right');
    ay += 15;
  }
  button(G, ctx, 'restart', 330, 540, 190, 38, 'NEW EXPEDITION', { edge: '#ffb347', color: '#7a4a1f' });
  button(G, ctx, 'back-title', 536, 540, 170, 38, 'TITLE SCREEN');
  if (G.victoryDone) button(G, ctx, 'start-endless', 722, 540, 200, 38, '∞ ENDLESS SURVEY', { edge: '#c792ff' });
}
