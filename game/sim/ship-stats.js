// ship-stats.js — derives the Kestrel's live stats from base values plus
// installed upgrades (and permanent legacy bonuses from meta-progression).
// Effect kinds: thrust/topSpeed/drillYield/drillSpeed scale multiplicatively;
// cargo/tank/hullMax/scanRadius add flat amounts; armor, fuelEff, bioValue
// and chartBonus add fractional points; scanCd adds seconds (may be negative).
import { UPGRADES } from './upgrade-catalog.js';
export const BASE_STATS = {
  thrust: 150, topSpeed: 118, hullMax: 100, armor: 0, cargo: 26,
  scanRadius: 120, scanCd: 6, drillYield: 1, drillSpeed: 1,
  tank: 120, fuelEff: 0, bioValue: 0, chartBonus: 0,
};
const MULTIPLICATIVE = ['thrust', 'topSpeed', 'drillYield', 'drillSpeed'];
const FLAT = ['cargo', 'tank', 'hullMax', 'scanRadius'];
export function deriveStats(G) {
  const st = { ...BASE_STATS };
  for (const u of UPGRADES) {
    if (!G.upgrades[u.id]) continue;
    for (const [k, v] of Object.entries(u.fx)) {
      if (MULTIPLICATIVE.includes(k)) st[k] *= 1 + v;
      else if (FLAT.includes(k)) st[k] += v;
      else if (k === 'scanCd') st.scanCd += v;
      else st[k] = (st[k] || 0) + v; // armor, fuelEff, bioValue, chartBonus
    }
  }
  st.armor = Math.min(0.75, st.armor);
  st.fuelEff = Math.min(0.6, st.fuelEff);
  st.scanCd = Math.max(2, st.scanCd);
  if (G.meta.legacy.hullPlating) st.hullMax += 10 * G.meta.legacy.hullPlating;
  if (G.meta.legacy.resonanceTuning) st.scanRadius += 15 * G.meta.legacy.resonanceTuning;
  return st;
}
export const cargoUsed = (G) => Object.values(G.resources).reduce((a, b) => a + b, 0);
