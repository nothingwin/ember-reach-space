// render/labels.js — map label helpers: planet tags and system banners.
export function drawPlanetTag(ctx, p, selected) {
  ctx.font = '700 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = selected ? '#ffb37a' : '#e8eefc';
  ctx.fillText(p.name, p.x, p.y + p.r + 16);
  ctx.font = '11px sans-serif';
  ctx.fillStyle = '#9aa8c7';
  ctx.fillText(p.kind + (p.visited ? ' ✓' : ''), p.x, p.y + p.r + 30);
}
export function drawBanner(ctx, str, x, y, color = '#ff7a2a') {
  ctx.font = '800 15px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
}
