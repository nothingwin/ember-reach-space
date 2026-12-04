// content/anomalies-data.js — five anomaly types with risk/reward choices.
export const ANOMALIES = [
  { id: 'signal', name: 'MYSTERIOUS SIGNAL', color: '#6ee7ff',
    desc: 'A repeating prime-number pulse from a dead relay. Someone — or something — is still counting.',
    choices: [
      { label: 'Answer the signal', risk: 0.35, reward: { aether: 30, credits: 150 }, text: 'The pulse resolves into a star chart. A cache location!' },
      { label: 'Record and move on', risk: 0, reward: { credits: 60 }, text: 'Logged. The signal keeps counting behind you.' },
    ] },
  { id: 'ruins', name: 'ANCIENT RUINS', color: '#ffd166',
    desc: 'Stone arches older than any colony, carved with a language no database knows.',
    choices: [
      { label: 'Excavate the vault', risk: 0.45, reward: { xeno: 35, aether: 20, credits: 200 }, text: 'The vault opens. Xenometal ingots, stacked like firewood.' },
      { label: 'Photograph only', risk: 0, reward: { credits: 80 }, text: 'The survey pays for the photos. The vault stays shut.' },
    ] },
  { id: 'storm', name: 'PLASMA STORM', color: '#ff4d5e',
    desc: 'A storm of charged plasma is rolling across the system. It could fry the ship — or charge it.',
    choices: [
      { label: 'Ride the storm', risk: 0.5, reward: { helium: 40, credits: 120 }, text: 'The collectors drink deep. Tanks overflow with helium-3.' },
      { label: 'Shelter behind a moon', risk: 0, reward: { credits: 20 }, text: 'You wait it out. A day passes. The storm moves on.' },
    ] },
  { id: 'living', name: 'LIVING PLANET', color: '#7dff9e',
    desc: 'The ground breathes. The whole planet is one organism, and it has noticed you.',
    choices: [
      { label: 'Take a tissue sample', risk: 0.4, reward: { bio: 45, credits: 180 }, text: 'The planet offers a sample — willingly, it seems.' },
      { label: 'Leave it in peace', risk: 0, reward: { credits: 50 }, text: 'You withdraw. The breathing slows. Something like gratitude.' },
    ] },
  { id: 'station', name: 'LOST STATION', color: '#c77dff',
    desc: 'A station with no transponder, no lights, and one open airlock. The manifest lists a crew of nine.',
    choices: [
      { label: 'Board the station', risk: 0.55, reward: { credits: 300, xeno: 25 }, text: 'No crew. But the vault holds the payroll — and a log that ends mid-sentence.' },
      { label: 'Tow the cargo pod', risk: 0.15, reward: { credits: 120 }, text: 'You take the external pod and leave the mystery sealed.' },
    ] },
];
export function anomalyById(id) { return ANOMALIES.find((a) => a.id === id); }
