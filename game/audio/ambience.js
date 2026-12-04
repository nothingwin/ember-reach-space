// audio/ambience.js — low ship hum and wind beds under the music loop.
export class Ambience {
  constructor(synth) { this.s = synth; this.on = false; }
  start() {
    if (this.on) return;
    this.on = true;
    // A slow low drone, re-triggered by the music scheduler's pace.
    this.s.tone(55, 3.0, 'sine', 0.05);
    this.s.tone(82.5, 3.0, 'sine', 0.025, null, 0.4);
  }
  wind() { this.s.noise(1.2, 0.04, 400); }
  stop() { this.on = false; }
}
