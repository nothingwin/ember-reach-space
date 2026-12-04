// sim/fuel.js — fuel burn, travel cost and refuel rules.
import { clamp } from '../engine/utils.js';
export function travelFuelCost(fromSystem, toSystem, fuelSave = 0) {
  const base = 8 + (toSystem.fuelCost || 0);
  return Math.max(4, Math.round(base * (1 - fuelSave)));
}
export function travelDays(fromSystem, toSystem) {
  return 1 + Math.round((toSystem.fuelCost || 0) / 8);
}
export function burnFuel(wallet, amount) {
  wallet.fuel = clamp(wallet.fuel - amount, 0, wallet.fuelMax);
  return wallet.fuel;
}
export function refuelFromHelium(wallet) {
  // Helium Scoop: convert helium-3 into fuel 1:1 up to the tank.
  const space = wallet.fuelMax - wallet.fuel;
  const converted = Math.min(space, wallet.helium);
  wallet.helium -= converted;
  wallet.fuel += converted;
  return converted;
}
export function fuelPercent(wallet) { return wallet.fuelMax > 0 ? wallet.fuel / wallet.fuelMax : 0; }
export function isOutOfFuel(wallet) { return wallet.fuel <= 0; }
