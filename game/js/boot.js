// boot.js — entry point: builds state, runs the loop, dispatches screens,
// keyboard shortcuts and every button action. All game systems plug in here.
import { makeInput } from '../engine/input.js';
import { startLoop } from '../engine/loop.js';
import { createState } from './state.js';
import { stageShot } from './shots.js';
import { stepFlight } from '../sim/flight-physics.js';
import { startScan, stepScan } from '../sim/resonance-scan.js';
import { planRoute, nearestPlanet } from '../sim/route-planner.js';
import { buildSurface, stepHarvest } from '../sim/harvest-sim.js';
import { stepHazards } from '../sim/hazard-sim.js';
import { arriveAtPlanet, checkContracts } from '../sim/expedition.js';
import { resolveAnomalyChoice } from '../sim/anomaly-events.js';
import { buyFuel, refineHelium, sellResource } from '../sim/fuel-economy.js';
import { upgradeById } from '../sim/upgrade-catalog.js';
import { deriveStats } from '../sim/ship-stats.js';
import { refreshCharted, atlasTotals } from '../sim/star-atlas.js';
import { planetById, PLANETS } from '../sim/planet-catalog.js';
import { RESOURCES } from '../sim/resource-defs.js';
import { ensureAudio, setMuted, audioState } from '../audio/synth-core.js';
import { makeMusic } from '../audio/synth-music.js';
import { startAmbience } from '../audio/ambience.js';
import { drawGalaxyScene } from '../render/galaxy-scene.js';
import { drawSurfaceScene } from '../render/surface-scene.js';
import { drawHudTopBar, drawCommandBar } from '../ui/hud-top-bar.js';
import { drawContractPanel, drawRoutePanel } from '../ui/contract-panel.js';
import { drawDiscoveryLogPanel } from '../ui/discovery-log-panel.js';
import { drawTitleScreen } from '../ui/title-screen.js';
import { drawHelpScreen } from '../ui/help-screen.js';
import { drawBriefingScreen } from '../ui/briefing-screen.js';
import { drawContractBoardScreen } from '../ui/contract-board-screen.js';
import { drawShipyardScreen } from '../ui/shipyard-screen.js';
import { drawAtlasScreen } from '../ui/atlas-screen.js';
import { drawAnomalyModal } from '../ui/anomaly-modal.js';
import { drawResultsScreen } from '../ui/results-screen.js';
import { drawPauseScreen, drawGameOverScreen, drawVictoryScreen } from '../ui/end-screens.js';
import { stepToasts, drawToasts } from '../ui/toast.js';
import { dist } from '../engine/utils.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const input = makeInput(canvas);
input.attach();
const G = createState(input);
const music = makeMusic();
let prevScreen = 'title';
let audioWoken = false;
window.addEventListener('pointerdown', () => {
  if (audioWoken) return; audioWoken = true;
  ensureAudio(); music.start(); startAmbience();
}, { passive: true });

window.__ember = G; // test/debug handle: the whole state, inspectable in devtools
const params = new URLSearchParams(location.search);
const shot = Number(params.get('shot') || 0);
if (shot >= 1 && shot <= 4) stageShot(G, shot);

// ---------------------------------------------------------------- actions
function sellAll() {
  let total = 0;
  for (const r of RESOURCES) total += sellResource(G, r.id, G.resources[r.id]);
  if (total > 0) { G.toast(`Cargo sold: +${total} CR`); G.sfx.buy(); checkContracts(G); }
  else { G.toast('Cargo hold is empty'); G.sfx.deny(); }
}
function doRefine() {
  const made = refineHelium(G, 99);
  if (made > 0) { G.toast(`Refined helium-3: +${Math.floor(made)} fuel`); G.sfx.buy(); }
  else { G.toast('No helium-3 to refine, or tank full'); G.sfx.deny(); }
}
function doBuyFuel() {
  const got = buyFuel(G, 40);
  if (got > 0) { G.toast(`Took on ${got} fuel`); G.sfx.buy(); }
  else { G.toast('Cannot buy fuel (credits or tank space)'); G.sfx.deny(); }
}
function landHere() {
  const p = G.briefingPlanet || planetById(G.atPlanet);
  if (!p) return;
  G.surface = buildSurface(G, p);
  G.screen = 'surface';
  G.sfx.arrive();
}
const ACTIONS = {
  'start': () => { G.resetRun(false); G.sfx.click(); },
  'start-endless': () => { G.resetRun(true); G.sfx.click(); },
  'help': () => { prevScreen = G.screen; G.screen = 'help'; },
  'back-title': () => { G.screen = 'title'; },
  'open-contracts': () => { prevScreen = G.screen; G.screen = 'contracts'; },
  'open-shipyard': () => { if (G.dockedStation) { prevScreen = G.screen; G.screen = 'shipyard'; } else G.toast('Shipyard needs a station dock'); },
  'open-atlas': () => { prevScreen = G.screen; G.screen = 'atlas'; },
  'back-map': () => { G.screen = G.briefingPlanet && prevScreen === 'briefing' ? 'briefing' : 'map'; if (G.screen === 'map' && prevScreen !== 'briefing') G.briefingPlanet = G.briefingPlanet; },
  'scan': () => { if (!startScan(G)) G.sfx.deny(); },
  'sell-all': sellAll,
  'refine': doRefine,
  'buy-fuel': doBuyFuel,
  'land': landHere,
  'leave-surface': () => G.leaveSurface('Survey window closed by the captain.'),
  'finish': () => G.endRun(false, 'Survey concluded by the captain — score banked.'),
  'pause': () => { prevScreen = G.screen; G.screen = 'pause'; },
  'resume': () => { G.screen = prevScreen === 'pause' ? 'map' : prevScreen; },
  'mute': () => { setMuted(!audioState.muted); },
  'restart': () => { G.resetRun(false); },
  'show-results': () => { G.screen = 'results'; },
  'continue-endless': () => { G.endless = true; G.meta.endlessUnlocked = true; G.saveMeta(); G.screen = 'map'; },
  'accept-contract': (b) => {
    if (G.activeContracts.length < 3 && !G.activeContracts.includes(b.data)) { G.activeContracts.push(b.data); G.sfx.contract(); checkContracts(G); }
  },
  'buy-upgrade': (b) => {
    const u = upgradeById(b.data); if (!u || G.upgrades[u.id]) return;
    if (G.credits < u.cost) { G.sfx.deny(); return; }
    for (const [k, v] of Object.entries(u.res || {})) if ((G.resources[k] || 0) < v) { G.sfx.deny(); return; }
    G.credits -= u.cost;
    for (const [k, v] of Object.entries(u.res || {})) G.resources[k] -= v;
    const oldHull = G.stats.hullMax, oldTank = G.stats.tank;
    const counters = { creditsEarned: G.stats.creditsEarned, harvested: G.stats.harvested, harvestedOn: G.stats.harvestedOn, visitedSystems: G.stats.visitedSystems, revealed: G.stats.revealed, anomaliesResolved: G.stats.anomaliesResolved };
    G.upgrades[u.id] = true;
    G.stats = deriveStats(G);
    Object.assign(G.stats, counters);
    if (G.stats.hullMax > oldHull) G.hull += G.stats.hullMax - oldHull;
    if (G.stats.tank > oldTank) G.ship.fuel += G.stats.tank - oldTank;
    G.log.add(G, 'REFIT', `${u.name} installed at the shipyard. ${u.blurb}.`);
    G.toast(`INSTALLED — ${u.name.toUpperCase()}`);
    G.sfx.buy();
  },
  'repair': () => {
    const need = Math.ceil(G.stats.hullMax - G.hull);
    const afford = Math.min(need, Math.floor(G.credits / 3));
    if (afford > 0) { G.hull += afford; G.credits -= afford * 3; G.toast(`Hull repaired +${afford}%`); G.sfx.buy(); }
    else G.sfx.deny();
  },
  'legacy-buy': (b) => {
    const defs = { hullPlating: 2, resonanceTuning: 2, guildCharter: 3 };
    const maxes = { hullPlating: 3, resonanceTuning: 3, guildCharter: 2 };
    const id = b.data;
    if (G.meta.legacy[id] < maxes[id] && G.meta.legacyMarks >= defs[id]) {
      G.meta.legacyMarks -= defs[id]; G.meta.legacy[id] += 1; G.saveMeta(); G.sfx.buy();
    } else G.sfx.deny();
  },
  'anomaly-choice': (b) => {
    const m = G.anomalyOpen; if (!m) return;
    const choice = m.def.choices.find((c) => c.label === b.data);
    if (choice) { G.anomalyOutcome = resolveAnomalyChoice(G, m, choice); checkContracts(G); }
  },
  'anomaly-close': () => { G.anomalyOpen = null; G.anomalyOutcome = null; },
};
function handleClicks() {
  for (const c of input.consumeClicks()) {
    // topmost = last registered
    for (let i = G.buttons.length - 1; i >= 0; i--) {
      const b = G.buttons[i];
      if (c.x >= b.x && c.x <= b.x + b.w && c.y >= b.y && c.y <= b.y + b.h) {
        if (ACTIONS[b.id]) ACTIONS[b.id](b);
        return;
      }
    }
    // map world clicks: planets set autopilot / arrive when close
    if (G.screen === 'map' && !G.anomalyOpen) {
      const p = nearestPlanet(G, c.x, c.y, 30);
      if (p) {
        if (dist(G.ship.x, G.ship.y, p.x, p.y) < p.r + 22) arriveAtPlanet(G, p);
        else { G.target = p.id; G.ship.autopilot = { x: p.x, y: p.y }; G.sfx.click(); }
      }
    }
  }
}
// ---------------------------------------------------------------- update
function update(dt) {
  G.timers.tick(dt);
  stepToasts(G, dt);
  if (G.scanBanner > 0 && shot === 0) G.scanBanner -= dt;
  G.fx.update(dt);
  if (G.screen === 'map' && !G.anomalyOpen) {
    stepFlight(G, dt);
    stepScan(G, dt);
    G.camera.update(dt, G.ship.x, G.ship.y);
    // arrival by proximity
    for (const p of PLANETS) {
      if (p.hidden && !G.revealed[p.id]) continue;
      if (dist(G.ship.x, G.ship.y, p.x, p.y) < p.r + 12) {
        // Arrive when this planet is the plotted target and we have bled off
        // speed — autopilot braking guarantees it, a fast flyby does not.
        if (G.target === p.id && G.ship.speed < 60) arriveAtPlanet(G, p);
        G.nearPlanet = p;
        break;
      }
      G.nearPlanet = null;
    }
    // anomaly proximity
    for (const a of G.anomalyMarkers) {
      if (a.consumed || !a.revealed) continue;
      if (dist(G.ship.x, G.ship.y, a.x, a.y) < 24) {
        G.anomalyOpen = a; G.anomalyOutcome = null; G.sfx.warn();
        break;
      }
    }
    // stranded?
    if (G.ship.fuel <= 0 && G.ship.speed < 4 && !G.nearPlanet) {
      G.strandTimer = (G.strandTimer || 0) + dt;
      if (G.strandTimer > 2.5) G.endRun(false, 'Stranded: fuel exhausted far from any port.');
    } else G.strandTimer = 0;
    // victory?
    if (!G.endless && atlasTotals(G).charted >= 9) {
      G.victoryDone = true; G.meta.endlessUnlocked = true; G.saveMeta();
      G.endRun(true, 'All nine systems charted.');
    }
  }
  if (G.screen === 'surface') { stepHarvest(G, dt); stepHazards(G, dt); }
  handleKeys();
}
let keyLatch = {};
function handleKeys() {
  const k = input.keys;
  const press = (key) => { const now = k.has(key); const was = keyLatch[key]; keyLatch[key] = now; return now && !was; };
  if (press('m')) setMuted(!audioState.muted);
  if (G.screen === 'map') {
    if (press(' ')) ACTIONS.scan();
    if (press('c')) ACTIONS['open-contracts']();
    if (press('a')) ACTIONS['open-atlas']();
    if (press('y')) ACTIONS['open-shipyard']();
    if (press('s')) sellAll();
    if (press('e') && G.nearPlanet) arriveAtPlanet(G, G.nearPlanet);
    if (press('Escape') || press('p')) ACTIONS.pause();
  } else if (['contracts', 'atlas', 'shipyard', 'help'].includes(G.screen)) {
    if (press('Escape')) G.screen = prevScreen === 'briefing' ? 'briefing' : 'map';
  } else if (G.screen === 'pause') {
    if (press('Escape') || press('p')) ACTIONS.resume();
  } else if (G.screen === 'briefing') {
    if (press('e')) landHere();
    if (press('Escape')) G.screen = 'map';
  } else if (G.screen === 'surface') {
    if (press('Escape')) G.leaveSurface('Survey window closed by the captain.');
  }
}
// ---------------------------------------------------------------- draw
function draw() {
  G.buttons = [];
  ctx.clearRect(0, 0, 1024, 640);
  const inGame = !['title', 'help'].includes(G.screen) || prevScreen === 'map';
  if (G.screen === 'surface') {
    drawSurfaceScene(ctx, G);
  } else {
    drawGalaxyScene(ctx, G, G.screen === 'map' ? planRoute(G) : null);
  }
  if (!['title'].includes(G.screen)) drawHudTopBar(ctx, G);
  if (G.screen === 'map') {
    drawContractPanel(ctx, G);
    drawDiscoveryLogPanel(ctx, G);
    drawRoutePanel(ctx, G, planRoute(G));
    drawCommandBar(ctx, G);
    if (G.nearPlanet && !G.anomalyOpen) {
      ctx.fillStyle = 'rgba(8,14,30,0.92)'; ctx.strokeStyle = '#7dff8a';
      ctx.beginPath(); ctx.roundRect(412, 500, 200, 26, 5); ctx.fill(); ctx.stroke();
      ctx.font = '12px "Segoe UI", sans-serif'; ctx.fillStyle = '#7dff8a'; ctx.textAlign = 'center';
      ctx.fillText(`${G.nearPlanet.name} — press E to dock`, 512, 517);
    }
  }
  if (G.screen === 'title') drawTitleScreen(ctx, G);
  if (G.screen === 'help') drawHelpScreen(ctx, G);
  if (G.screen === 'briefing') drawBriefingScreen(ctx, G);
  if (G.screen === 'contracts') drawContractBoardScreen(ctx, G);
  if (G.screen === 'shipyard') drawShipyardScreen(ctx, G);
  if (G.screen === 'atlas') drawAtlasScreen(ctx, G);
  if (G.screen === 'results') drawResultsScreen(ctx, G);
  if (G.screen === 'gameover') drawGameOverScreen(ctx, G);
  if (G.screen === 'victory') drawVictoryScreen(ctx, G);
  if (G.screen === 'pause') drawPauseScreen(ctx, G);
  if (G.anomalyOpen) drawAnomalyModal(ctx, G);
  drawToasts(ctx, G);
}
function step(dt, frozen) {
  if (frozen) { G.time = 2.35; draw(); handleClicks(); return; }
  G.time += dt;
  update(dt);
  draw();
  handleClicks();
}
startLoop(step, shot > 0);
