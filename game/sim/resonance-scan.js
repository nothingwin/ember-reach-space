// resonance-scan.js — the signature v3 system. A scan pulse expands from
// the Kestrel; hidden sites and anomalies inside the ring are revealed,
// which unlocks contracts and shortcut lanes (see route-planner.js).
import { PLANETS } from './planet-catalog.js';
import { dist } from '../engine/utils.js';

export function startScan(G) {
  if (G.scan.cooldown > 0 || G.screen !== 'map') return false;
  G.scan.active = true;
  G.scan.radius = 6;
  G.scan.cooldown = G.stats.scanCd;
  G.sfx.scan();
  return true;
}
export function stepScan(G, dt) {
  if (G.scan.cooldown > 0) G.scan.cooldown -= dt;
  if (!G.scan.active) return;
  G.scan.radius += dt * 190;
  const R = G.scan.radius;
  for (const p of PLANETS) {
    if (!p.hidden || G.revealed[p.id]) continue;
    if (dist(G.ship.x, G.ship.y, p.x, p.y) <= R) revealSite(G, p, 'RESONANCE SCAN');
  }
  for (const a of G.anomalyMarkers) {
    if (a.revealed) continue;
    if (dist(G.ship.x, G.ship.y, a.x, a.y) <= R) {
      a.revealed = true;
      G.log.add(G, 'ANOMALY SIGNATURE', `${a.def.name} detected at ${a.systemName}. Approach to investigate.`);
      G.toast(G, `ANOMALY REVEALED — ${a.def.name}`);
      G.sfx.reveal();
    }
  }
  if (R >= G.stats.scanRadius) G.scan.active = false;
}
export function revealSite(G, planet, source) {
  G.revealed[planet.id] = true;
  G.stats.revealed += 1;
  G.discoveries.push({ name: planet.name, kind: 'Hidden site', day: G.day });
  G.log.add(G, 'RESONANCE SIGNATURE', `${planet.name} revealed by ${source.toLowerCase()} — uncharted site added to the atlas.`);
  G.toast(G, `UNCHARTED SITE REVEALED — ${planet.name.toUpperCase()}`);
  G.fx.burst(planet.x, planet.y, 16, '#c792ff', 70, 0.9, 2.6);
  G.sfx.reveal();
  G.bus.emit('reveal', planet);
}
