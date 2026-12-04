// sim/upgrades.js — upgrade ownership, derived ship stats and purchase logic.
import { UPGRADES, upgradeById } from '../content/upgrades-data.js';
import { canAfford, payFor } from './economy.js';

export function createUpgradeState(ownedIds = []) {
  return { owned: new Set(ownedIds) };
}
export function hasUpgrade(state, id) { return state.owned.has(id); }
export function canBuy(state, wallet, upg) {
  if (state.owned.has(upg.id)) return { ok: false, reason: 'OWNED' };
  if (upg.req && !state.owned.has(upg.req)) return { ok: false, reason: 'NEEDS ' + (upgradeById(upg.req)?.name || upg.req) };
  if (!canAfford(wallet, upg.cost, upg.res)) return { ok: false, reason: 'NOT ENOUGH' };
  return { ok: true, reason: '' };
}
export function buyUpgrade(state, wallet, upg) {
  const check = canBuy(state, wallet, upg);
  if (!check.ok) return check;
  payFor(wallet, upg.cost, upg.res);
  state.owned.add(upg.id);
  return { ok: true, reason: 'INSTALLED' };
}
export function derivedStats(state) {
  const stats = { thrust: 1, fuelSave: 0, hull: 0, cargo: 0, fuel: 0, harvestBonus: 0,
    drill: 0, boost: false, ward: false, regen: false, scoop: false, sensors: 0,
    decoder: false, deepScan: false, bioValue: 1, reactor: false };
  for (const id of state.owned) {
    const u = upgradeById(id);
    if (!u || !u.effect) continue;
    const e = u.effect;
    if (e.thrust) stats.thrust += e.thrust;
    if (e.fuelSave) stats.fuelSave += e.fuelSave;
    if (e.hull) stats.hull += e.hull;
    if (e.cargo) stats.cargo += e.cargo;
    if (e.fuel) stats.fuel += e.fuel;
    if (e.harvestBonus) stats.harvestBonus += e.harvestBonus;
    if (e.drill) stats.drill += e.drill;
    if (e.boost) stats.boost = true;
    if (e.ward) stats.ward = true;
    if (e.regen) stats.regen = true;
    if (e.scoop) stats.scoop = true;
    if (e.sensors) stats.sensors += e.sensors;
    if (e.decoder) stats.decoder = true;
    if (e.deepScan) stats.deepScan = true;
    if (e.bioValue) stats.bioValue = e.bioValue;
    if (e.reactor) stats.reactor = true;
  }
  return stats;
}
export function applyStatsToWallet(wallet, stats) {
  wallet.hullMax = 100 + stats.hull;
  wallet.fuelMax = 100 + stats.fuel;
  wallet.cargoMax = 120 + stats.cargo;
  if (wallet.hull > wallet.hullMax) wallet.hull = wallet.hullMax;
  if (wallet.fuel > wallet.fuelMax) wallet.fuel = wallet.fuelMax;
}
export function listUpgrades() { return UPGRADES; }
