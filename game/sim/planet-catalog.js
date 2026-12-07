// planet-catalog.js — twenty named planets and sites, each with a distinct
// procedural look (see render/planet-painter.js), yields and hazard rating.
// hidden: true sites only appear after a resonance scan reveals them.
export const PLANETS = [
  { id: 'kestrel-dock', name: 'Kestrel Dock', system: 'ember', type: 'station', x: 262, y: 96, r: 13, hazard: 0, hidden: false, yields: { data: 3 }, desc: 'Home dock and refit yard of the survey ship Kestrel.' },
  { id: 'cindervale', name: 'Cindervale', system: 'ember', type: 'lava', x: 322, y: 208, r: 17, hazard: 2, hidden: false, yields: { helium: 5, xeno: 2 }, desc: 'Young lava world; helium-3 vents along the fissures.' },
  { id: 'vespera', name: 'Vespera', system: 'vesper', type: 'ocean', x: 420, y: 74, r: 16, hazard: 2, hidden: false, yields: { bio: 5, helium: 2 }, desc: 'Warm shallows full of drifting reef colonies.' },
  { id: 'shoal-k7', name: 'Shoal Fragment K-7', system: 'vesper', type: 'asteroid', x: 505, y: 152, r: 14, hazard: 3, hidden: true, yields: { xeno: 6, relic: 1 }, desc: 'A freighter graveyard folded into one rock.' },
  { id: 'halcyon-prime', name: 'Halcyon Prime', system: 'halcyon', type: 'jungle', x: 618, y: 92, r: 18, hazard: 3, hidden: false, yields: { bio: 7, aether: 2 }, desc: 'Canopy seas under a slow green sun.' },
  { id: 'aurora-giant', name: 'Aurora Giant', system: 'halcyon', type: 'gasgiant', x: 705, y: 182, r: 22, hazard: 4, hidden: false, yields: { helium: 9 }, desc: 'Ringed giant; skim the rings for helium-3.' },
  { id: 'pyrrhos', name: 'Pyrrhos', system: 'cinder', type: 'lava', x: 690, y: 240, r: 17, hazard: 6, hidden: false, yields: { xeno: 6, helium: 4 }, desc: 'Fissures glow for a thousand kilometres.' },
  { id: 'glassmere', name: 'Glassmere', system: 'cinder', type: 'crystal', x: 762, y: 308, r: 16, hazard: 5, hidden: false, yields: { aether: 7, relic: 2 }, desc: 'Aether crystals grow like frost on black glass.' },
  { id: 'thalassa', name: 'Thalassa', system: 'thalassa', type: 'ocean', x: 272, y: 308, r: 19, hazard: 4, hidden: false, yields: { bio: 6, helium: 4 }, desc: 'No land at all. The survey buoys sing at night.' },
  { id: 'pelagia', name: 'Pelagia Minor', system: 'thalassa', type: 'ice', x: 338, y: 392, r: 15, hazard: 4, hidden: false, yields: { data: 4, bio: 3 }, desc: 'Cracked ice over a black, warm sea.' },
  { id: 'korrath-prime', name: 'Korrath Prime', system: 'korrath', type: 'desert', x: 445, y: 292, r: 18, hazard: 5, hidden: false, yields: { xeno: 7, data: 2 }, desc: 'Dune seas hiding xenometal seams.' },
  { id: 'rusthaven', name: 'Rusthaven', system: 'korrath', type: 'asteroid', x: 528, y: 372, r: 14, hazard: 5, hidden: true, yields: { xeno: 5, data: 3 }, desc: 'A shattered depot moon, still transmitting.' },
  { id: 'fenlight', name: 'Fenlight', system: 'fen', type: 'living', x: 618, y: 305, r: 18, hazard: 6, hidden: false, yields: { bio: 9, aether: 3 }, desc: 'A living world; its forests pulse with light.' },
  { id: 'sporefall', name: 'Sporefall', system: 'fen', type: 'jungle', x: 700, y: 388, r: 16, hazard: 6, hidden: false, yields: { bio: 6, relic: 2 }, desc: 'Spore rain, all year, in colours with no names.' },
  { id: 'crown-of-ash', name: 'Crown of Ash', system: 'crown', type: 'crystal', x: 872, y: 408, r: 17, hazard: 8, hidden: false, yields: { aether: 9, relic: 3 }, desc: 'Crystal spires tall as weather systems.' },
  { id: 'veyl', name: 'Veyl', system: 'crown', type: 'ice', x: 940, y: 478, r: 15, hazard: 7, hidden: false, yields: { data: 6, relic: 2 }, desc: 'Ice world; something is buried in a perfect circle.' },
  { id: 'listening-stone', name: 'The Listening Stone', system: 'void', type: 'crystal', x: 415, y: 472, r: 15, hazard: 9, hidden: true, yields: { relic: 6, aether: 4 }, desc: 'A monolith that repeats your own transmissions.' },
  { id: 'nullharbor', name: 'Nullharbor', system: 'void', type: 'station', x: 548, y: 470, r: 14, hazard: 8, hidden: false, yields: { data: 8, relic: 3 }, desc: 'A station with no crew and all lights on.' },
  { id: 'eventide', name: 'Eventide', system: 'void', type: 'living', x: 478, y: 552, r: 17, hazard: 10, hidden: false, yields: { bio: 8, relic: 4 }, desc: 'The dark side is bioluminescent. It watches back.' },
  { id: 'gilded-hulk', name: 'The Gilded Hulk', system: 'void', type: 'station', x: 600, y: 540, r: 13, hazard: 9, hidden: true, yields: { relic: 7, data: 4 }, desc: 'A treasure barge lost since the Burn.' },
];
export const planetById = (id) => PLANETS.find((p) => p.id === id);
export const planetsInSystem = (sysId) => PLANETS.filter((p) => p.system === sysId);
