// fuel-economy.js — fuel burn, helium refining and dock refuelling.
// Fuel is the route decision: every thrust burn and every jump costs it.
import { HELIUM_FUEL_RATE } from './resource-defs.js';
export const FUEL_PER_UNIT_DIST = 0.055; // per world-unit travelled under power
export function burnForDistance(G, distance) {
  return distance * FUEL_PER_UNIT_DIST * (1 - G.stats.fuelEff);
}
export function refineHelium(G, units) {
  const use = Math.min(units, G.resources.helium);
  const room = G.stats.tank - G.ship.fuel;
  const made = Math.min(use * HELIUM_FUEL_RATE, room);
  const spent = Math.ceil(made / HELIUM_FUEL_RATE);
  G.resources.helium -= spent;
  G.ship.fuel += made;
  return made;
}
export function buyFuel(G, units) {
  // Dock price: 2 credits per unit of fuel.
  const room = Math.floor(G.stats.tank - G.ship.fuel);
  const want = Math.min(units, room);
  const cost = want * 2;
  if (G.credits < cost || want <= 0) return 0;
  G.credits -= cost; G.ship.fuel += want;
  return want;
}
export function sellResource(G, resId, units) {
  const have = G.resources[resId] || 0;
  const sell = Math.min(units, have);
  if (sell <= 0) return 0;
  const def = { aether: 42, helium: 18, xeno: 26, bio: 22, data: 30, relic: 65 }[resId];
  let gain = sell * def;
  if (resId === 'bio') gain = Math.round(gain * (1 + G.stats.bioValue));
  G.resources[resId] -= sell;
  G.credits += gain;
  G.stats.creditsEarned += gain;
  return gain;
}
