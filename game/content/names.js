// content/names.js — flavor names for discoveries, captains and derelict logs.
export const CAPTAIN_NAMES = ['Captain Ilya Voss', 'Captain Mara Quinn', 'Captain Dario Fen', 'Captain Sable Okafor'];
export const DISCOVERY_FLAVOR = [
  'A crystal that hums in B-flat.',
  'A fossil of something with too many eyes.',
  'A beacon still broadcasting a lullaby.',
  'A crater shaped exactly like a fingerprint.',
  'A river of glass, frozen mid-flow.',
  'A door in the rock. No handle. No hinges.',
  'A seed that grows toward the ship, not the sun.',
  'A coin from a colony that never existed.',
];
export const LOG_LINES = [
  'Day one. The Reach is beautiful and it wants us dead.',
  'Fuel is a decision. Every burn is a promise.',
  'The old charts lie. The good charts lie less.',
  'If the planet is singing, record it before you land.',
  'Never trust a quiet station.',
  'Aether in the hold, hull at ninety percent. We press on.',
];
export function flavorFor(seed) { return DISCOVERY_FLAVOR[seed % DISCOVERY_FLAVOR.length]; }
