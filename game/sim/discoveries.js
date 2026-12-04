// sim/discoveries.js — discovery registry: dedupe, points and log lines.
export function makeDiscovery(id, name, points) { return { id, name, points }; }
export function hasDiscovery(exp, id) { return exp.discoveries.some((d) => d.id === id); }
export function registerDiscovery(exp, entry) {
  if (hasDiscovery(exp, entry.id)) return false;
  exp.discoveries.push(entry);
  exp.score += entry.points || 100;
  return true;
}
export function discoveryCount(exp) { return exp.discoveries.length; }
export function discoveryPoints(exp) { return exp.discoveries.reduce((s, d) => s + (d.points || 0), 0); }
