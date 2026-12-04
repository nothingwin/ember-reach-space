// engine/timer.js — countdown timers (hazard windows, travel legs, callouts).
export class Timer {
  constructor(duration) { this.duration = duration; this.left = duration; this.running = false; }
  start(duration) { if (duration !== undefined) this.duration = duration; this.left = this.duration; this.running = true; }
  stop() { this.running = false; }
  tick(dt) {
    if (!this.running) return false;
    this.left -= dt;
    if (this.left <= 0) { this.left = 0; this.running = false; return true; }
    return false;
  }
  get fraction() { return this.duration > 0 ? this.left / this.duration : 0; }
  get done() { return this.left <= 0; }
}
export class Interval {
  constructor(every) { this.every = every; this.acc = 0; }
  tick(dt) { this.acc += dt; if (this.acc >= this.every) { this.acc -= this.every; return true; } return false; }
}
