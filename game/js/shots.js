// shots.js — deterministic staging for the four hand-in screenshots.
// Each ?shot=N builds a rich mid/late-game state and freezes it, so the
// renders show real systems at peak density instead of an empty new game.
import { deriveStats } from '../sim/ship-stats.js';
import { buildSurface } from '../sim/harvest-sim.js';
import { planetById } from '../sim/planet-catalog.js';

const RICH_UPGRADES = ['ion-thrusters', 'vector-vanes', 'plasma-drive', 'deflector-mesh', 'aegis-plating', 'storm-ward', 'expanded-hold', 'cryo-pods', 'ore-bays', 'deep-scanner', 'resonance-array', 'laser-drill', 'plasma-cutter', 'aux-tank', 'siphon-scoops'];
function richBase(G) {
  G.resetRun(false);
  for (const id of RICH_UPGRADES) G.upgrades[id] = true;
  G.stats = deriveStats(G);
  Object.assign(G.stats, { creditsEarned: 6840, harvested: { aether: 14, helium: 22, xeno: 16, bio: 12, data: 9, relic: 5 }, harvestedOn: { glassmere: 3, fenlight: 6, 'halcyon-prime': 6 }, visitedSystems: { ember: true, vesper: true, halcyon: true, cinder: true, thalassa: true, korrath: true, fen: true }, revealed: 2, anomaliesResolved: 2 });
  G.resources = { aether: 14, helium: 9, xeno: 11, bio: 7, data: 6, relic: 3 };
  G.credits = 4860;
  G.day = 23;
  G.ship.fuel = 96; G.hull = 78;
  G.revealed['shoal-k7'] = true; G.revealed['rusthaven'] = true;
  G.chartedSystems = { ember: true, vesper: true };
  G.visited = { 'kestrel-dock': true, cindervale: true, vespera: true, 'shoal-k7': true, 'halcyon-prime': true, 'aurora-giant': true, glassmere: true, thalassa: true };
  G.surveyed = { cindervale: 80, vespera: 65, 'halcyon-prime': 72, glassmere: 45, thalassa: 38, fenlight: 62 };
  G.activeContracts = ['c05', 'c11', 'c23'];
  G.completedContracts = ['c01', 'c03', 'c04', 'c10'];
  G.discoveries = [
    { name: 'Glassmere', kind: 'First landing orbit', day: 21 },
    { name: 'Shoal Fragment K-7', kind: 'Hidden site', day: 19 },
    { name: 'VESPER SHOALS — FULLY CHARTED', kind: 'System charted', day: 18 },
    { name: 'MYSTERIOUS SIGNAL', kind: 'Anomaly resolved', day: 17 },
    { name: 'Aurora Giant', kind: 'First landing orbit', day: 15 },
    { name: 'Rusthaven', kind: 'Hidden site', day: 14 },
  ];
  const entries = [
    [23, 'RESONANCE SIGNATURE', 'The Listening Stone answers the pulse — coordinates held for the next jump.'],
    [22, 'CONTRACT COMPLETE', 'Ears in the Dark — paid 480 CR by Voidwatch.'],
    [21, 'ARRIVAL', 'Kestrel in orbit over Glassmere. Aether crystals grow like frost on black glass.'],
    [20, 'HAZARD', 'AETHER RESONANCE SPIKE on Glassmere: hull -6%.'],
    [19, 'RESONANCE SIGNATURE', 'Shoal Fragment K-7 revealed by resonance scan — uncharted site added to the atlas.'],
    [18, 'SYSTEM CHARTED', 'VESPER SHOALS fully charted. The Atlas Guild updates the master chart.'],
    [17, 'ANOMALY', 'MYSTERIOUS SIGNAL — Answer the signal. It pays off: +160 credits, +2 data.'],
  ];
  G.log.entries = entries.map(([day, tag, text]) => ({ day, tag, text }));
}
export function stageShot(G, n) {
  richBase(G);
  if (n === 1) {
    G.screen = 'map';
    G.ship.x = 430; G.ship.y = 250; G.ship.vx = 58; G.ship.vy = 34;
    G.ship.angle = Math.atan2(34, 58); G.ship.thrusting = true;
    G.target = 'crown-of-ash';
    G.ship.autopilot = { x: 872, y: 408 };
    G.scan.active = true; G.scan.radius = 150; G.scan.cooldown = 4;
    G.scanBanner = 99;
    const m = G.anomalyMarkers.find((a) => a.def.id === 'signal');
    if (m) { m.x = 566; m.y = 306; m.revealed = true; m.systemName = 'LUMINOUS FEN'; }
  } else if (n === 2) {
    const planet = planetById('fenlight');
    G.screen = 'surface';
    G.atPlanet = planet.id;
    G.surface = buildSurface(G, planet);
    const kinds = ['bio', 'aether', 'bio', 'relic', 'bio', 'aether', 'data', 'bio', 'xeno', 'bio'];
    G.surface.nodes = kinds.map((res, i) => ({ id: i, res, x: 150 + i * 62, amount: 3 + (i % 4), taken: i === 1 ? 1 : 0, done: false, bob: i * 0.9 }));
    G.surface.roverX = 452;
    G.surface.timeLeft = 47;
    G.surface.storm = 2.4; G.surface.stormWarn = 1;
    G.resources = { aether: 11, helium: 6, xeno: 8, bio: 13, data: 5, relic: 2 };
  } else if (n === 3) {
    G.screen = 'shipyard';
    G.dockedStation = true;
    G.credits = 12480;
    G.resources = { aether: 6, helium: 8, xeno: 9, bio: 4, data: 7, relic: 2 };
    G.hull = 82; G.ship.fuel = 121;
  } else if (n === 4) {
    G.screen = 'results';
    G.victoryDone = true;
    G.endReason = 'All charted systems reported to the Atlas Guild.';
    G.day = 31;
    G.stats.creditsEarned = 9640;
    G.stats.anomaliesResolved = 5; G.stats.revealed = 4;
    G.completedContracts = ['c01', 'c02', 'c03', 'c04', 'c05', 'c08', 'c10', 'c12', 'c15'];
    G.activeContracts = [];
    G.chartedSystems = { ember: true, vesper: true, halcyon: true, cinder: true, thalassa: true, korrath: true, fen: true };
    G.surveyed = { cindervale: 90, vespera: 85, 'halcyon-prime': 88, glassmere: 76, thalassa: 70, pelagia: 55, fenlight: 82, sporefall: 66, pyrrhos: 64, 'korrath-prime': 58, rusthaven: 48, veyl: 40, eventide: 35 };
    G.meta.legacyMarks = 7;
    G.resources = { aether: 16, helium: 12, xeno: 14, bio: 15, data: 11, relic: 7 };
    G.credits = 7310;
    G.discoveries = [
      { name: 'Fenlight', kind: 'First landing orbit', day: 28 },
      { name: 'LUMINOUS FEN — CHARTED', kind: 'System charted', day: 28 },
      { name: 'The Listening Stone', kind: 'Hidden site', day: 27 },
      { name: 'WHISPERING VOID', kind: 'Anomaly resolved', day: 26 },
      { name: 'Crown of Ash', kind: 'First landing orbit', day: 24 },
      { name: 'Glassmere', kind: 'First landing orbit', day: 21 },
      { name: 'Shoal Fragment K-7', kind: 'Hidden site', day: 19 },
      { name: 'VESPER SHOALS — CHARTED', kind: 'System charted', day: 18 },
      { name: 'MYSTERIOUS SIGNAL', kind: 'Anomaly resolved', day: 17 },
      { name: 'Aurora Giant', kind: 'First landing orbit', day: 15 },
      { name: 'Rusthaven', kind: 'Hidden site', day: 14 },
      { name: 'PLASMA STORM', kind: 'Anomaly resolved', day: 12 },
      { name: 'Thalassa', kind: 'First landing orbit', day: 9 },
      { name: 'Cindervale', kind: 'First landing orbit', day: 3 },
    ];
    G.meta.bestScore = 15230; G.meta.bestGrade = 'A';
    G.lastMarks = 5;
  }
}
