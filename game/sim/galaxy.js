// sim/galaxy.js — galaxy state: systems mapped, planets visited, ship position.
import { SYSTEMS } from '../content/systems.js';
import { PLANETS } from '../content/planets.js';
import { dist } from '../engine/utils.js';

export function createGalaxy() {
  return {
    systems: SYSTEMS.map((s) => ({ ...s, mapped: false, visited: false })),
    planets: PLANETS.map((p) => ({ ...p, visited: false, harvested: 0, depleted: false })),
    ship: { x: 640, y: 400, vx: 0, vy: 0, angle: -Math.PI / 2, system: 'ember' },
    target: null,
    traveling: false,
    travelT: 0,
    travelFrom: null,
  };
}
export function nearestPlanet(galaxy, x, y, maxDist = 60) {
  let best = null, bestD = maxDist;
  for (const p of galaxy.planets) {
    const d = dist(x, y, p.x, p.y);
    if (d < bestD) { bestD = d; best = p; }
  }
  return best;
}
export function systemsMapped(galaxy) { return galaxy.systems.filter((s) => s.mapped).length; }
export function planetsVisited(galaxy) { return galaxy.planets.filter((p) => p.visited).length; }
export function allSystemsMapped(galaxy) { return systemsMapped(galaxy) === galaxy.systems.length; }
export function markSystemMapped(galaxy, systemId) {
  const s = galaxy.systems.find((x) => x.id === systemId);
  if (s) s.mapped = true;
}
export function markPlanetVisited(galaxy, planetId) {
  const p = galaxy.planets.find((x) => x.id === planetId);
  if (p) p.visited = true;
}
