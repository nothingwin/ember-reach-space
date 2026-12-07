// meta-progression.js — legacy (permanent) progression kept in
// localStorage: best run, lifetime totals, and legacy upgrades bought with
// Legacy Marks earned on the results screen.
export const LEGACY_UPGRADES = [
  { id: 'hullPlating', name: 'Legacy Hull Plating', desc: '+10 max hull per rank', max: 3, cost: 2 },
  { id: 'resonanceTuning', name: 'Resonance Tuning', desc: '+15 scan radius per rank', max: 3, cost: 2 },
  { id: 'guildCharter', name: 'Guild Charter', desc: '+150 starting credits per rank', max: 2, cost: 3 },
];
export function defaultMeta() {
  return {
    bestScore: 0, bestGrade: '-', runs: 0, totalDiscoveries: 0, totalCredits: 0,
    legacyMarks: 0, legacy: { hullPlating: 0, resonanceTuning: 0, guildCharter: 0 }, endlessUnlocked: false,
  };
}
export function recordRun(meta, G, score) {
  meta.runs += 1;
  meta.totalDiscoveries += G.discoveries.length;
  meta.totalCredits += G.stats.creditsEarned;
  if (score > meta.bestScore) {
    meta.bestScore = score;
    meta.bestGrade = score >= 14000 ? 'S' : score >= 10500 ? 'A' : score >= 7500 ? 'B' : score >= 4500 ? 'C' : 'D';
  }
  const marks = Math.max(1, Math.floor(score / 3500));
  meta.legacyMarks += marks;
  return marks;
}
