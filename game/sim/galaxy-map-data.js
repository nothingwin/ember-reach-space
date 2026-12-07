// galaxy-map-data.js — the nine named star systems of the Ember Reach.
// Outer systems are richer and more dangerous: the map rewards going further.
// Positions keep every system clear of the HUD panels (left contracts/log
// panels and the right discovery log) so all nine names read in one frame.
export const SYSTEMS = [
  { id: 'ember',    name: 'EMBER PRIME',     x: 285, y: 160, color: '#ffb347', hazard: 1, wealth: 1, lore: 'Home port. The Reach was lit from here.' },
  { id: 'vesper',   name: 'VESPER SHOALS',   x: 455, y: 126, color: '#7fd4ff', hazard: 2, wealth: 2, lore: 'Tide-locked shoals of drowned freighters.' },
  { id: 'halcyon',  name: 'HALCYON DRIFT',   x: 655, y: 130, color: '#9fe870', hazard: 3, wealth: 2, lore: 'Slow green giant country, rich in bio-signs.' },
  { id: 'cinder',   name: 'CINDER VERGE',    x: 745, y: 262, color: '#ff7a59', hazard: 5, wealth: 3, lore: 'Worlds still cooling from the Burn.' },
  { id: 'thalassa', name: 'THALASSA DEEP',   x: 300, y: 345, color: '#59b7ff', hazard: 3, wealth: 3, lore: 'One endless ocean, things beneath it.' },
  { id: 'korrath',  name: 'KORRATH WASTES',  x: 480, y: 330, color: '#ffd76a', hazard: 4, wealth: 3, lore: 'Dust, wrecks and xenometal seams.' },
  { id: 'fen',      name: 'LUMINOUS FEN',    x: 655, y: 345, color: '#7dffce', hazard: 5, wealth: 4, lore: 'The planets here are alive and aware of it.' },
  { id: 'crown',    name: 'ASHEN CROWN',     x: 905, y: 440, color: '#d9c8ff', hazard: 7, wealth: 4, lore: 'Crystal crowns over frozen graves.' },
  { id: 'void',     name: 'WHISPERING VOID', x: 480, y: 505, color: '#c792ff', hazard: 9, wealth: 5, lore: 'Charts end here. The dark answers back.' },
];
export const systemById = (id) => SYSTEMS.find((s) => s.id === id);
