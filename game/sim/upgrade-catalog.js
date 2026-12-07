// upgrade-catalog.js — 22 ship upgrades in 6 categories. Buying one changes
// the derived stats in ship-stats.js and the ship's drawn silhouette.
export const UPGRADE_CATEGORIES = [
  { id: 'drive', name: 'DRIVE', color: '#7fd4ff' },
  { id: 'shields', name: 'SHIELDS', color: '#8be9ff' },
  { id: 'cargo', name: 'CARGO', color: '#ffd76a' },
  { id: 'sensors', name: 'SENSORS', color: '#c792ff' },
  { id: 'drill', name: 'DRILL', color: '#ff9d5c' },
  { id: 'tanks', name: 'TANKS', color: '#7dff8a' },
];
export const UPGRADES = [
  { id: 'ion-thrusters', cat: 'drive', name: 'Ion Thrusters II', cost: 220, res: {}, fx: { thrust: 0.25 }, blurb: '+25% thrust' },
  { id: 'vector-vanes', cat: 'drive', name: 'Vector Vanes', cost: 340, res: { xeno: 2 }, fx: { topSpeed: 0.2, thrust: 0.1 }, blurb: '+20% top speed' },
  { id: 'plasma-drive', cat: 'drive', name: 'Plasma Drive', cost: 620, res: { helium: 4 }, fx: { thrust: 0.45, fuelEff: 0.1 }, blurb: '+45% thrust' },
  { id: 'ember-ramjet', cat: 'drive', name: 'Ember Ramjet', cost: 1150, res: { xeno: 5, aether: 2 }, fx: { topSpeed: 0.45, fuelEff: 0.25 }, blurb: 'Ramjet: fast, thrifty' },
  { id: 'deflector-mesh', cat: 'shields', name: 'Deflector Mesh', cost: 200, res: {}, fx: { armor: 0.15 }, blurb: '-15% hull damage' },
  { id: 'aegis-plating', cat: 'shields', name: 'Aegis Plating', cost: 480, res: { xeno: 3 }, fx: { hullMax: 25, armor: 0.1 }, blurb: '+25 hull, -10% dmg' },
  { id: 'storm-ward', cat: 'shields', name: 'Storm Ward', cost: 760, res: { aether: 3 }, fx: { armor: 0.3 }, blurb: '-30% hull damage' },
  { id: 'void-aegis', cat: 'shields', name: 'Void Aegis', cost: 1400, res: { relic: 2, xeno: 4 }, fx: { hullMax: 50, armor: 0.25 }, blurb: '+50 hull, -25% dmg' },
  { id: 'expanded-hold', cat: 'cargo', name: 'Expanded Hold', cost: 180, res: {}, fx: { cargo: 14 }, blurb: '+14 cargo' },
  { id: 'cryo-pods', cat: 'cargo', name: 'Cryo Pods', cost: 420, res: { bio: 3 }, fx: { cargo: 12, bioValue: 0.3 }, blurb: '+12 cargo, bio +30%' },
  { id: 'ore-bays', cat: 'cargo', name: 'Ore Bays', cost: 560, res: { xeno: 3 }, fx: { cargo: 22 }, blurb: '+22 cargo' },
  { id: 'quantum-manifest', cat: 'cargo', name: 'Quantum Manifest', cost: 1250, res: { data: 5 }, fx: { cargo: 40 }, blurb: '+40 cargo' },
  { id: 'deep-scanner', cat: 'sensors', name: 'Deep Scanner', cost: 260, res: {}, fx: { scanRadius: 60 }, blurb: '+60 scan radius' },
  { id: 'resonance-array', cat: 'sensors', name: 'Resonance Array', cost: 540, res: { aether: 3 }, fx: { scanRadius: 90, scanCd: -1.2 }, blurb: 'Wider, faster scans' },
  { id: 'cartographers-lens', cat: 'sensors', name: 'Cartographer Lens', cost: 880, res: { data: 4 }, fx: { scanRadius: 60, chartBonus: 0.5 }, blurb: '+50% chart score' },
  { id: 'void-listener', cat: 'sensors', name: 'Void Listener', cost: 1500, res: { relic: 3 }, fx: { scanRadius: 130, scanCd: -2 }, blurb: 'Hears the Void sites' },
  { id: 'laser-drill', cat: 'drill', name: 'Laser Drill', cost: 240, res: {}, fx: { drillYield: 0.3 }, blurb: '+30% yield' },
  { id: 'plasma-cutter', cat: 'drill', name: 'Plasma Cutter', cost: 580, res: { helium: 3 }, fx: { drillYield: 0.35, drillSpeed: 0.3 }, blurb: 'Faster, richer cuts' },
  { id: 'core-extractor', cat: 'drill', name: 'Core Extractor', cost: 1180, res: { xeno: 4, aether: 2 }, fx: { drillYield: 0.7 }, blurb: '+70% yield' },
  { id: 'aux-tank', cat: 'tanks', name: 'Auxiliary Tank', cost: 210, res: {}, fx: { tank: 40 }, blurb: '+40 fuel capacity' },
  { id: 'siphon-scoops', cat: 'tanks', name: 'Siphon Scoops', cost: 520, res: { helium: 2 }, fx: { tank: 30, fuelEff: 0.2 }, blurb: '+30 tank, -20% burn' },
  { id: 'stellar-reservoir', cat: 'tanks', name: 'Stellar Reservoir', cost: 1080, res: { xeno: 3, helium: 4 }, fx: { tank: 90 }, blurb: '+90 fuel capacity' },
];
export const upgradeById = (id) => UPGRADES.find((u) => u.id === id);
