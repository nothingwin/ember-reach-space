// sim/anomalies.js — anomaly spawning and choice resolution.
import { ANOMALIES, anomalyById } from '../content/anomalies-data.js';
import { range } from '../engine/rng.js';

export function maybeSpawnAnomaly(rng, day, systemsMapped) {
  // Chance grows as the expedition goes on.
  const chance = 0.18 + day * 0.01 + systemsMapped * 0.03;
  if (rng() > chance) return null;
  const a = ANOMALIES[Math.floor(rng() * ANOMALIES.length)];
  return { ...a, instanceId: 'anom-' + Math.floor(rng() * 1e9) };
}
export function resolveAnomalyChoice(rng, anomaly, choiceIndex, ward) {
  const choice = anomaly.choices[choiceIndex];
  if (!choice) return { success: false, damage: 0, reward: {}, text: 'No choice made.' };
  let risk = choice.risk;
  if (ward) risk *= 0.5;
  const roll = rng();
  if (roll < risk) {
    const damage = Math.round(range(rng, 12, 28));
    return { success: false, damage, reward: {}, text: 'It goes wrong. ' + choice.text };
  }
  return { success: true, damage: 0, reward: choice.reward, text: choice.text };
}
export function anomalyRiskLabel(choice, decoder) {
  if (!decoder) return 'RISK: UNKNOWN';
  if (choice.risk === 0) return 'RISK: NONE';
  if (choice.risk < 0.4) return 'RISK: LOW';
  if (choice.risk < 0.5) return 'RISK: HIGH';
  return 'RISK: EXTREME';
}
export function listAnomalyTypes() { return ANOMALIES.map((a) => ({ id: a.id, name: a.name })); }
export { anomalyById };
