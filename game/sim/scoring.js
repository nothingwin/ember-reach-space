// sim/scoring.js — score breakdown shown on the expedition results card.
import { resourceValue } from './economy.js';
import { systemsMapped, planetsVisited } from './galaxy.js';
export function scoreBreakdown(exp, wallet, galaxy, stats) {
  const mapped = systemsMapped(galaxy);
  const visited = planetsVisited(galaxy);
  const resValue = resourceValue(wallet, stats.bioValue);
  return [
    { label: 'Discoveries', value: exp.score },
    { label: 'Systems mapped (' + mapped + ' × 400)', value: mapped * 400 },
    { label: 'Planets visited (' + visited + ' × 250)', value: visited * 250 },
    { label: 'Anomalies (' + exp.anomaliesFound + ' × 150)', value: exp.anomaliesFound * 150 },
    { label: 'Resources banked', value: resValue },
    { label: 'Credits', value: wallet.credits },
  ];
}
export function totalScore(breakdown) { return breakdown.reduce((s, r) => s + r.value, 0); }
