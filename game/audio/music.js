// audio/music.js — ambient generative music loop for EMBER REACH.
const SCALE = [220.0, 261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33];
export class Music {
  constructor(synth) {
    this.s = synth;
    this.on = false;
    this.timer = null;
    this.step = 0;
  }
  start() {
    if (this.on) return;
    this.on = true;
    this._schedule();
  }
  stop() {
    this.on = false;
    if (this.timer) { clearTimeout(this.timer); this.timer = null; }
  }
  _schedule() {
    if (!this.on) return;
    const idx = this.step % SCALE.length;
    const root = SCALE[idx];
    // Slow pad: root + fifth, long tones.
    this.s.tone(root, 2.4, 'sine', 0.045);
    this.s.tone(root * 1.5, 2.4, 'sine', 0.03, null, 0.1);
    if (this.step % 4 === 2) this.s.tone(root * 2, 1.2, 'triangle', 0.03, null, 0.4);
    this.step++;
    this.timer = setTimeout(() => this._schedule(), 2400);
  }
}
