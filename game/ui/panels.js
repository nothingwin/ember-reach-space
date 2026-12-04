// ui/panels.js — side panels: planet briefing and system info (DOM overlay cards).
export function planetBriefHtml(planet, system, fuelCost, days) {
  const res = Object.entries(planet.res).filter(([, v]) => v > 0)
    .map(([k, v]) => `${k.toUpperCase()} ${v}`).join(' · ') || 'No resources';
  return `
    <h2>${planet.name} — ${planet.kind.toUpperCase()}</h2>
    <p>${planet.desc}</p>
    <table>
      <tr><th>SYSTEM</th><td>${system.name}</td></tr>
      <tr><th>RESOURCES</th><td>${res}</td></tr>
      <tr><th>HAZARD</th><td>${planet.hazard} (level ${planet.hazardLevel})</td></tr>
      <tr><th>TRAVEL</th><td>${fuelCost} fuel · ${days} day${days > 1 ? 's' : ''}</td></tr>
    </table>
    <button data-act="fly">FLY HERE</button>
    <button data-act="close" class="ghost">CANCEL</button>`;
}
export function systemInfoHtml(system, planets, mapped) {
  const rows = planets.map((p) => `<tr><td>${p.name}</td><td>${p.kind}</td><td>${p.visited ? '✓ VISITED' : '—'}</td></tr>`).join('');
  return `
    <h2>${system.name}</h2>
    <p>${system.desc}</p>
    <p>Status: <b>${mapped ? 'MAPPED ✓' : 'UNMAPPED'}</b> · Danger: ${['—', 'LOW', 'MODERATE', 'HIGH', 'EXTREME'][system.danger]}</p>
    <table><tr><th>PLANET</th><th>TYPE</th><th>STATUS</th></tr>${rows}</table>
    <button data-act="close">CLOSE</button>`;
}
export function anomalyHtml(anomaly, decoder) {
  const choices = anomaly.choices.map((c, i) => {
    const risk = !decoder ? 'RISK: UNKNOWN' : c.risk === 0 ? 'RISK: NONE' : c.risk < 0.4 ? 'RISK: LOW' : c.risk < 0.5 ? 'RISK: HIGH' : 'RISK: EXTREME';
    return `<button data-act="anom-${i}">${c.label} — ${risk}</button>`;
  }).join('');
  return `
    <h2 style="color:${anomaly.color}">⚠ ${anomaly.name}</h2>
    <p>${anomaly.desc}</p>
    ${choices}
    <button data-act="close" class="ghost">IGNORE</button>`;
}
