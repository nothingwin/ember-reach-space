// content/tips.js — rotating tips shown on pause and title screens.
export const TIPS = [
  'Sell resources at the shipyard — cargo space is worth more than ore.',
  'Aether sells for 12 CR, bio samples for 14. The Bio-Lab doubles bio value.',
  'Helium-3 refines into fuel with the Helium Scoop upgrade.',
  'Anomalies pay best when you risk the bold choice — if your hull can take it.',
  'The Aether Ward halves all hazard and anomaly damage.',
  'Deep Scan Array reveals rich harvest nodes on every surface.',
  'Map a system by landing on any of its planets.',
  'Fuel is a decision. Every burn is a promise.',
];
export function tipFor(day) { return TIPS[day % TIPS.length]; }
