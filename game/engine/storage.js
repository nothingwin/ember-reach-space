// engine/storage.js — localStorage save for EMBER REACH meta-progression.
const KEY = 'ember-reach-save-v1';
export function loadSave() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultSave();
    const parsed = JSON.parse(raw);
    return { ...defaultSave(), ...parsed, meta: { ...defaultSave().meta, ...(parsed.meta || {}) } };
  } catch {
    return defaultSave();
  }
}
export function defaultSave() {
  return {
    bestScore: 0,
    bestGrade: '—',
    totalCredits: 0,
    expeditions: 0,
    systemsMapped: 0,
    discoveries: [],
    upgradesOwned: [],
    muted: false,
    endlessUnlocked: false,
  };
}
export function persistSave(save) {
  try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* storage unavailable */ }
}
export function recordDiscovery(save, entry) {
  if (!save.discoveries.some((d) => d.id === entry.id)) {
    save.discoveries.push(entry);
    persistSave(save);
  }
}
export function clearSave() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}
