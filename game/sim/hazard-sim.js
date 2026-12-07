// hazard-sim.js — surface hazards: storms, vents and creatures by biome.
// A hazard event warns first, then strikes: shields (armor) reduce damage.
export function hazardKindFor(biome) {
  return {
    lava: { name: 'MAGMA VENT ERUPTION', color: '#ff7a59' },
    ice: { name: 'CRYO STORM FRONT', color: '#aef3ff' },
    crystal: { name: 'AETHER RESONANCE SPIKE', color: '#8be9ff' },
    ocean: { name: 'ABYSSAL SURGE', color: '#59b7ff' },
    desert: { name: 'GLASS DUST STORM', color: '#ffd76a' },
    jungle: { name: 'SPORE BLOOM', color: '#7dff8a' },
    living: { name: 'THE PLANET OBJECTS', color: '#7dffce' },
    asteroid: { name: 'MICROMETEOR SHOWER', color: '#d9c8ff' },
    station: { name: 'REACTOR FLARE', color: '#ffb347' },
    gasgiant: { name: 'RING SHEAR STORM', color: '#c792ff' },
  }[biome] || { name: 'SOLAR FLARE', color: '#ffb347' };
}
export function stepHazards(G, dt) {
  const S = G.surface; if (!S) return;
  S.storm -= dt;
  if (S.storm < 3 && S.stormWarn === 0) { S.stormWarn = 1; G.sfx.warn(); }
  if (S.storm <= 0) {
    const base = 4 + S.planet.hazard * 1.6;
    const dmg = Math.max(1, Math.round(base * (1 - G.stats.armor)));
    G.hull -= dmg;
    G.camera.kick(5);
    G.sfx.hit();
    G.toast(G, `${hazardKindFor(S.planet.type).name} — HULL -${dmg}%`);
    G.log.add(G, 'HAZARD', `${hazardKindFor(S.planet.type).name} on ${S.planet.name}: hull -${dmg}%.`);
    S.storm = Math.max(5, 13 - S.planet.hazard) + Math.random() * 5;
    S.stormWarn = 0;
    if (G.hull <= 0) G.endRun(false, 'The Kestrel broke apart under surface fire.');
  }
}
