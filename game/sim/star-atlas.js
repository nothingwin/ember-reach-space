// star-atlas.js — charting math for the atlas/codex: a system is charted
// when every site in it has been revealed (hidden ones included), and its
// chart % blends reveals with surface survey percentages.
import { SYSTEMS } from './galaxy-map-data.js';
import { PLANETS, planetsInSystem } from './planet-catalog.js';

export function siteKnown(G, p) { return !p.hidden || !!G.revealed[p.id]; }
export function systemChartPct(G, sysId) {
  const sites = planetsInSystem(sysId);
  if (!sites.length) return 0;
  let sum = 0;
  for (const p of sites) {
    if (!siteKnown(G, p) && !G.visited[p.id]) continue;
    // Known but unvisited is worth a fifth; a visit anchors the chart and
    // surface survey fills the rest.
    sum += G.visited[p.id] ? 45 + (G.surveyed[p.id] || 0) * 0.55 : 20;
  }
  return Math.round(sum / sites.length);
}
export function refreshCharted(G) {
  for (const s of SYSTEMS) {
    const sites = planetsInSystem(s.id);
    const allKnown = sites.every((p) => (siteKnown(G, p) || G.visited[p.id]) && G.visited[p.id]);
    if (allKnown && !G.chartedSystems[s.id]) {
      G.chartedSystems[s.id] = true;
      G.discoveries.push({ name: `${s.name} — FULLY CHARTED`, kind: 'System charted', day: G.day });
      G.log.add(G, 'SYSTEM CHARTED', `${s.name} fully charted. The Atlas Guild updates the master chart.`);
      G.toast(G, `SYSTEM CHARTED — ${s.name}`);
      G.sfx.chart();
    }
  }
}
export function atlasTotals(G) {
  const charted = SYSTEMS.filter((s) => G.chartedSystems[s.id]).length;
  const known = PLANETS.filter((p) => siteKnown(G, p) || G.visited[p.id]).length;
  return { charted, systems: SYSTEMS.length, known, sites: PLANETS.length, pct: Math.round((known / PLANETS.length) * 100) };
}
