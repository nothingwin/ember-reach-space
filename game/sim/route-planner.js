// route-planner.js — clicking planets builds a planned route; the planner
// prices it in fuel against the tank so routes are a real decision.
// Revealed hidden sites create shortcut lanes: legs that touch a revealed
// site cost 20% less (charted resonance corridors).
import { PLANETS } from './planet-catalog.js';
import { dist } from '../engine/utils.js';
import { burnForDistance } from './fuel-economy.js';

export function legCost(G, ax, ay, bx, by, viaRevealed) {
  let c = burnForDistance(G, dist(ax, ay, bx, by));
  if (viaRevealed) c *= 0.8;
  return c;
}
export function planRoute(G) {
  // Route: ship -> selected target (one leg, priced live on the map).
  if (!G.target) return null;
  const p = PLANETS.find((pl) => pl.id === G.target);
  if (!p) return null;
  const via = !!G.revealed[p.id];
  const cost = legCost(G, G.ship.x, G.ship.y, p.x, p.y, via);
  return { planet: p, cost, distance: dist(G.ship.x, G.ship.y, p.x, p.y), viaRevealed: via, tank: G.stats.tank, fuel: G.ship.fuel, feasible: cost <= G.ship.fuel };
}
export function nearestPlanet(G, x, y, maxDist = 26) {
  let best = null, bd = maxDist;
  for (const p of PLANETS) {
    if (p.hidden && !G.revealed[p.id]) continue;
    const d = dist(x, y, p.x, p.y) - p.r * 0.4;
    if (d < bd) { bd = d; best = p; }
  }
  return best;
}
