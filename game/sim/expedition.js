// sim/expedition.js — expedition state, scoring, grades and victory/game-over.
import { allSystemsMapped } from './galaxy.js';
import { resourceValue } from './economy.js';

export function createExpedition() {
  return {
    day: 1,
    score: 0,
    discoveries: [],
    anomaliesFound: 0,
    planetsLanded: 0,
    status: 'active', // active | victory | destroyed | stranded | endless
    grade: '—',
    startedAt: Date.now(),
  };
}
export function addDiscovery(exp, entry) {
  if (!exp.discoveries.some((d) => d.id === entry.id)) {
    exp.discoveries.push(entry);
    exp.score += entry.points || 100;
  }
}
export function computeScore(exp, wallet, galaxy, stats) {
  const mapped = galaxy.systems.filter((s) => s.mapped).length;
  const visited = galaxy.planets.filter((p) => p.visited).length;
  const resValue = resourceValue(wallet, stats.bioValue);
  return exp.score + mapped * 400 + visited * 250 + resValue + wallet.credits + exp.anomaliesFound * 150;
}
export function gradeFor(score) {
  if (score >= 12000) return 'S';
  if (score >= 9000) return 'A';
  if (score >= 6500) return 'B';
  if (score >= 4000) return 'C';
  if (score >= 2000) return 'D';
  return 'E';
}
export function checkEnd(exp, wallet, galaxy) {
  if (exp.status !== 'active') return exp.status;
  if (wallet.hull <= 0) { exp.status = 'destroyed'; return exp.status; }
  if (wallet.fuel <= 0) { exp.status = 'stranded'; return exp.status; }
  if (allSystemsMapped(galaxy)) { exp.status = 'victory'; return exp.status; }
  return 'active';
}
export function endTitle(status) {
  return { victory: 'EXPEDITION COMPLETE', destroyed: 'SHIP DESTROYED', stranded: 'OUT OF FUEL', endless: 'ENDLESS MODE' }[status] || 'EXPEDITION OVER';
}
