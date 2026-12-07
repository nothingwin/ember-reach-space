// toast.js — transient event toasts stacked under the HUD, and the helper
// every sim system uses to raise one.
import { txt, FONT_SM } from '../render/text-draw.js';
export function pushToast(G, text) {
  G.toasts.push({ text, t: 3.4 });
  if (G.toasts.length > 4) G.toasts.shift();
}
export function stepToasts(G, dt) {
  for (const t of G.toasts) t.t -= dt;
  G.toasts = G.toasts.filter((t) => t.t > 0);
}
export function drawToasts(ctx, G) {
  let y = 96;
  for (const t of G.toasts) {
    const a = Math.min(1, t.t);
    ctx.globalAlpha = a;
    ctx.font = FONT_SM;
    const w = ctx.measureText(t.text).width + 22;
    ctx.fillStyle = 'rgba(10,20,40,0.92)';
    ctx.strokeStyle = '#6ea8ff';
    ctx.beginPath(); ctx.roundRect(512 - w / 2, y, w, 22, 5); ctx.fill(); ctx.stroke();
    txt(ctx, t.text, 512, y + 15, FONT_SM, '#eaf3ff', 'center');
    ctx.globalAlpha = 1;
    y += 27;
  }
}
