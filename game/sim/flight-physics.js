// flight-physics.js — the Kestrel has real velocity: thrust accelerates,
// drag is tiny, so she drifts. Autopilot steers to a clicked target and
// brakes into orbit. Fuel burns while the drive is lit.
import { clamp, dist } from '../engine/utils.js';
import { burnForDistance } from './fuel-economy.js';

export function stepFlight(G, dt) {
  const ship = G.ship;
  const st = G.stats;
  let ax = 0, ay = 0, thrusting = false;
  const k = G.input.keys;
  if (k.has('w') || k.has('ArrowUp')) ay -= 1;
  if (k.has('s') || k.has('ArrowDown')) ay += 1;
  if (k.has('a') || k.has('ArrowLeft')) ax -= 1;
  if (k.has('d') || k.has('ArrowRight')) ax += 1;
  if (ax || ay) {
    const m = Math.hypot(ax, ay);
    ax = (ax / m) * st.thrust; ay = (ay / m) * st.thrust;
    thrusting = true;
    ship.autopilot = null;
  } else if (ship.autopilot) {
    const t = ship.autopilot;
    const d = dist(ship.x, ship.y, t.x, t.y);
    if (d < 16) { ship.autopilot = null; }
    else {
      const want = Math.min(st.topSpeed, d * 1.4);
      const dx = (t.x - ship.x) / d, dy = (t.y - ship.y) / d;
      ax = (dx * want - ship.vx) * 2.2; ay = (dy * want - ship.vy) * 2.2;
      const am = Math.hypot(ax, ay);
      if (am > st.thrust) { ax = ax / am * st.thrust; ay = ay / am * st.thrust; }
      thrusting = am > 12;
    }
  }
  ship.vx += ax * dt; ship.vy += ay * dt;
  const drag = Math.pow(0.35, dt); // long drift: velocity decays slowly
  ship.vx *= drag; ship.vy *= drag;
  const sp = Math.hypot(ship.vx, ship.vy);
  if (sp > st.topSpeed * 1.6) { ship.vx *= (st.topSpeed * 1.6) / sp; ship.vy *= (st.topSpeed * 1.6) / sp; }
  const moved = Math.hypot(ship.vx, ship.vy) * dt;
  ship.x += ship.vx * dt; ship.y += ship.vy * dt;
  ship.x = clamp(ship.x, 18, 1006); ship.y = clamp(ship.y, 62, 580);
  ship.thrusting = thrusting && ship.fuel > 0;
  if (thrusting && ship.fuel > 0) {
    ship.fuel = Math.max(0, ship.fuel - burnForDistance(G, moved) - dt * 0.35);
    if (Math.random() < 0.75) {
      const back = Math.atan2(ship.vy, ship.vx) + Math.PI;
      G.fx.spawn(ship.x + Math.cos(back) * 10, ship.y + Math.sin(back) * 10,
        Math.cos(back) * 42 + ship.vx * 0.3, Math.sin(back) * 42 + ship.vy * 0.3,
        0.42, 3, Math.random() < 0.5 ? '#ffb347' : '#7fd4ff', 0.94);
    }
  }
  if (sp > 4) ship.angle = Math.atan2(ship.vy, ship.vx);
  ship.speed = sp;
  // Expedition clock: one SOL per 75 seconds of flight.
  G.dayClock += dt;
  if (G.dayClock > 75) { G.dayClock = 0; G.day += 1; }
}
