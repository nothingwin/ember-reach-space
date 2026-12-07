// title-screen.js — the front door: cover art from the live galaxy, the
// fiction in three lines, lifetime meta stats, legacy upgrade purchases
// and the start buttons (normal / endless once unlocked).
import { panel, button } from '../render/panel-kit.js';
import { txt, FONT, FONT_SM, FONT_XS, shadowTxt } from '../render/text-draw.js';
import { LEGACY_UPGRADES } from '../sim/meta-progression.js';
import { fmt } from '../engine/utils.js';

export function drawTitleScreen(ctx, G) {
  ctx.fillStyle = 'rgba(3,5,12,0.45)'; ctx.fillRect(0, 0, 1024, 640);
  shadowTxt(ctx, 'EMBER REACH', 512, 128, 'bold 64px "Segoe UI", sans-serif', '#ffb347');
  shadowTxt(ctx, '— THE LONG SURVEY —', 512, 162, 'bold 20px "Segoe UI", sans-serif', '#7fd4ff');
  txt(ctx, 'Chart 9 star systems and 20 worlds before the Reach goes dark.', 512, 192, FONT, '#dbe9ff', 'center');
  txt(ctx, 'Scan for what the charts missed. Trade fuel for distance. Bring back the map.', 512, 212, FONT, '#9fc2ee', 'center');
  const m = G.meta;
  panel(ctx, 262, 232, 500, 74, 'SURVEY RECORD — ALL EXPEDITIONS', '#3a5a94');
  txt(ctx, `Best score ${fmt(m.bestScore)} (${m.bestGrade}) · Expeditions ${m.runs} · Lifetime discoveries ${m.totalDiscoveries} · Credits earned ${fmt(m.totalCredits)}`, 512, 262, FONT_SM, '#eaf3ff', 'center');
  txt(ctx, `Legacy Marks: ${m.legacyMarks} — spend them below; they persist between expeditions.`, 512, 284, FONT_SM, '#ffd76a', 'center');
  button(G, ctx, 'start', 362, 322, 300, 44, '▶  BEGIN THE LONG SURVEY', { font: 'bold 15px "Segoe UI", sans-serif', edge: '#ffb347', color: '#7a4a1f' });
  button(G, ctx, 'help', 362, 374, 144, 34, 'HOW TO PLAY');
  button(G, ctx, 'open-atlas', 520, 374, 142, 34, 'STAR ATLAS');
  if (m.endlessUnlocked) button(G, ctx, 'start-endless', 362, 416, 300, 34, '∞ ENDLESS SURVEY MODE', { edge: '#c792ff' });
  panel(ctx, 262, 462, 500, 140, 'LEGACY UPGRADES — PERMANENT', '#c792ff');
  let y = 492;
  for (const lu of LEGACY_UPGRADES) {
    const rank = m.legacy[lu.id];
    txt(ctx, `${lu.name}  Lv ${rank}/${lu.max}`, 274, y, FONT_SM, '#eaf3ff');
    txt(ctx, lu.desc, 274, y + 14, FONT_XS, '#8fa8c8');
    button(G, ctx, 'legacy-buy', 640, y - 12, 110, 28, rank >= lu.max ? 'MAXED' : `BUY · ${lu.cost} MARKS`, { font: FONT_XS, data: lu.id, disabled: rank >= lu.max || m.legacyMarks < lu.cost });
    y += 42;
  }
  txt(ctx, 'A survey game of fuel, resonance and nerve · fully offline · sound on first click', 512, 622, FONT_XS, '#5f7699', 'center');
}
