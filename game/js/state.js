// state.js — builds the central game state object and the run lifecycle
// helpers every other module reaches through G (leaveSurface, endRun…).
import { makeRng } from '../engine/rng.js';
import { makeBus } from '../engine/events.js';
import { makeTimers } from '../engine/timer.js';
import { makeParticles } from '../engine/particles.js';
import { makeCamera } from '../engine/camera.js';
import { makeLog, seedLog } from '../sim/discovery-log.js';
import { emptyResources } from '../sim/resource-defs.js';
import { deriveStats } from '../sim/ship-stats.js';
import { seedAnomalies } from '../sim/anomaly-events.js';
import { endRun as expeditionEndRun, checkContracts } from '../sim/expedition.js';
import { refreshCharted } from '../sim/star-atlas.js';
import { pushToast } from '../ui/toast.js';
import { loadMeta, saveMeta } from './save.js';
import { makeSfx } from '../audio/sfx.js';

export function createState(input) {
  const G = {
    screen: 'title', time: 0, day: 1, dayClock: 0,
    input, bus: makeBus(), timers: makeTimers(), fx: makeParticles(), camera: makeCamera(),
    rng: makeRng(20261204), sfx: makeSfx(), log: makeLog(),
    buttons: [], toasts: [], scanBanner: 0,
    meta: loadMeta(), saveMeta() { saveMeta(this.meta); },
    endless: false, victoryDone: false, endReason: '', lastMarks: 0,
    resetRun(endless = false) {
      this.endless = endless;
      this.day = 1; this.dayClock = 0;
      this.credits = 300 + (this.meta.legacy.guildCharter || 0) * 150;
      this.resources = emptyResources();
      this.upgrades = {};
      this.ship = { x: 262, y: 108, vx: 0, vy: 0, angle: 0.4, fuel: 120, thrusting: false, autopilot: null, speed: 0 };
      this.hull = 100;
      this.stats = null; // derived below
      this.stats = deriveStats(this);
      this.ship.fuel = this.stats.tank;
      this.hull = this.stats.hullMax;
      this.target = null; this.atPlanet = 'kestrel-dock'; this.briefingPlanet = null;
      this.dockedStation = true;
      this.visited = { 'kestrel-dock': true };
      this.revealed = {}; this.surveyed = {}; this.chartedSystems = {};
      this.activeContracts = []; this.completedContracts = [];
      this.discoveries = [];
      this.surface = null; this.anomalyOpen = null; this.anomalyOutcome = null;
      this.scan = { active: false, radius: 0, cooldown: 0 };
      this.stats2Reset();
      this.log = makeLog(); seedLog(this);
      seedAnomalies(this, 20261204);
      this.screen = 'map';
      this.victoryDone = false; this.endReason = '';
    },
    stats2Reset() {
      const keep = this.stats;
      this.stats = deriveStats(this);
      this.stats.creditsEarned = 0;
      this.stats.harvested = {}; this.stats.harvestedOn = {};
      this.stats.visitedSystems = { ember: true };
      this.stats.revealed = 0; this.stats.anomaliesResolved = 0;
      if (keep && keep.chartBonus) this.stats.chartBonus = keep.chartBonus;
    },
    toast(text) { pushToast(this, text); },
    leaveSurface(reason) {
      if (this.surface) {
        const p = this.surface.planet;
        this.log.add(this, 'LIFT OFF', `${reason} Survey of ${p.name} stands at ${this.surveyed[p.id] || 0}%.`);
        this.surface = null;
        // burn out of the gravity well so orbit does not recapture the ship
        this.ship.x = p.x + p.r + 36; this.ship.y = p.y;
        this.ship.vx = 26; this.ship.vy = 6;
        this.target = null;
      }
      this.screen = 'map';
      refreshCharted(this); checkContracts(this);
    },
    endRun(won, reason) { expeditionEndRun(this, won, reason); },
  };
  // stats used by deriveStats before a run starts (title screen ship render)
  G.upgrades = {}; G.resources = emptyResources();
  G.ship = { x: 262, y: 108, vx: 0, vy: 0, angle: 0.4, fuel: 120, thrusting: false, autopilot: null, speed: 0 };
  G.credits = 0; G.hull = 100;
  G.visited = {}; G.revealed = {}; G.surveyed = {}; G.chartedSystems = {};
  G.activeContracts = []; G.completedContracts = []; G.discoveries = [];
  G.surface = null; G.anomalyOpen = null; G.anomalyOutcome = null;
  G.scan = { active: false, radius: 0, cooldown: 0 };
  G.target = null; G.atPlanet = null; G.briefingPlanet = null; G.dockedStation = false;
  G.anomalyMarkers = [];
  G.stats = deriveStats(G);
  Object.assign(G.stats, { creditsEarned: 0, harvested: {}, harvestedOn: {}, visitedSystems: {}, revealed: 0, anomaliesResolved: 0 });
  return G;
}
