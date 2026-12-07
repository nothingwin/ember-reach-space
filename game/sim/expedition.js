// expedition.js — run lifecycle glue: arriving at planets, contract
// completion checks, refit purchases and end-of-run transitions. Kept apart
// from boot.js so the state machine reads in one place.
import { contractById, contractDone } from './contract-board.js';
import { refreshCharted } from './star-atlas.js';
import { computeScore } from './scoring.js';
import { recordRun } from './meta-progression.js';

export function arriveAtPlanet(G, planet) {
  G.atPlanet = planet.id;
  G.dockedStation = planet.type === 'station';
  G.ship.autopilot = null;
  G.target = null; // route consumed: leaving orbit will not snap back into briefing
  if (!G.visited[planet.id]) {
    G.visited[planet.id] = true;
    G.stats.visitedSystems[planet.system] = true;
    G.discoveries.push({ name: planet.name, kind: 'First landing orbit', day: G.day });
    G.log.add(G, 'ARRIVAL', `Kestrel in orbit over ${planet.name}. ${planet.desc}`);
    G.sfx.arrive();
  }
  refreshCharted(G);
  checkContracts(G);
  G.screen = 'briefing';
  G.briefingPlanet = planet;
}
export function checkContracts(G) {
  for (const id of [...G.activeContracts]) {
    const c = contractById(id);
    if (c && contractDone(G, c) && !G.completedContracts.includes(id)) {
      G.completedContracts.push(id);
      G.activeContracts = G.activeContracts.filter((x) => x !== id);
      G.credits += c.reward.credits;
      G.stats.creditsEarned += c.reward.credits;
      if (c.reward.res) for (const [k, v] of Object.entries(c.reward.res)) G.resources[k] += v;
      G.log.add(G, 'CONTRACT COMPLETE', `${c.name} — paid ${c.reward.credits} CR by ${c.giver}.`);
      G.toast(G, `CONTRACT COMPLETE — ${c.name.toUpperCase()} (+${c.reward.credits} CR)`);
      G.sfx.contract();
    }
  }
}
export function endRun(G, won, reason) {
  if (G.screen === 'results' || G.screen === 'gameover' || G.screen === 'victory') return;
  const { total } = computeScore(G);
  const marks = recordRun(G.meta, G, total);
  G.lastMarks = marks;
  G.saveMeta();
  G.endReason = reason;
  G.screen = won ? 'victory' : (G.hull <= 0 || /stranded/i.test(reason) ? 'gameover' : 'results');
  if (won) G.screen = 'victory';
  G.sfx[won ? 'victory' : 'gameover']();
}
