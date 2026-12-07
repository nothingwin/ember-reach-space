// anomaly-catalog.js — the 8 anomaly types. Each offers 2-3 choices; every
// choice is a gamble described by success/fail effect blocks, resolved in
// sim/anomaly-events.js. Effects: credits, fuel, hull, res {id: amount},
// reveal (hidden sites), chart (bonus score).
export const ANOMALIES = [
  { id: 'signal', name: 'MYSTERIOUS SIGNAL', icon: 'SIG', color: '#7fd4ff',
    text: 'A repeating signal in a dead band. It is counting down — or counting up.',
    choices: [
      { label: 'Answer the signal', hint: 'It may be a distress call… or a lure.', chance: 0.7, ok: { credits: 160, data: 2 }, fail: { hull: -12 } },
      { label: 'Triangulate and log it', hint: 'Safe. Sells well to the Atlas Guild.', chance: 1, ok: { credits: 60, data: 1 } },
      { label: 'Jam it and burn away', hint: 'Costs fuel, avoids the question.', chance: 1, ok: { fuel: -8 } },
    ] },
  { id: 'ruins', name: 'ANCIENT RUINS', icon: 'RUIN', color: '#ffd76a',
    text: 'Structures older than the Reach, half-buried and still warm.',
    choices: [
      { label: 'Excavate the vault', hint: 'Relics, if the floor holds.', chance: 0.65, ok: { relic: 3, credits: 120 }, fail: { hull: -15 } },
      { label: 'Scan from orbit', hint: 'Data cores from the survey sweep.', chance: 1, ok: { data: 2 } },
    ] },
  { id: 'storm', name: 'PLASMA STORM', icon: 'STRM', color: '#ff9d5c',
    text: 'A plasma front is rolling over your route, bright as a second sun.',
    choices: [
      { label: 'Ride the storm front', hint: 'Scoop helium-3 — if the hull agrees.', chance: 0.6, ok: { helium: 8, fuel: 14 }, fail: { hull: -20 } },
      { label: 'Detour around it', hint: 'Burn fuel, keep the paint.', chance: 1, ok: { fuel: -12 } },
    ] },
  { id: 'living', name: 'LIVING PLANET', icon: 'LIFE', color: '#7dff8a',
    text: 'The forest below rearranges itself into a shape like a hand. Waving?',
    choices: [
      { label: 'Land and commune', hint: 'Bio samples beyond price — or a trap of spores.', chance: 0.7, ok: { bio: 7, credits: 90 }, fail: { hull: -10 } },
      { label: 'Sample the spores from orbit', hint: 'A modest, safe harvest.', chance: 1, ok: { bio: 3 } },
    ] },
  { id: 'station', name: 'LOST STATION', icon: 'STN', color: '#8be9ff',
    text: 'A station that was never launched, docked to nothing, lights on.',
    choices: [
      { label: 'Board her', hint: 'Salvage and secrets aboard.', chance: 0.75, ok: { data: 3, xeno: 3, credits: 140 }, fail: { hull: -14 } },
      { label: 'Tow salvage from outside', hint: 'Slower, safer.', chance: 1, ok: { xeno: 2, credits: 70 } },
    ] },
  { id: 'gravity', name: 'GRAVITY WELL', icon: 'GRAV', color: '#c792ff',
    text: 'An uncharted gravity well is pulling the Kestrel off her line.',
    choices: [
      { label: 'Slingshot through it', hint: 'Free speed — if the math is right.', chance: 0.65, ok: { fuel: 18, credits: 80 }, fail: { hull: -16 } },
      { label: 'Burn hard against it', hint: 'Fuel for certainty.', chance: 1, ok: { fuel: -14 } },
    ] },
  { id: 'comet', name: 'ROGUE COMET', icon: 'COMT', color: '#aef3ff',
    text: 'A rogue comet crosses your bow, tail full of aether ice.',
    choices: [
      { label: 'Match velocity and mine the tail', hint: 'Aether crystals for the bold.', chance: 0.7, ok: { aether: 6 }, fail: { hull: -12 } },
      { label: 'Photograph and log it', hint: 'The Guild pays for comet charts.', chance: 1, ok: { credits: 85, data: 1 } },
    ] },
  { id: 'void', name: 'WHISPERING VOID', icon: 'VOID', color: '#ff6ad5',
    text: 'The comms fill with a whisper that knows the ship\'s name.',
    choices: [
      { label: 'Listen to the end', hint: 'It offers coordinates. It asks a price.', chance: 0.55, ok: { relic: 4, reveal: 1 }, fail: { hull: -18 } },
      { label: 'Cut comms and run dark', hint: 'Whatever it was, it keeps it.', chance: 1, ok: { fuel: -6 } },
    ] },
];
export const anomalyById = (id) => ANOMALIES.find((a) => a.id === id);
