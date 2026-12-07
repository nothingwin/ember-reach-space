// harvest-sim.js — surface harvesting: each landed planet spawns glowing
// resource nodes from its yield table. The rover drives, the drill holds,
// cargo space is the limit. Yields scale with drill upgrades.
import { makeRng } from '../engine/rng.js';
import { cargoUsed } from './ship-stats.js';

const NODE_KINDS = ['aether', 'helium', 'xeno', 'bio', 'data', 'relic'];
export function buildSurface(G, planet) {
  const rng = makeRng(9000 + planet.id.length * 131 + planet.name.length * 17 + G.day * 7);
  const nodes = [];
  const kinds = Object.keys(planet.yields);
  const count = 9 + Math.min(5, planet.hazard);
  for (let i = 0; i < count; i++) {
    const res = kinds[i % kinds.length];
    nodes.push({
      id: i, res, x: 60 + rng.range(0, 640), amount: Math.max(1, Math.round((planet.yields[res] || 2) * rng.range(0.5, 1.1))),
      taken: 0, done: false, bob: rng.range(0, Math.PI * 2),
    });
  }
  for (const k of NODE_KINDS) if (!kinds.includes(k) && rng.chance(0.3)) {
    nodes.push({ id: nodes.length, res: k, x: 60 + rng.range(0, 640), amount: 1, taken: 0, done: false, bob: rng.range(0, 6) });
  }
  return {
    planet, nodes, roverX: 90, roverVX: 0, drill: 0, drillNode: null,
    timeLeft: 75, surveyStart: G.surveyed[planet.id] || 0, storm: rng.range(6, 12), stormWarn: 0,
  };
}
export function stepHarvest(G, dt) {
  const S = G.surface; if (!S) return;
  const k = G.input.keys;
  const accel = 340, maxV = 165;
  if (k.has('a') || k.has('ArrowLeft')) S.roverVX -= accel * dt;
  if (k.has('d') || k.has('ArrowRight')) S.roverVX += accel * dt;
  S.roverVX *= Math.pow(0.12, dt);
  S.roverVX = Math.max(-maxV, Math.min(maxV, S.roverVX));
  S.roverX = Math.max(36, Math.min(724, S.roverX + S.roverVX * dt));
  S.timeLeft -= dt;
  // Drilling: hold E (or mouse) near a node.
  const near = S.nodes.find((n) => !n.done && Math.abs(n.x - S.roverX) < 30);
  const drilling = near && (k.has('e') || G.input.mouse.down);
  S.drillNode = drilling ? near : null;
  if (drilling) {
    S.drill += dt * G.stats.drillSpeed;
    if (Math.random() < 0.5) G.fx.spawn(near.x, 470, (Math.random() - 0.5) * 30, -40 - Math.random() * 30, 0.4, 2, '#ffd76a', 0.96);
    if (S.drill >= 1) {
      S.drill = 0;
      if (cargoUsed(G) < G.stats.cargo) {
        near.taken += 1;
        G.resources[near.res] += 1;
        G.stats.harvested[near.res] = (G.stats.harvested[near.res] || 0) + 1;
        G.stats.harvestedOn[S.planet.id] = (G.stats.harvestedOn[S.planet.id] || 0) + 1;
        G.sfx.harvest();
        if (near.taken >= Math.ceil(near.amount * G.stats.drillYield)) near.done = true;
      } else {
        G.toast(G, 'CARGO HOLD FULL — return to sell or upgrade cargo');
        G.sfx.deny();
      }
    }
  } else S.drill = Math.max(0, S.drill - dt * 2);
  const totalNodes = S.nodes.length;
  const doneNodes = S.nodes.filter((n) => n.done).length;
  G.surveyed[S.planet.id] = Math.min(100, S.surveyStart + Math.round((doneNodes / totalNodes) * (100 - S.surveyStart)));
  if (S.timeLeft <= 0) G.leaveSurface('Survey window closed — the Kestrel lifts off.');
}
