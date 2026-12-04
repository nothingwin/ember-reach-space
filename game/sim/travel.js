// sim/travel.js — route planning: fuel, days and feasibility for a jump.
import { travelFuelCost, travelDays } from './fuel.js';
export function planJump(fromSystem, toSystem, fuelSave) {
  const fuel = travelFuelCost(fromSystem, toSystem, fuelSave);
  const days = travelDays(fromSystem, toSystem);
  return { fuel, days };
}
export function canJump(wallet, plan) { return wallet.fuel >= plan.fuel; }
export function jumpSummary(planet, plan) {
  return planet.name + ' — ' + plan.fuel + ' fuel · ' + plan.days + ' day' + (plan.days > 1 ? 's' : '');
}
