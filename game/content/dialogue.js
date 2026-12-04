// content/dialogue.js — captain barks for arrivals, harvests and close calls.
export const BARKS = {
  arrival: [
    'Another world. Another chance.',
    'Sensors up. Eyes open.',
    'The Reach keeps its secrets close.',
  ],
  harvest: [
    'That one is coming home with us.',
    'Hold is getting heavier. Good heavy.',
    'Log it. Every gram counts.',
  ],
  lowFuel: [
    'Fuel gauge is lying to me. It has to be.',
    'We fly careful from here on.',
  ],
  lowHull: [
    'Hull is singing. Not a happy song.',
    'One more hit and we are a debris field.',
  ],
};
export function bark(kind, seed) {
  const lines = BARKS[kind] || BARKS.arrival;
  return lines[seed % lines.length];
}
