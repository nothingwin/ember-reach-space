// js/boot.js — EMBER REACH entrypoint: wires engine, sim, render, audio and UI.
// Seven star systems, twelve planets, eighteen upgrades, five anomalies, meta-progression.
import { GameLoop } from '../engine/loop.js';
import { Input } from '../engine/input.js';
import { loadSave, persistSave, recordDiscovery } from '../engine/storage.js';
import { mulberry32 } from '../engine/rng.js';
import { clamp, dist, fmt } from '../engine/utils.js';
import { EventBus, EVENTS } from '../engine/events.js';
import { Interval } from '../engine/timer.js';
import { Camera } from '../engine/camera.js';
import { Synth } from '../audio/synth.js';
import { Sfx } from '../audio/sfx.js';
import { Music } from '../audio/music.js';
import { Ambience } from '../audio/ambience.js';
import { setupCanvas, clear, text, panel } from '../render/canvas.js';
import { makeStarfield, drawStarfield } from '../render/stars.js';
import { makeNebulae, drawNebulae } from '../render/nebula.js';
import { drawRouteArc, drawDestinationMarker } from '../render/route.js';
import { drawBanner } from '../render/labels.js';
import { drawMinimap } from '../render/minimap.js';
import { drawShip } from '../render/ship.js';
import { drawPlanet } from '../render/planet.js';
import { makeSurface, drawSurface } from '../render/surface.js';
import { Particles, FloatTexts, drawCallout } from '../render/effects.js';
import { drawMapHud, drawSystemLabel } from '../render/hud.js';
import { createGalaxy, nearestPlanet, systemsMapped, planetsVisited, markSystemMapped, markPlanetVisited, allSystemsMapped } from '../sim/galaxy.js';
import { createWallet, addResource, sellAll, resourceValue, cargoFree } from '../sim/economy.js';
import { travelFuelCost, travelDays, burnFuel, refuelFromHelium } from '../sim/fuel.js';
import { createUpgradeState, buyUpgrade, derivedStats, applyStatsToWallet } from '../sim/upgrades.js';
import { maybeSpawnAnomaly, resolveAnomalyChoice } from '../sim/anomalies.js';
import { harvestNode, nodesRemaining } from '../sim/harvest.js';
import { hazardDamage } from '../sim/hazards.js';
import { planJump, canJump } from '../sim/travel.js';
import { scoreBreakdown } from '../sim/scoring.js';
import { registerDiscovery } from '../sim/discoveries.js';
import { createExpedition, computeScore, gradeFor, checkEnd, endTitle } from '../sim/expedition.js';
import { systemById } from '../content/systems.js';
import { planetById, planetsOfSystem } from '../content/planets.js';
import { upgradeById } from '../content/upgrades-data.js';
import { flavorFor } from '../content/names.js';
import { tipFor } from '../content/tips.js';
import { bark } from '../content/dialogue.js';
import { TopBar } from '../ui/topbar.js';
import { DiscoveryLog } from '../ui/log.js';
import { Toasts } from '../ui/toasts.js';
import { titleHtml, pauseHtml } from '../ui/screens.js';
import { shipyardHtml, sellBarHtml } from '../ui/menus.js';
import { planetBriefHtml, systemInfoHtml, anomalyHtml } from '../ui/panels.js';
import { resultsHtml, helpHtml } from '../ui/endcards.js';
import { surfaceBriefHtml } from '../ui/briefing.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = setupCanvas(canvas, 1280, 800);
const overlay = document.getElementById('overlay');
const logEl = document.getElementById('log');
const input = new Input(canvas);
const synth = new Synth();
const sfx = new Sfx(synth);
const music = new Music(synth);
const ambience = new Ambience(synth);
const bus = new EventBus();
const camera = new Camera();
const nebulae = makeNebulae(6, 4242);
const hazardInterval = new Interval(5);
bus.on(EVENTS.DISCOVERY, (d) => log.add('Discovery: ' + d.name + ' (+' + d.points + ')', 'good'));
bus.on(EVENTS.DAMAGE, (d) => { log.add('Hull damage −' + d.amount, 'bad'); camera.kick(8); });
const save = loadSave();
const rng = mulberry32((Date.now() % 2147483647) || 7);
const starfield = makeStarfield(260, 20261204);
const particles = new Particles();
const floats = new FloatTexts();
const topbar = new TopBar(document.getElementById('hud'));
const log = new DiscoveryLog(logEl);
const toasts = new Toasts(document.getElementById('toast'));

const game = {
  screen: 'title', // title | map | surface | shipyard | anomaly | pause | end | help
  prevScreen: 'map',
  galaxy: createGalaxy(),
  wallet: createWallet(),
  exp: createExpedition(),
  upgrades: createUpgradeState(save.upgradesOwned || []),
  stats: null,
  surface: null,
  surfacePlanet: null,
  surfaceTimer: 0,
  hazardTick: 0,
  selectedPlanet: null,
  pendingLanding: null,
  anomaly: null,
  route: null,
  travel: null,
  callout: null,
  t: 0,
  log, logEl, topbar, toasts,
  openShipyard, showEnd,
};
game.stats = derivedStats(game.upgrades);
applyStatsToWallet(game.wallet, game.stats);
synth.setMuted(!!save.muted);

function refreshStats() {
  game.stats = derivedStats(game.upgrades);
  applyStatsToWallet(game.wallet, game.stats);
  save.upgradesOwned = [...game.upgrades.owned];
  persistSave(save);
}

function showOverlay(html) {
  overlay.innerHTML = '<div class="card">' + html + '</div>';
  overlay.hidden = false;
}
function hideOverlay() { overlay.hidden = true; overlay.innerHTML = ''; }

function openShipyard() {
  game.prevScreen = game.screen === 'shipyard' ? game.prevScreen : game.screen;
  game.screen = 'shipyard';
  const value = resourceValue(game.wallet, game.stats.bioValue);
  showOverlay(shipyardHtml(game.upgrades, game.wallet) + sellBarHtml(game.wallet, value));
  sfx.click();
}
function openHelp() {
  game.prevScreen = game.screen;
  game.screen = 'help';
  showOverlay(helpHtml());
}
function showTitle() {
  game.screen = 'title';
  topbar.hide();
  logEl.hidden = true;
  showOverlay(titleHtml(save));
}
function showEnd(status) {
  game.screen = 'end';
  const score = computeScore(game.exp, game.wallet, game.galaxy, game.stats);
  const grade = gradeFor(score);
  game.lastBreakdown = scoreBreakdown(game.exp, game.wallet, game.galaxy, game.stats);
  game.exp.score = score;
  game.exp.grade = grade;
  const isVictory = status === 'victory';
  if (score > save.bestScore) { save.bestScore = score; save.bestGrade = grade; }
  save.totalCredits += game.wallet.credits;
  save.expeditions += 1;
  if (isVictory) save.endlessUnlocked = true;
  persistSave(save);
  const resources = game.wallet.aether + game.wallet.helium + game.wallet.xeno + game.wallet.bio;
  showOverlay(resultsHtml({
    title: endTitle(status), score, grade, credits: game.wallet.credits, resources,
    discoveries: game.exp.discoveries, systemsMapped: systemsMapped(game.galaxy),
    planetsVisited: planetsVisited(game.galaxy), bestScore: save.bestScore,
    endless: save.endlessUnlocked,
    anomaliesFound: game.exp.anomaliesFound, upgradesOwned: game.upgrades.owned.size,
    solDay: game.exp.day, hullPct: Math.max(0, Math.round((game.wallet.hull / game.wallet.hullMax) * 100)),
  }));
  if (isVictory) sfx.victory(); else sfx.gameover();
}

function startExpedition() {
  game.galaxy = createGalaxy();
  game.wallet = createWallet();
  game.exp = createExpedition();
  refreshStats();
  game.screen = 'map';
  hideOverlay();
  topbar.show();
  logEl.hidden = false;
  log.clear();
  log.add('Expedition launched. Kestrel departing EMBER PRIME.', 'good');
  log.add('Map all 7 systems. Watch your fuel.', '');
  synth.resume();
  music.start();
  ambience.start();
  sfx.warp();
}

function flyTo(planet) {
  const system = systemById(planet.system);
  const plan = planJump(game.galaxy.ship.system, system, game.stats.fuelSave);
  if (!canJump(game.wallet, plan)) {
    sfx.denied();
    toasts.show('NOT ENOUGH FUEL — ' + plan.fuel + ' NEEDED');
    return;
  }
  burnFuel(game.wallet, plan.fuel);
  const days = plan.days;
  game.exp.day += days;
  game.travel = { from: { x: game.galaxy.ship.x, y: game.galaxy.ship.y }, to: { x: planet.x, y: planet.y }, t: 0, dur: 1.6, planet };
  game.route = { from: game.travel.from, to: game.travel.to, progress: 0 };
  game.galaxy.ship.system = planet.system;
  hideOverlay();
  game.screen = 'map';
  sfx.warp();
  log.add('Course plotted: ' + planet.name + ' (' + plan.fuel + ' fuel, ' + days + ' day' + (days > 1 ? 's' : '') + ')', '');
  bus.emit(EVENTS.TRAVEL, { planet: planet.name, fuel: plan.fuel });
}

function arriveAt(planet) {
  game.travel = null;
  game.route = null;
  const system = systemById(planet.system);
  const firstVisit = !game.galaxy.systems.find((s) => s.id === system.id).mapped;
  if (firstVisit) {
    const anom = maybeSpawnAnomaly(rng, game.exp.day, systemsMapped(game.galaxy));
    if (anom) {
      game.pendingLanding = planet;
      game.anomaly = anom;
      game.screen = 'anomaly';
      game.exp.anomaliesFound += 1;
      showOverlay(anomalyHtml(anom, game.stats.decoder));
      sfx.anomaly();
      return;
    }
  }
  landOn(planet);
}

function landOn(planet) {
  markPlanetVisited(game.galaxy, planet.id);
  markSystemMapped(game.galaxy, planet.system);
  game.surfacePlanet = planet;
  game.surface = makeSurface(planet, game.stats.deepScan);
  game.surfaceTimer = 45;
  game.hazardTick = 0;
  game.screen = 'surface';
  game.exp.planetsLanded += 1;
  const sys = systemById(planet.system);
  log.add('Landed on ' + planet.name + ' — ' + sys.name + ' mapped ✓', 'good');
  log.add('“' + bark('arrival', game.exp.day) + '”', '');
  const disc = { id: 'planet-' + planet.id, name: 'First landing: ' + planet.name, points: 150 };
  if (registerDiscovery(game.exp, disc)) { recordDiscovery(save, disc); bus.emit(EVENTS.DISCOVERY, disc); }
  sfx.land();
  ambience.wind();
  toasts.show('TOUCHDOWN — ' + planet.name.toUpperCase());
  showOverlay(surfaceBriefHtml(planet, nodesRemaining(game.surface), game.surfaceTimer));
  checkEndState();
}

function liftOff() {
  if (game.screen !== 'surface') return;
  const planet = game.surfacePlanet;
  const remaining = game.surface ? game.surface.nodes.filter((n) => !n.taken).length : 0;
  game.screen = 'map';
  game.surface = null;
  game.surfacePlanet = null;
  log.add('Lifted off ' + (planet ? planet.name : '') + (remaining ? ' — ' + remaining + ' nodes left behind' : ' — surface cleared ✓'), remaining ? '' : 'good');
  sfx.thrust();
  checkEndState();
}

function resolveAnomaly(i) {
  const anom = game.anomaly;
  if (!anom) return;
  const res = resolveAnomalyChoice(rng, anom, i, game.stats.ward);
  if (res.success) {
    for (const [k, v] of Object.entries(res.reward)) {
      if (k === 'credits') game.wallet.credits += v;
      else addResource(game.wallet, k, v, game.stats.harvestBonus);
    }
    game.wallet.credits += 0;
    log.add('Anomaly resolved: ' + anom.name + ' — ' + res.text, 'good');
    const disc = { id: 'anom-' + anom.id + '-' + game.exp.day, name: anom.name + ': ' + flavorFor(game.exp.day), points: 200 };
    if (registerDiscovery(game.exp, disc)) { recordDiscovery(save, disc); bus.emit(EVENTS.DISCOVERY, disc); }
    sfx.coin();
    toasts.show('ANOMALY RESOLVED — +' + (res.reward.credits || 0) + ' CR');
  } else {
    game.wallet.hull = clamp(game.wallet.hull - res.damage, 0, game.wallet.hullMax);
    bus.emit(EVENTS.DAMAGE, { amount: res.damage, source: anom.name });
    sfx.alarm();
    toasts.show('HULL BREACH — −' + res.damage);
  }
  game.anomaly = null;
  hideOverlay();
  const planet = game.pendingLanding;
  game.pendingLanding = null;
  if (planet) landOn(planet);
  checkEndState();
}

function checkEndState() {
  const status = checkEnd(game.exp, game.wallet, game.galaxy);
  if (game.exp.endless && status === 'victory') { game.exp.status = 'active'; return; }
  if (status !== 'active') {
    game.exp.status = status;
    showEnd(status);
  }
}

function toggleMute() {
  save.muted = !save.muted;
  synth.setMuted(save.muted);
  persistSave(save);
  topbar.update(game.wallet, game.exp, systemById(game.galaxy.ship.system)?.name, save.muted);
}
topbar.onMute(toggleMute);
topbar.onHelp(openHelp);

overlay.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-act]');
  if (!btn) return;
  const act = btn.getAttribute('data-act');
  sfx.click();
  if (act === 'start') startExpedition();
  else if (act === 'help') openHelp();
  else if (act === 'close') {
    hideOverlay();
    game.screen = game.prevScreen === 'title' ? 'title' : (game.surface ? 'surface' : 'map');
    if (game.screen === 'title') showTitle();
  } else if (act === 'resume') { hideOverlay(); game.screen = game.prevScreen; }
  else if (act === 'quit') { showTitle(); }
  else if (act === 'title') { showTitle(); }
  else if (act === 'again') { startExpedition(); }
  else if (act === 'endless') {
    game.exp.endless = true;
    game.exp.status = 'active';
    game.wallet.fuel = game.wallet.fuelMax;
    game.wallet.hull = game.wallet.hullMax;
    hideOverlay();
    game.screen = 'map';
    log.add('Endless mode — the Reach still has secrets.', 'good');
  } else if (act === 'shipyard') openShipyard();
  else if (act === 'sell') {
    const v = sellAll(game.wallet, game.stats.bioValue);
    sfx.coin();
    toasts.show('SOLD — +' + v + ' CR');
    openShipyard();
  } else if (act === 'fly') {
    if (game.selectedPlanet) flyTo(game.selectedPlanet);
  } else if (act.startsWith('buy-')) {
    const upg = upgradeById(act.slice(4));
    if (upg) {
      const r = buyUpgrade(game.upgrades, game.wallet, upg);
      if (r.ok) { refreshStats(); sfx.buy(); toasts.show(upg.name.toUpperCase() + ' INSTALLED'); }
      else { sfx.denied(); toasts.show(r.reason); }
      openShipyard();
    }
  } else if (act.startsWith('anom-')) {
    resolveAnomaly(parseInt(act.slice(5), 10));
  }
});

input.onClick = (x, y) => {
  if (game.screen === 'map') {
    const p = nearestPlanet(game.galaxy, x, y, 70);
    if (p) {
      game.selectedPlanet = p;
      const system = systemById(p.system);
      const cost = travelFuelCost(game.galaxy.ship.system, system, game.stats.fuelSave);
      showOverlay(planetBriefHtml(p, system, cost, travelDays(game.galaxy.ship.system, system)));
      sfx.click();
      return;
    }
    // Shipyard button bottom-right.
    if (x > 1060 && x < 1260 && y > 736 && y < 776) { openShipyard(); return; }
    // System star click → system info.
    for (const s of game.galaxy.systems) {
      if (dist(x, y, s.x, s.y) < 26) {
        showOverlay(systemInfoHtml(s, planetsOfSystem(s.id), s.mapped));
        return;
      }
    }
  } else if (game.screen === 'surface' && game.surface) {
    for (const n of game.surface.nodes) {
      if (!n.taken && dist(x, y, n.x, n.y) < 26) {
        const got = harvestNode(game.wallet, n, game.stats);
        if (got > 0) {
          particles.burst(n.x, n.y, '#ffd166', 18, 120);
          floats.add(n.x, n.y - 30, '+' + got + ' ' + n.res.toUpperCase());
          sfx.harvest();
          bus.emit(EVENTS.HARVEST, { res: n.res, amount: got });
          log.add('“' + bark('harvest', got) + '”', '');
          if (cargoFree(game.wallet) <= 0) toasts.show('CARGO FULL — SELL AT SHIPYARD');
        }
        break;
      }
    }
  }
};

input.onKey = (code) => {
  if (code === 'KeyM') toggleMute();
  if (code === 'KeyH' && game.screen !== 'title') openHelp();
  if (code === 'Escape') {
    if (game.screen === 'map' || game.screen === 'surface') {
      game.prevScreen = game.screen;
      game.screen = 'pause';
      showOverlay(pauseHtml() + '<p>Tip: ' + tipFor(game.exp.day) + '</p>');
    } else if (game.screen === 'pause') { hideOverlay(); game.screen = game.prevScreen; }
  }
  if (code === 'KeyU' && (game.screen === 'map' || game.screen === 'pause')) openShipyard();
  if (code === 'KeyE' && game.screen === 'surface') liftOff();
  if (game.screen === 'map' && /^Digit[1-9]$/.test(code)) {
    const idx = parseInt(code.slice(5), 10) - 1;
    const planets = game.galaxy.planets;
    if (planets[idx]) {
      game.selectedPlanet = planets[idx];
      const system = systemById(planets[idx].system);
      const cost = travelFuelCost(game.galaxy.ship.system, system, game.stats.fuelSave);
      showOverlay(planetBriefHtml(planets[idx], system, cost, travelDays(game.galaxy.ship.system, system)));
    }
  }
};

function update(dt) {
  game.t += dt;
  particles.update(dt);
  floats.update(dt);
  if (game.callout) {
    game.callout.t += dt;
    if (game.callout.t > 4) game.callout = null;
  }
  if (game.screen === 'map') {
    // Free-flight thrust with drift.
    const ax = input.axis();
    const thrust = 140 * game.stats.thrust;
    const ship = game.galaxy.ship;
    if (game.travel) {
      game.travel.t += dt;
      const k = clamp(game.travel.t / game.travel.dur, 0, 1);
      const eased = k * k * (3 - 2 * k);
      ship.x = game.travel.from.x + (game.travel.to.x - game.travel.from.x) * eased;
      ship.y = game.travel.from.y + (game.travel.to.y - game.travel.from.y) * eased;
      ship.angle = Math.atan2(game.travel.to.y - game.travel.from.y, game.travel.to.x - game.travel.from.x);
      if (game.route) game.route.progress = k;
      if (k >= 1) arriveAt(game.travel.planet);
    } else {
      if (ax.x || ax.y) {
        ship.vx += ax.x * thrust * dt;
        ship.vy += ax.y * thrust * dt;
        if (Math.random() < 0.3) sfx.thrust();
      }
      ship.vx *= 0.985; ship.vy *= 0.985;
      ship.x = clamp(ship.x + ship.vx * dt, 40, 1240);
      ship.y = clamp(ship.y + ship.vy * dt, 60, 760);
      if (Math.abs(ship.vx) + Math.abs(ship.vy) > 20) {
        ship.angle = Math.atan2(ship.vy, ship.vx);
      }
      // Regen hull / reactor trickle.
      if (game.stats.regen) game.wallet.hull = clamp(game.wallet.hull + 0.4 * dt, 0, game.wallet.hullMax);
      if (game.stats.reactor && game.wallet.aether > 0) {
        game.wallet.aether = Math.max(0, game.wallet.aether - 0.05 * dt);
        game.wallet.credits += 0.2 * dt;
      }
    }
  } else if (game.screen === 'surface') {
    game.surfaceTimer -= dt;
    if (hazardInterval.tick(dt)) {
      const dmg = hazardDamage(game.surfacePlanet, game.stats);
      game.wallet.hull = clamp(game.wallet.hull - dmg, 0, game.wallet.hullMax);
      bus.emit(EVENTS.DAMAGE, { amount: dmg, source: game.surfacePlanet.hazard });
      sfx.alarm();
      if (game.wallet.hull <= 0) { checkEndState(); return; }
    }
    if (game.surfaceTimer <= 0) {
      toasts.show('HAZARD WINDOW CLOSED — LIFTING OFF');
      liftOff();
    }
  }
  if (game.screen !== 'title') {
    topbar.update(game.wallet, game.exp, systemById(game.galaxy.ship.system)?.name, save.muted);
  }
  input.endFrame();
}

function render() {
  clear(ctx, 1280, 800);
  ctx.save();
  camera.apply(ctx);
  camera.update(1 / 60);
  drawNebulae(ctx, nebulae);
  drawStarfield(ctx, starfield, game.t);
  if (game.screen === 'surface' && game.surface) {
    drawSurface(ctx, game.surface, game.t, game.surfacePlanet.hazardLevel);
    // Surface status bar (center-bottom: the discovery log covers the bottom-left).
    panel(ctx, 486, 700, 486, 64);
    text(ctx, game.surfacePlanet.name + ' — ' + game.surfacePlanet.hazard, 502, 720, { size: 15, bold: true });
    const nodesLeft = game.surface.nodes.filter((n) => !n.taken).length;
    text(ctx, 'NODES LEFT: ' + nodesLeft + '   ·   HAZARD TIMER: ' + Math.max(0, Math.ceil(game.surfaceTimer)) + 's   ·   [E] LIFT OFF', 502, 746, { size: 13, color: '#9aa8c7' });
    text(ctx, 'CARGO ' + (game.wallet.cargoMax - cargoFree(game.wallet)) + '/' + game.wallet.cargoMax, 1080, 720, { size: 13, color: '#ffd166', align: 'right', bold: true });
    text(ctx, 'HULL ' + Math.floor(game.wallet.hull) + '%', 1080, 746, { size: 13, color: '#7dff9e', align: 'right' });
    drawMinimap(ctx, game.galaxy);
  } else {
    // Galaxy map.
    for (const s of game.galaxy.systems) {
      const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 40);
      g.addColorStop(0, s.color);
      g.addColorStop(0.4, s.color + '66');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(s.x, s.y, 40, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(s.x, s.y, 9 + Math.sin(game.t * 2 + s.x) * 1.5, 0, Math.PI * 2); ctx.fill();
      drawSystemLabel(ctx, s, s.mapped);
    }
    for (const p of game.galaxy.planets) {
      drawPlanet(ctx, p, game.t, { selected: game.selectedPlanet === p, visited: p.visited });
    }
    if (game.route) drawRouteArc(ctx, game.route.from, game.route.to, game.route.progress);
    if (game.selectedPlanet && game.screen === 'map') drawDestinationMarker(ctx, game.selectedPlanet.x, game.selectedPlanet.y, game.t);
    const ship = game.galaxy.ship;
    const thrusting = input.down('ArrowUp') || input.down('KeyW') || !!game.travel;
    drawShip(ctx, ship.x, ship.y, ship.angle, { thrust: thrusting ? 1 : 0, shield: game.stats.ward, scale: 1 });
    if (game.screen === 'map') {
      drawMapHud(ctx, game.wallet, game.exp, game.galaxy);
      // Shipyard button.
      panel(ctx, 1060, 736, 200, 40, 'rgba(10,16,34,0.9)', '#ff7a2a');
      text(ctx, 'SHIPYARD [U] — ' + game.upgrades.owned.size + '/18', 1160, 757, { size: 13, color: '#ffb37a', align: 'center', bold: true });
      text(ctx, 'CLICK A PLANET TO PLOT A COURSE · SYSTEMS MAPPED ' + systemsMapped(game.galaxy) + '/7', 640, 40, { size: 13, color: '#9aa8c7', align: 'center' });
      if (game.wallet.fuel < 25) drawBanner(ctx, '⚠ LOW FUEL — ' + bark('lowFuel', game.exp.day), 640, 64, '#ff4d5e');
      if (game.wallet.hull < 30) drawBanner(ctx, '⚠ HULL CRITICAL — ' + bark('lowHull', game.exp.day), 640, 84, '#ff4d5e');
    }
  }
  particles.draw(ctx);
  floats.draw(ctx);
  if (game.callout && game.screen !== 'title') {
    drawCallout(ctx, game.callout.text, game.callout.sub, game.callout.t);
  }
  ctx.restore();
}

const loop = new GameLoop(update, render);
window.__game = game;
showTitle();
topbar.update(game.wallet, game.exp, 'EMBER PRIME', save.muted);
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  const n = parseInt(shot, 10);
  if (n >= 1 && n <= 4) {
    hideOverlay();
    stageShot(game, n);
    game.screen = n === 2 ? 'surface' : (n === 4 ? 'end' : 'map');
    if (n === 3) game.screen = 'shipyard';
  }
}
loop.start();
