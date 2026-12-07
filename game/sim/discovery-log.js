// discovery-log.js — the dated ship's log shown on the map and results.
// Entries are capped; the newest is first. Every entry is a named event.
export function makeLog() {
  const entries = [];
  return {
    entries,
    add(G, tag, text) {
      entries.unshift({ day: G.day, tag, text });
      if (entries.length > 40) entries.pop();
    },
  };
}
export function seedLog(G) {
  G.log.add(G, 'DEPARTURE', 'Kestrel departs Kestrel Dock. The Long Survey begins: nine systems to chart.');
  G.log.add(G, 'ORDERS', 'Atlas Guild charter accepted — chart the Reach, bring back what the dark is hiding.');
}
