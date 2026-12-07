// resource-defs.js — the six survey resources plus ship vitals.
// Every resource has a HUD colour, a two-letter glyph and a credit value.
export const RESOURCES = [
  { id: 'aether', name: 'Aether Crystals', glyph: 'AE', color: '#8be9ff', value: 42 },
  { id: 'helium', name: 'Helium-3', glyph: 'HE', color: '#ffd76a', value: 18 },
  { id: 'xeno', name: 'Xenometal', glyph: 'XE', color: '#ff9d5c', value: 26 },
  { id: 'bio', name: 'Bio Samples', glyph: 'BI', color: '#7dff8a', value: 22 },
  { id: 'data', name: 'Data Cores', glyph: 'DA', color: '#c792ff', value: 30 },
  { id: 'relic', name: 'Relic Shards', glyph: 'RE', color: '#ff6ad5', value: 65 },
];
export const resourceById = (id) => RESOURCES.find((r) => r.id === id);
export const emptyResources = () => ({ aether: 0, helium: 0, xeno: 0, bio: 0, data: 0, relic: 0 });
// Helium-3 doubles as fuel feedstock: 1 unit refines into 6 fuel at any dock.
export const HELIUM_FUEL_RATE = 6;
