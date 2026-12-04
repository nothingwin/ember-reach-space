// content/systems.js — the seven star systems of the Ember Reach cluster.
export const SYSTEMS = [
  { id: 'ember', name: 'EMBER PRIME', star: 'Red Giant', color: '#ff5a2a', x: 640, y: 400,
    desc: 'The dying heart of the cluster. Its flare cycles strip hull plating — and expose rich aether seams.',
    danger: 2, fuelCost: 0 },
  { id: 'cinder', name: 'CINDER GATE', star: 'Orange Dwarf', color: '#ff9a3d', x: 300, y: 200,
    desc: 'A toll-gate system of scorched asteroids. Old survey beacons still blink here.',
    danger: 1, fuelCost: 12 },
  { id: 'hollow', name: 'HOLLOW VEIL', star: 'White Dwarf', color: '#dfe9ff', x: 980, y: 190,
    desc: 'A collapsed star wrapped in dust. Sensors go blind; the salvage is worth the risk.',
    danger: 3, fuelCost: 18 },
  { id: 'tide', name: 'TIDELOCK', star: 'Yellow Star', color: '#ffd166', x: 210, y: 560,
    desc: 'One face forever sunlit, one frozen. The twilight band blooms with bio-luminescent life.',
    danger: 1, fuelCost: 14 },
  { id: 'pale', name: 'PALE CHOIR', star: 'Blue Giant', color: '#6ee7ff', x: 1060, y: 560,
    desc: 'A choir of ice moons singing radio static. Something answers the songs.',
    danger: 2, fuelCost: 22 },
  { id: 'ash', name: 'ASHEN FIELD', star: 'Brown Dwarf', color: '#b08968', x: 470, y: 120,
    desc: 'A failed star choked in ash clouds. Xenometal veins run thick under the dust.',
    danger: 2, fuelCost: 16 },
  { id: 'far', name: 'FAR LANTERN', star: 'Neutron Star', color: '#c77dff', x: 830, y: 660,
    desc: 'The farthest lantern. Its pulse hides the richest deposits in the Reach — and the oldest ruins.',
    danger: 4, fuelCost: 28 },
];
export function systemById(id) { return SYSTEMS.find((s) => s.id === id); }
export function systemDangerLabel(d) {
  return ['—', 'LOW', 'MODERATE', 'HIGH', 'EXTREME'][d] || '—';
}
