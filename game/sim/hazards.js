// sim/hazards.js — surface hazard damage and storm warnings.
export function hazardDamage(planet, stats) {
  const base = planet.hazardLevel * 2;
  return Math.max(1, Math.round(base * (stats.ward ? 0.5 : 1)));
}
export function hazardWarning(planet) {
  if (planet.hazardLevel >= 4) return 'EXTREME HAZARD — ' + planet.hazard.toUpperCase();
  if (planet.hazardLevel >= 3) return 'HIGH HAZARD — ' + planet.hazard.toUpperCase();
  return planet.hazard + ' (level ' + planet.hazardLevel + ')';
}
export function stormChance(day) { return Math.min(0.5, 0.1 + day * 0.01); }
