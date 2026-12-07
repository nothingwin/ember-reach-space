// contract-board.js — 24 named survey contracts. Progress is computed live
// from expedition statistics, so any action (harvest, scan, visit, anomaly)
// can advance a contract. Types: chart | harvest | survey | visit | reveal |
// deliver | anomaly.
export const CONTRACTS = [
  { id: 'c01', name: 'Chart the Vesper Shoals', giver: 'Atlas Guild', type: 'chart', target: 'vesper', need: 1, reward: { credits: 260 }, desc: 'Reveal every site in the Vesper Shoals.' },
  { id: 'c02', name: 'Recover the Halcyon Core Sample', giver: 'Halcyon Trust', type: 'survey', target: 'halcyon-prime', need: 6, reward: { credits: 340, res: { data: 1 } }, desc: 'Harvest 6 resources on Halcyon Prime.' },
  { id: 'c03', name: 'First Light over Cindervale', giver: 'Ember Cartel', type: 'visit', target: 'cinder', need: 1, reward: { credits: 150 }, desc: 'Enter the Cinder Verge.' },
  { id: 'c04', name: 'Helium for the Long Dark', giver: 'Dockmaster Ilya', type: 'harvest', target: 'helium', need: 12, reward: { credits: 300 }, desc: 'Collect 12 Helium-3 anywhere.' },
  { id: 'c05', name: 'The Glassmere Survey', giver: 'Atlas Guild', type: 'survey', target: 'glassmere', need: 5, reward: { credits: 420, res: { aether: 1 } }, desc: 'Harvest 5 resources on Glassmere.' },
  { id: 'c06', name: 'Voices Under Thalassa', giver: 'Pelagic Institute', type: 'survey', target: 'thalassa', need: 6, reward: { credits: 460 }, desc: 'Harvest 6 resources on Thalassa.' },
  { id: 'c07', name: 'Xenometal Tithe', giver: 'Korrath Combine', type: 'harvest', target: 'xeno', need: 14, reward: { credits: 520 }, desc: 'Collect 14 Xenometal anywhere.' },
  { id: 'c08', name: 'Chart the Luminous Fen', giver: 'Atlas Guild', type: 'chart', target: 'fen', need: 1, reward: { credits: 560 }, desc: 'Reveal every site in the Luminous Fen.' },
  { id: 'c09', name: 'What Sleeps on Veyl', giver: 'Anonymous', type: 'survey', target: 'veyl', need: 4, reward: { credits: 640, res: { relic: 1 } }, desc: 'Harvest 4 resources on Veyl.' },
  { id: 'c10', name: 'Ears in the Dark', giver: 'Voidwatch', type: 'reveal', target: 'any', need: 2, reward: { credits: 480 }, desc: 'Reveal 2 hidden sites with resonance scans.' },
  { id: 'c11', name: 'The Fenlight Tithe', giver: 'Fen Wardens', type: 'harvest', target: 'bio', need: 16, reward: { credits: 600 }, desc: 'Collect 16 Bio Samples anywhere.' },
  { id: 'c12', name: 'Crown Jewels', giver: 'Ashen Court', type: 'harvest', target: 'aether', need: 12, reward: { credits: 700 }, desc: 'Collect 12 Aether Crystals anywhere.' },
  { id: 'c13', name: 'Chart the Ashen Crown', giver: 'Atlas Guild', type: 'chart', target: 'crown', need: 1, reward: { credits: 720 }, desc: 'Reveal every site in the Ashen Crown.' },
  { id: 'c14', name: 'Nullharbor Manifest', giver: 'Dockmaster Ilya', type: 'deliver', target: 'nullharbor', res: 'data', need: 5, reward: { credits: 800 }, desc: 'Dock at Nullharbor carrying 5 Data Cores.' },
  { id: 'c15', name: 'Storm Rider', giver: 'Voidwatch', type: 'anomaly', target: 'any', need: 3, reward: { credits: 540 }, desc: 'Resolve 3 anomalies.' },
  { id: 'c16', name: 'The Korrath Deep Cut', giver: 'Korrath Combine', type: 'survey', target: 'korrath-prime', need: 7, reward: { credits: 580 }, desc: 'Harvest 7 resources on Korrath Prime.' },
  { id: 'c17', name: 'Relics of the Burn', giver: 'Ashen Court', type: 'harvest', target: 'relic', need: 8, reward: { credits: 900 }, desc: 'Collect 8 Relic Shards anywhere.' },
  { id: 'c18', name: 'Chart the Whispering Void', giver: 'Voidwatch', type: 'chart', target: 'void', need: 1, reward: { credits: 1100 }, desc: 'Reveal every site in the Whispering Void.' },
  { id: 'c19', name: 'Pyrrhos Furnace Run', giver: 'Ember Cartel', type: 'survey', target: 'pyrrhos', need: 6, reward: { credits: 660 }, desc: 'Harvest 6 resources on Pyrrhos.' },
  { id: 'c20', name: 'The Listening Commission', giver: 'Anonymous', type: 'visit', target: 'void', need: 1, reward: { credits: 450 }, desc: 'Enter the Whispering Void.' },
  { id: 'c21', name: 'Data for the Guild Vault', giver: 'Atlas Guild', type: 'harvest', target: 'data', need: 14, reward: { credits: 620 }, desc: 'Collect 14 Data Cores anywhere.' },
  { id: 'c22', name: 'Eventide, Witnessed', giver: 'Fen Wardens', type: 'survey', target: 'eventide', need: 5, reward: { credits: 980, res: { bio: 2 } }, desc: 'Harvest 5 resources on Eventide.' },
  { id: 'c23', name: 'Full Chart of the Reach', giver: 'Atlas Guild', type: 'reveal', target: 'any', need: 4, reward: { credits: 850 }, desc: 'Reveal 4 hidden sites with resonance scans.' },
  { id: 'c24', name: 'The Gilded Recovery', giver: 'Halcyon Trust', type: 'deliver', target: 'kestrel-dock', res: 'relic', need: 4, reward: { credits: 1200 }, desc: 'Return to Kestrel Dock carrying 4 Relic Shards.' },
];
export const contractById = (id) => CONTRACTS.find((c) => c.id === id);

// Progress in [0..need] for a contract against the live expedition state.
export function contractProgress(G, c) {
  const s = G.stats;
  switch (c.type) {
    case 'chart': return G.chartedSystems[c.target] ? 1 : 0;
    case 'harvest': return Math.min(c.need, s.harvested[c.target] || 0);
    case 'survey': return Math.min(c.need, s.harvestedOn[c.target] || 0);
    case 'visit': return s.visitedSystems[c.target] ? 1 : 0;
    case 'reveal': return Math.min(c.need, s.revealed);
    case 'anomaly': return Math.min(c.need, s.anomaliesResolved);
    case 'deliver': return (G.atPlanet === c.target && (G.resources[c.res] || 0) >= c.need) ? c.need : Math.min(c.need, G.resources[c.res] || 0);
    default: return 0;
  }
}
export const contractDone = (G, c) => contractProgress(G, c) >= c.need;
