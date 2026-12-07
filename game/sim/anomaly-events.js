// anomaly-events.js — places anomaly markers on the map, opens the choice
// modal when the Kestrel reaches one, and resolves the gamble.
import { ANOMALIES } from './anomaly-catalog.js';
import { SYSTEMS } from './galaxy-map-data.js';
import { makeRng } from '../engine/rng.js';
import { revealSite } from './resonance-scan.js';
import { PLANETS } from './planet-catalog.js';

export function seedAnomalies(G, seed) {
  const rng = makeRng(seed ^ 0xA0A1);
  const spots = [
    { x: 350, y: 255, s: 'ember' }, { x: 560, y: 215, s: 'halcyon' },
    { x: 700, y: 180, s: 'cinder' }, { x: 360, y: 470, s: 'thalassa' },
    { x: 600, y: 430, s: 'fen' }, { x: 850, y: 520, s: 'crown' },
    { x: 390, y: 545, s: 'void' }, { x: 720, y: 90, s: 'halcyon' },
  ];
  G.anomalyMarkers = ANOMALIES.map((def, i) => {
    const spot = spots[i % spots.length];
    const sys = SYSTEMS.find((s) => s.id === spot.s);
    return { def, x: spot.x + rng.range(-24, 24), y: spot.y + rng.range(-18, 18), systemName: sys.name, revealed: i < 2, consumed: false };
  });
}
function applyEffects(G, fx, lines) {
  if (!fx) return;
  for (const [k, v] of Object.entries(fx)) {
    if (k === 'credits') { G.credits += v; G.stats.creditsEarned += Math.max(0, v); lines.push(`${v > 0 ? '+' : ''}${v} credits`); }
    else if (k === 'fuel') { G.ship.fuel = Math.max(0, Math.min(G.stats.tank, G.ship.fuel + v)); lines.push(`${v > 0 ? '+' : ''}${v} fuel`); }
    else if (k === 'hull') { G.hull = Math.max(0, Math.min(G.stats.hullMax, G.hull + v)); lines.push(`${v > 0 ? '+' : ''}${v}% hull`); }
    else if (k === 'reveal') {
      const hidden = PLANETS.filter((p) => p.hidden && !G.revealed[p.id]);
      if (hidden.length) { revealSite(G, hidden[0], 'ANOMALY COORDINATES'); lines.push(`coordinates: ${hidden[0].name}`); }
    }
    else { G.resources[k] = (G.resources[k] || 0) + v; lines.push(`+${v} ${k}`); }
  }
}
export function resolveAnomalyChoice(G, marker, choice) {
  const roll = G.rng.next();
  const success = roll < choice.chance;
  const lines = [];
  applyEffects(G, success ? choice.ok : choice.fail, lines);
  marker.consumed = true;
  G.stats.anomaliesResolved += 1;
  const outcome = success
    ? `It pays off: ${lines.join(', ') || 'a clean escape'}.`
    : `It goes wrong: ${lines.join(', ') || 'nothing gained'}. The Kestrel limps on.`;
  G.log.add(G, 'ANOMALY', `${marker.def.name} — ${choice.label}. ${outcome}`);
  G.discoveries.push({ name: marker.def.name, kind: 'Anomaly resolved', day: G.day });
  G.sfx[success ? 'chart' : 'hit']();
  if (G.hull <= 0) { G.endRun(false, 'The anomaly took the Kestrel apart.'); return outcome; }
  return outcome;
}
