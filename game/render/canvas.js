// render/canvas.js — canvas setup and shared drawing helpers.
export function setupCanvas(canvas, w = 1280, h = 800) {
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  return ctx;
}
export function clear(ctx, w, h) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#070b1d');
  g.addColorStop(0.6, '#05070f');
  g.addColorStop(1, '#0a0616');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}
export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}
export function ring(ctx, x, y, r, stroke, width = 2) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.stroke();
}
export function text(ctx, s, x, y, { size = 14, color = '#e8eefc', align = 'left', bold = false, font = 'sans-serif' } = {}) {
  ctx.font = `${bold ? '700 ' : ''}${size}px ${font}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(s, x, y);
}
export function panel(ctx, x, y, w, h, fill = 'rgba(10,16,34,0.88)', line = '#2a3a5f') {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = line;
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
}
export function bar(ctx, x, y, w, h, frac, fill, bg = '#1c2742') {
  ctx.fillStyle = bg;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, Math.max(0, Math.min(1, frac)) * w, h);
}
