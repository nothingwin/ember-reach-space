// sim/harvest.js — harvest node yields, cargo limits and drill bonuses.
import { addResource, cargoFree } from './economy.js';
export function harvestNode(wallet, node, stats) {
  if (node.taken) return 0;
  const bonus = (stats.drill || 0) + (stats.harvestBonus || 0);
  const got = addResource(wallet, node.res, node.amount, bonus);
  if (got > 0) node.taken = true;
  return got;
}
export function nodesRemaining(surface) {
  return surface ? surface.nodes.filter((n) => !n.taken).length : 0;
}
export function surfaceYield(surface) {
  if (!surface) return 0;
  return surface.nodes.filter((n) => !n.taken).reduce((s, n) => s + n.amount, 0);
}
export function cargoFull(wallet) { return cargoFree(wallet) <= 0; }
