// contract-board-screen.js — all 24 contracts in two columns: name,
// giver, objective, live progress, payout, and accept state.
import { panel, button } from '../render/panel-kit.js';
import { txt, FONT_SM, FONT_XS } from '../render/text-draw.js';
import { CONTRACTS, contractProgress } from '../sim/contract-board.js';

export function drawContractBoardScreen(ctx, G) {
  ctx.fillStyle = 'rgba(3,5,12,0.8)'; ctx.fillRect(0, 0, 1024, 640);
  panel(ctx, 22, 52, 980, 540, `SURVEY CONTRACT BOARD — ${G.completedContracts.length}/24 COMPLETE · ${G.activeContracts.length}/3 ACTIVE`, '#ffd76a');
  const colW = 482, rowH = 42;
  CONTRACTS.forEach((c, i) => {
    const col = i < 12 ? 0 : 1, row = i % 12;
    const x = 32 + col * (colW + 8), y = 82 + row * rowH;
    const done = G.completedContracts.includes(c.id);
    const active = G.activeContracts.includes(c.id);
    ctx.fillStyle = done ? 'rgba(30,60,40,0.5)' : active ? 'rgba(70,56,16,0.5)' : 'rgba(16,26,48,0.7)';
    ctx.strokeStyle = done ? '#3f7d55' : active ? '#ffd76a' : '#2c4470';
    ctx.beginPath(); ctx.roundRect(x, y, colW, rowH - 4, 4); ctx.fill(); ctx.stroke();
    txt(ctx, c.name, x + 8, y + 15, 'bold 11px "Segoe UI", sans-serif', done ? '#7dff8a' : '#ffe9a8');
    txt(ctx, `${c.giver} · ${c.desc}`, x + 8, y + 29, FONT_XS, '#9fc2ee');
    const p = contractProgress(G, c);
    txt(ctx, `${p}/${c.need} · ${c.reward.credits} CR`, x + colW - 118, y + 15, FONT_XS, '#ffd76a', 'right');
    if (done) txt(ctx, 'PAID ✓', x + colW - 8, y + 29, FONT_XS, '#7dff8a', 'right');
    else if (active) txt(ctx, 'ACTIVE', x + colW - 8, y + 29, FONT_XS, '#ffd76a', 'right');
    else button(G, ctx, 'accept-contract', x + colW - 62, y + 18, 54, 16, 'ACCEPT', { font: FONT_XS, data: c.id, disabled: G.activeContracts.length >= 3 });
  });
  button(G, ctx, 'back-map', 412, 600, 200, 32, '← BACK TO MAP');
}
