// save.js — localStorage persistence for meta-progression only. A run in
// progress is never saved: the Reach does not forgive, but records remain.
import { defaultMeta } from '../sim/meta-progression.js';
const KEY = 'ember-reach-long-survey-v3';
export function loadMeta() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultMeta();
    const parsed = JSON.parse(raw);
    const meta = { ...defaultMeta(), ...parsed, legacy: { ...defaultMeta().legacy, ...(parsed.legacy || {}) } };
    return meta;
  } catch { return defaultMeta(); }
}
export function saveMeta(meta) {
  try { localStorage.setItem(KEY, JSON.stringify(meta)); } catch { /* private mode: play on */ }
}
