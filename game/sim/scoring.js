// scoring.js — expedition score and grade. Discoveries and charting are
// worth more than raw credits: the Guild pays for the map, not the cargo.
export function computeScore(G) {
  const chartBonus = 1 + G.stats.chartBonus;
  const parts = {
    credits: Math.round(G.stats.creditsEarned * 0.6),
    discoveries: G.discoveries.length * 240,
    charted: Object.keys(G.chartedSystems).length * 900 * chartBonus,
    surveys: Math.round(Object.values(G.surveyed).reduce((a, b) => a + b, 0) * 6),
    contracts: G.completedContracts.length * 350,
    anomalies: G.stats.anomaliesResolved * 180,
    resources: Math.round(Object.values(G.resources).reduce((a, b) => a + b, 0) * 12),
    daysBonus: Math.max(0, 600 - G.day * 12),
  };
  const total = Object.values(parts).reduce((a, b) => a + b, 0);
  return { parts, total };
}
export function gradeFor(score) {
  if (score >= 14000) return 'S';
  if (score >= 10500) return 'A';
  if (score >= 7500) return 'B';
  if (score >= 4500) return 'C';
  return 'D';
}
