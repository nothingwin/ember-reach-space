// sim/economy.js — resources, credits, cargo and selling.
export const RESOURCE_DEFS = [
  { id: 'aether', name: 'Aether Crystal', color: '#c77dff', price: 12 },
  { id: 'helium', name: 'Helium-3', color: '#6ee7ff', price: 8 },
  { id: 'xeno', name: 'Xenometal', color: '#ffd166', price: 10 },
  { id: 'bio', name: 'Bio Sample', color: '#7dff9e', price: 14 },
];
export function createWallet() {
  return { credits: 250, fuel: 100, fuelMax: 100, hull: 100, hullMax: 100, cargo: 0, cargoMax: 120,
    aether: 0, helium: 0, xeno: 0, bio: 0 };
}
export function cargoUsed(w) { return w.aether + w.helium + w.xeno + w.bio; }
export function cargoFree(w) { return w.cargoMax - cargoUsed(w); }
export function addResource(w, res, amount, bonus = 0) {
  const gained = Math.max(0, Math.floor(amount * (1 + bonus)));
  const space = cargoFree(w);
  const taken = Math.min(gained, space);
  w[res] += taken;
  return taken;
}
export function resourceValue(w, bioMultiplier = 1) {
  let total = 0;
  for (const r of RESOURCE_DEFS) {
    const price = r.id === 'bio' ? r.price * bioMultiplier : r.price;
    total += w[r.id] * price;
  }
  return Math.floor(total);
}
export function sellAll(w, bioMultiplier = 1) {
  const value = resourceValue(w, bioMultiplier);
  for (const r of RESOURCE_DEFS) w[r.id] = 0;
  w.credits += value;
  return value;
}
export function canAfford(w, cost, resCost) {
  if (w.credits < cost) return false;
  for (const [k, v] of Object.entries(resCost || {})) if (w[k] < v) return false;
  return true;
}
export function payFor(w, cost, resCost) {
  w.credits -= cost;
  for (const [k, v] of Object.entries(resCost || {})) w[k] -= v;
}
