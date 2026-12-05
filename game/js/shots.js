// js/shots.js — staged screenshot scenes (?shot=1..4) for EMBER REACH.
// Each stage puts the game into a dense mid/late-game moment, never an empty start.
import { flavorFor } from '../content/names.js';
import { PLANETS } from '../content/planets.js';
import { makeSurface } from '../render/surface.js';

function seedLog(game) {
  const lines = [
    ['Mapped CINDER GATE — beacons still blinking', 'good'],
    ['Harvested AETHER +42 on VOSS-3', ''],
    ['ANOMALY: Ancient ruins on KETTLE', 'good'],
    ['Helium-3 vent found on SHROUD', ''],
    ['Bio sample secured — TWILIGHT BAND', 'good'],
    ['Plasma storm ridden — tanks full', ''],
    ['Discovery: ' + flavorFor(3), 'good'],
    ['FAR LANTERN in range — radiation pulse active', 'bad'],
  ];
  for (const [t, k] of lines) game.log.add(t, k);
}
function seedWallet(game) {
  const w = game.wallet;
  w.credits = 8450; w.fuel = 96; w.fuelMax = 140; w.hull = 82; w.hullMax = 130;
  w.cargoMax = 200; w.aether = 64; w.helium = 48; w.xeno = 57; w.bio = 31;
}
function seedProgress(game) {
  game.exp.day = 14;
  game.exp.score = 7420;
  game.exp.anomaliesFound = 3;
  game.exp.discoveries = [
    { id: 'd1', name: 'Aether Choir Crystal', points: 250 },
    { id: 'd2', name: 'Halcyon Cargo Manifest', points: 300 },
    { id: 'd3', name: 'Living Planet Tissue', points: 400 },
    { id: 'd4', name: 'Prime-Number Signal', points: 200 },
    { id: 'd5', name: 'Fingerprint Crater', points: 150 },
    { id: 'd6', name: 'Echo Station Black Box', points: 350 },
    { id: 'd7', name: 'Singing Dunes Recording', points: 180 },
    { id: 'd8', name: "Halcyon Captain's Log", points: 220 },
    { id: 'd9', name: 'Living Reef Sample', points: 260 },
  ];
  for (const id of ['ember', 'cinder', 'hollow', 'tide']) {
    const s = game.galaxy.systems.find((x) => x.id === id);
    if (s) s.mapped = true;
  }
  for (const id of ['voss', 'kettle', 'mire', 'shroud', 'band']) {
    const p = game.galaxy.planets.find((x) => x.id === id);
    if (p) p.visited = true;
  }
  for (const id of ['ion1', 'ion2', 'shield1', 'shield2', 'shield3', 'cargo1', 'cargo2', 'tank1', 'tank2', 'sensor1', 'sensor2', 'drill1', 'burner']) {
    game.upgrades.owned.add(id);
  }
}

export function stageShot(game, n) {
  seedWallet(game);
  seedProgress(game);
  seedLog(game);
  game.topbar.show();
  game.logEl.hidden = false;
  if (n === 1) {
    // Cover: galaxy map, ship mid-route, dense HUD + discovery log + callout.
    game.screen = 'map';
    game.galaxy.ship.x = 470; game.galaxy.ship.y = 300;
    game.galaxy.ship.angle = 0.6;
    const target = PLANETS.find((p) => p.id === 'lantern');
    game.route = { from: { x: 470, y: 300 }, to: { x: target.x, y: target.y }, progress: 0.45 };
    game.selectedPlanet = target;
    game.callout = { text: 'ANOMALY DETECTED', sub: 'Lost station signal — ECHO STATION, FAR LANTERN system', t: 0 };
    game.toasts.show('RARE FIND — AETHER SEAM ON LANTERN PRIME', 60000);
  } else if (n === 2) {
    // Surface harvest on LANTERN PRIME, nodes everywhere, hazard visible.
    const planet = PLANETS.find((p) => p.id === 'lantern');
    game.screen = 'surface';
    game.surface = makeSurface(planet, true);
    game.surfacePlanet = planet;
    game.surfaceTimer = 38;
    game.callout = { text: 'RICH HARVEST', sub: 'Aether +60 · Helium +20 · Xeno +30 — radiation pulse incoming', t: 0 };
    game.toasts.show('HARVEST WINDOW OPEN — 38s', 60000);
  } else if (n === 3) {
    // Shipyard with 8 upgrades installed and big credits.
    game.screen = 'map';
    game.openShipyard();
  } else if (n === 4) {
    // Expedition results: victory, big score, grade, discovery list.
    for (const s of game.galaxy.systems) s.mapped = true;
    for (const p of game.galaxy.planets) p.visited = true;
    game.screen = 'end';
    game.exp.status = 'victory';
    game.exp.score = 16850;
    game.exp.anomaliesFound = 5;
    game.exp.grade = 'S';
    game.showEnd('victory');
  }
}
