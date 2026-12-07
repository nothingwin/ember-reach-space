// contract-panel.js — the map's left panel: up to 3 active contracts with
// live progress bars, plus the route planner readout under it.
import { panel, bar } from '../render/panel-kit.js';
import { txt, FONT_SM, FONT_XS } from '../render/text-draw.js';
import { contractById, contractProgress } from '../sim/contract-board.js';
import { wrapText } from '../engine/utils.js';

export function drawContractPanel(ctx, G) {
  panel(ctx, 8, 54, 224, 178, 'ACTIVE CONTRACTS', '#ffd76a');
  txt(ctx, `${G.completedContracts.length}/24 complete`, 222, 71, FONT_XS, '#8fa8c8', 'right');
  let y = 78;
  if (!G.activeContracts.length) {
    txt(ctx, 'No active contracts.', 16, y + 12, FONT_SM, '#b9d2f2');
    for (const line of wrapText(ctx, 'Open the board [C] and accept up to 3 survey contracts.', 200)) { y += 14; txt(ctx, line, 16, y + 12, FONT_XS, '#8fa8c8'); }
  }
  for (const id of G.activeContracts.slice(0, 3)) {
    const c = contractById(id); if (!c) continue;
    const p = contractProgress(G, c);
    txt(ctx, c.name, 16, y + 12, FONT_SM, '#ffe9a8');
    txt(ctx, `${p}/${c.need}`, 224, y + 12, FONT_XS, '#ffd76a', 'right');
    bar(ctx, 16, y + 17, 208, 6, p / c.need, '#ffd76a');
    txt(ctx, `${c.giver} · ${c.reward.credits} CR`, 16, y + 36, FONT_XS, '#8fa8c8');
    y += 48;
  }
}
export function drawRoutePanel(ctx, G, plan) {
  panel(ctx, 8, 420, 224, 168, 'ROUTE PLANNER', '#7fd4ff');
  let y = 452;
  if (!plan) {
    for (const line of wrapText(ctx, 'Click any charted planet to plot a route. The planner prices the jump in fuel against your tank before you commit.', 204)) { txt(ctx, line, 16, y, FONT_SM, '#b9d2f2'); y += 15; }
    txt(ctx, 'Scans reveal hidden sites —', 16, y + 8, FONT_XS, '#c792ff');
    txt(ctx, 'revealed lanes cost 20% less fuel.', 16, y + 21, FONT_XS, '#c792ff');
    return;
  }
  const p = plan.planet;
  txt(ctx, `TARGET: ${p.name}`, 16, y, FONT_SM, '#ffd76a'); y += 16;
  txt(ctx, `Distance ${Math.round(plan.distance)} LY`, 16, y, FONT_SM, '#dbe9ff'); y += 15;
  txt(ctx, `Fuel cost ${plan.cost.toFixed(1)} of ${Math.floor(G.ship.fuel)} aboard`, 16, y, FONT_SM, plan.feasible ? '#7dff8a' : '#ff8a8a'); y += 15;
  bar(ctx, 16, y, 208, 8, Math.min(1, plan.cost / Math.max(1, G.ship.fuel)), plan.feasible ? '#7dff8a' : '#ff5c5c'); y += 18;
  txt(ctx, plan.viaRevealed ? 'Resonance lane: -20% fuel ✓' : 'No resonance lane on this leg.', 16, y, FONT_XS, '#c792ff'); y += 14;
  txt(ctx, plan.feasible ? 'Autopilot engaged — sit back.' : 'NOT ENOUGH FUEL — refine helium or sell cargo.', 16, y, FONT_XS, plan.feasible ? '#8fa8c8' : '#ff8a8a');
}
