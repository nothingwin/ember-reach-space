// panel-kit.js — the UI construction kit: translucent panels, bars,
// buttons (registered into G.buttons for click dispatch) and chips.
import { txt, FONT, FONT_SM, FONT_H } from './text-draw.js';
export function panel(ctx, x, y, w, h, title = null, accent = '#3a5a94') {
  ctx.fillStyle = 'rgba(8, 14, 30, 0.88)';
  ctx.strokeStyle = accent; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = accent; ctx.fillRect(x, y, w, 2);
  if (title) txt(ctx, title, x + 10, y + 17, FONT_H, '#eaf3ff');
}
export function bar(ctx, x, y, w, h, frac, color, back = 'rgba(255,255,255,0.10)') {
  ctx.fillStyle = back; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = color; ctx.fillRect(x, y, Math.max(0, Math.min(1, frac)) * w, h);
  ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.strokeRect(x + 0.5, y + 0.5, w, h);
}
export function button(G, ctx, id, x, y, w, h, label, opts = {}) {
  const hover = G.input.mouse.x >= x && G.input.mouse.x <= x + w && G.input.mouse.y >= y && G.input.mouse.y <= y + h;
  const disabled = !!opts.disabled;
  ctx.fillStyle = disabled ? 'rgba(40,48,66,0.9)' : hover ? (opts.color || '#2c4a80') : (opts.fill || 'rgba(20,34,60,0.92)');
  ctx.strokeStyle = disabled ? '#3c465c' : (opts.edge || '#6ea8ff');
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 5); ctx.fill(); ctx.stroke();
  txt(ctx, label, x + w / 2, y + h / 2 + 4, opts.font || FONT, disabled ? '#7d8aa0' : (opts.textColor || '#eaf3ff'), 'center');
  if (!disabled) G.buttons.push({ id, x, y, w, h, data: opts.data });
  return hover;
}
export function chip(ctx, x, y, label, color) {
  ctx.font = FONT_SM;
  const w = ctx.measureText(label).width + 14;
  ctx.fillStyle = 'rgba(10,18,36,0.9)';
  ctx.strokeStyle = color; ctx.beginPath(); ctx.roundRect(x, y, w, 18, 9); ctx.fill(); ctx.stroke();
  txt(ctx, label, x + 7, y + 13, FONT_SM, '#eaf3ff');
  return w;
}
