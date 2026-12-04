// content/upgrades-data.js — eighteen ship upgrades for the Kestrel.
export const UPGRADES = [
  { id: 'ion1', name: 'Ion Drive Mk I', cat: 'Engine', cost: 120, res: {}, desc: '+25% thrust. The Kestrel stops wallowing.', effect: { thrust: 0.25 } },
  { id: 'ion2', name: 'Ion Drive Mk II', cat: 'Engine', cost: 420, res: { xeno: 20 }, desc: '+30% thrust, −10% fuel burn.', req: 'ion1', effect: { thrust: 0.3, fuelSave: 0.1 } },
  { id: 'burner', name: 'Afterburner', cat: 'Engine', cost: 650, res: { helium: 25 }, desc: 'Hold SHIFT for a fuel-hungry speed burst.', req: 'ion1', effect: { boost: true } },
  { id: 'shield1', name: 'Ablative Shielding', cat: 'Shield', cost: 150, res: {}, desc: '+30 max hull. Plates that die so you do not.', effect: { hull: 30 } },
  { id: 'shield2', name: 'Aether Ward', cat: 'Shield', cost: 500, res: { aether: 25 }, desc: 'Halves anomaly and hazard damage.', req: 'shield1', effect: { ward: true } },
  { id: 'shield3', name: 'Regenerative Hull', cat: 'Shield', cost: 900, res: { aether: 40, xeno: 30 }, desc: 'Hull slowly repairs itself in flight.', req: 'shield2', effect: { regen: true } },
  { id: 'cargo1', name: 'Expanded Hold', cat: 'Cargo', cost: 140, res: {}, desc: '+80 cargo capacity.', effect: { cargo: 80 } },
  { id: 'cargo2', name: 'Compression Racks', cat: 'Cargo', cost: 480, res: { xeno: 25 }, desc: '+120 cargo, harvests worth +15%.', req: 'cargo1', effect: { cargo: 120, harvestBonus: 0.15 } },
  { id: 'tank1', name: 'Aux Fuel Tank', cat: 'Fuel', cost: 160, res: {}, desc: '+40 max fuel.', effect: { fuel: 40 } },
  { id: 'tank2', name: 'Helium Scoop', cat: 'Fuel', cost: 550, res: { helium: 30 }, desc: 'Refine helium-3 into fuel anywhere, 1:1.', req: 'tank1', effect: { scoop: true } },
  { id: 'tank3', name: 'Deep Reserve', cat: 'Fuel', cost: 800, res: { helium: 40 }, desc: '+80 max fuel.', req: 'tank2', effect: { fuel: 80 } },
  { id: 'sensor1', name: 'Long-Range Sensors', cat: 'Sensor', cost: 180, res: {}, desc: 'Reveal planet yields on the map. Anomalies appear sooner.', effect: { sensors: 1 } },
  { id: 'sensor2', name: 'Anomaly Decoder', cat: 'Sensor', cost: 600, res: { aether: 30 }, desc: 'Anomaly choices show their risk before you commit.', req: 'sensor1', effect: { decoder: true } },
  { id: 'sensor3', name: 'Deep Scan Array', cat: 'Sensor', cost: 950, res: { aether: 50, bio: 20 }, desc: 'Hidden rich nodes appear on every surface.', req: 'sensor2', effect: { deepScan: true } },
  { id: 'drill1', name: 'Plasma Drill', cat: 'Drill', cost: 200, res: {}, desc: 'Harvest nodes yield +25%.', effect: { drill: 0.25 } },
  { id: 'drill2', name: 'Resonance Drill', cat: 'Drill', cost: 700, res: { xeno: 35 }, desc: 'Harvest nodes yield +40% and never jam.', req: 'drill1', effect: { drill: 0.4 } },
  { id: 'lab1', name: 'Bio-Lab', cat: 'Lab', cost: 350, res: { bio: 20 }, desc: 'Bio samples sell for double credits.', effect: { bioValue: 2 } },
  { id: 'lab2', name: 'Aether Reactor', cat: 'Lab', cost: 1200, res: { aether: 60, helium: 30 }, desc: 'Aether slowly converts to credits in flight. Endgame engine.', req: 'lab1', effect: { reactor: true } },
];
export function upgradeById(id) { return UPGRADES.find((u) => u.id === id); }
export function upgradeCategories() { return [...new Set(UPGRADES.map((u) => u.cat))]; }
