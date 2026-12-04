// engine/loop.js — fixed-step game loop for EMBER REACH.
export class GameLoop {
  constructor(update, render) {
    this.update = update;
    this.render = render;
    this.last = 0;
    this.running = false;
    this.acc = 0;
    this.step = 1 / 60;
    this._tick = this._tick.bind(this);
  }
  start() {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    requestAnimationFrame(this._tick);
  }
  stop() { this.running = false; }
  _tick(now) {
    if (!this.running) return;
    let dt = (now - this.last) / 1000;
    this.last = now;
    if (dt > 0.25) dt = 0.25;
    this.acc += dt;
    let guard = 0;
    while (this.acc >= this.step && guard < 5) {
      this.update(this.step);
      this.acc -= this.step;
      guard++;
    }
    this.render();
    requestAnimationFrame(this._tick);
  }
}
