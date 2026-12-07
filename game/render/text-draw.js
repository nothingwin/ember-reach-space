// text-draw.js — canvas text helpers with the game's type system:
// headers in bold system sans, body in a readable sans, numbers tabular.
export const FONT_TITLE = 'bold 30px "Segoe UI", system-ui, sans-serif';
export const FONT_H = 'bold 15px "Segoe UI", system-ui, sans-serif';
export const FONT = '13px "Segoe UI", system-ui, sans-serif';
export const FONT_SM = '11px "Segoe UI", system-ui, sans-serif';
export const FONT_XS = '10px "Segoe UI", system-ui, sans-serif';
export function txt(ctx, s, x, y, font = FONT, color = '#dbe9ff', align = 'left') {
  ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  ctx.fillText(String(s), x, y);
}
export function shadowTxt(ctx, s, x, y, font, color, align = 'center') {
  ctx.font = font; ctx.textAlign = align;
  ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillText(String(s), x + 2, y + 2);
  ctx.fillStyle = color; ctx.fillText(String(s), x, y);
}
