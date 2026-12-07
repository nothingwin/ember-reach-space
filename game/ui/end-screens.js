// end-screens.js — pause overlay, game over (hull destroyed / stranded)
// and the victory card shown when all nine systems stand charted.
import { panel, button } from '../render/panel-kit.js';
import { txt, FONT, FONT_SM, shadowTxt } from '../render/text-draw.js';
import { computeScore, gradeFor } from '../sim/scoring.js';
import { fmt } from '../engine/utils.js';

export function drawPauseScreen(ctx, G) {
  ctx.fillStyle = 'rgba(2,3,8,0.66)'; ctx.fillRect(0, 0, 1024, 640);
  panel(ctx, 362, 190, 300, 260, 'PAUSED', '#6ea8ff');
  button(G, ctx, 'resume', 392, 226, 240, 38, 'RESUME SURVEY');
  button(G, ctx, 'help', 392, 272, 240, 38, 'HOW TO PLAY');
  button(G, ctx, 'mute', 392, 318, 240, 38, 'TOGGLE SOUND [M]');
  button(G, ctx, 'back-title', 392, 364, 240, 38, 'ABANDON TO TITLE');
  txt(ctx, 'Progress this run is kept while paused.', 512, 432, FONT_SM, '#8fa8c8', 'center');
}
export function drawGameOverScreen(ctx, G) {
  ctx.fillStyle = 'rgba(10,2,2,0.8)'; ctx.fillRect(0, 0, 1024, 640);
  shadowTxt(ctx, 'THE KESTREL IS LOST', 512, 190, 'bold 44px "Segoe UI", sans-serif', '#ff5c5c');
  txt(ctx, G.endReason || 'Hull integrity failed.', 512, 226, FONT, '#e8c8c8', 'center');
  const { total } = computeScore(G);
  txt(ctx, `Final score ${fmt(total)} · Grade ${gradeFor(total)} · SOL ${G.day} · ${G.discoveries.length} discoveries`, 512, 262, FONT, '#dbe9ff', 'center');
  txt(ctx, 'The Reach keeps what it takes. Your Legacy Marks and records persist.', 512, 290, FONT_SM, '#9fc2ee', 'center');
  button(G, ctx, 'show-results', 342, 330, 160, 40, 'FULL DEBRIEF');
  button(G, ctx, 'restart', 522, 330, 160, 40, 'NEW EXPEDITION', { edge: '#ffb347', color: '#7a4a1f' });
}
export function drawVictoryScreen(ctx, G) {
  ctx.fillStyle = 'rgba(2,10,4,0.78)'; ctx.fillRect(0, 0, 1024, 640);
  shadowTxt(ctx, 'THE REACH IS CHARTED', 512, 180, 'bold 44px "Segoe UI", sans-serif', '#7dffce');
  txt(ctx, 'All nine systems stand on the master chart. The Long Survey is complete.', 512, 216, FONT, '#d8ffe9', 'center');
  const { total } = computeScore(G);
  txt(ctx, `Final score ${fmt(total)} · Grade ${gradeFor(total)} · SOL ${G.day}`, 512, 252, FONT, '#dbe9ff', 'center');
  txt(ctx, 'Endless Survey is unlocked on the title screen — the dark still has secrets.', 512, 280, FONT_SM, '#9fc2ee', 'center');
  button(G, ctx, 'show-results', 342, 320, 160, 40, 'FULL DEBRIEF');
  button(G, ctx, 'continue-endless', 522, 320, 160, 40, 'KEEP SURVEYING ∞', { edge: '#c792ff' });
}
