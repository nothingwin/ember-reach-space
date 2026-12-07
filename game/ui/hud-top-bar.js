// hud-top-bar.js — the always-visible top HUD: credits, fuel bar, hull,
// expedition day, and all six resource counts with icons. Plus the map's
// bottom command bar (scan, contracts, shipyard, atlas, finish).
import { txt, FONT, FONT_SM, FONT_XS } from '../render/text-draw.js';
import { bar, button } from '../render/panel-kit.js';
import { RESOURCES } from '../sim/resource-defs.js';
import { fmt, clamp } from '../engine/utils.js';
import { audioState } from '../audio/synth-core.js';

export function drawHudTopBar(ctx, G) {
  ctx.fillStyle = 'rgba(6,10,22,0.94)';
  ctx.fillRect(0, 0, 1024, 46);
  ctx.fillStyle = '#3a5a94'; ctx.fillRect(0, 45, 1024, 1);
  txt(ctx, 'EMBER REACH', 10, 20, 'bold 14px "Segoe UI", sans-serif', '#ffb347');
  txt(ctx, 'THE LONG SURVEY', 10, 36, FONT_XS, '#8fa8c8');
  txt(ctx, `CR ${fmt(G.credits)}`, 128, 29, 'bold 15px "Segoe UI", sans-serif', '#ffd76a');
  // fuel
  txt(ctx, 'FUEL', 232, 18, FONT_XS, '#8fa8c8');
  bar(ctx, 232, 24, 110, 10, G.ship.fuel / G.stats.tank, G.ship.fuel < 25 ? '#ff5c5c' : '#7dff8a');
  txt(ctx, `${Math.floor(G.ship.fuel)}/${Math.round(G.stats.tank)}`, 346, 33, FONT_SM, '#eaf3ff');
  // hull
  txt(ctx, 'HULL', 408, 18, FONT_XS, '#8fa8c8');
  bar(ctx, 408, 24, 90, 10, G.hull / G.stats.hullMax, G.hull < 30 ? '#ff5c5c' : '#8be9ff');
  txt(ctx, `${Math.ceil(G.hull)}%`, 502, 33, FONT_SM, '#eaf3ff');
  txt(ctx, `SOL ${G.day}`, 548, 29, 'bold 13px "Segoe UI", sans-serif', '#eaf3ff');
  // resources
  let x = 606;
  for (const r of RESOURCES) {
    ctx.fillStyle = r.color; ctx.fillRect(x, 19, 8, 8);
    txt(ctx, `${r.glyph} ${G.resources[r.id]}`, x + 11, 29, FONT_SM, '#eaf3ff');
    x += 56;
  }
  button(G, ctx, 'mute', 950, 9, 30, 28, audioState.muted ? '✕♪' : '♪', { font: FONT_SM });
  button(G, ctx, 'pause', 984, 9, 30, 28, 'II', { font: FONT_SM });
}
export function drawCommandBar(ctx, G) {
  ctx.fillStyle = 'rgba(6,10,22,0.94)'; ctx.fillRect(0, 596, 1024, 44);
  ctx.fillStyle = '#3a5a94'; ctx.fillRect(0, 596, 1024, 1);
  const cd = G.scan.cooldown;
  button(G, ctx, 'scan', 10, 603, 168, 30, cd > 0 ? `SCAN READY ${cd.toFixed(0)}s` : '⌖ RESONANCE SCAN [SPACE]', { font: FONT_XS, edge: '#c792ff', disabled: cd > 0 });
  button(G, ctx, 'open-contracts', 186, 603, 130, 30, `CONTRACTS [C] ${G.completedContracts.length}/24`, { font: FONT_XS });
  button(G, ctx, 'open-shipyard', 324, 603, 130, 30, 'SHIPYARD [Y]', { font: FONT_XS, disabled: !G.dockedStation });
  button(G, ctx, 'open-atlas', 462, 603, 130, 30, 'STAR ATLAS [A]', { font: FONT_XS });
  button(G, ctx, 'sell-all', 600, 603, 104, 30, 'SELL ALL [S]', { font: FONT_XS });
  txt(ctx, 'WASD/arrows thrust · click planet = autopilot · E land · M mute', 716, 622, FONT_XS, '#8fa8c8');
  button(G, ctx, 'finish', 906, 603, 108, 30, 'END SURVEY', { font: FONT_XS, edge: '#ffb347' });
}
export function fuelFraction(G) { return clamp(G.ship.fuel / G.stats.tank, 0, 1); }
