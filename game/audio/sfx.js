// audio/sfx.js — named sound effects built on the Synth.
export class Sfx {
  constructor(synth) { this.s = synth; }
  click() { this.s.tone(880, 0.06, 'square', 0.08); }
  thrust() { this.s.noise(0.12, 0.06, 900); }
  land() { this.s.tone(220, 0.25, 'sine', 0.2, 90); this.s.noise(0.2, 0.12, 500); }
  harvest() { this.s.tone(660, 0.08, 'sine', 0.15, 990); this.s.tone(990, 0.12, 'sine', 0.12, 1320, 0.07); }
  coin() { this.s.tone(1046, 0.1, 'triangle', 0.15); this.s.tone(1568, 0.18, 'triangle', 0.12, null, 0.08); }
  buy() { this.s.chord([523, 659, 784], 0.3, 'triangle', 0.12); }
  denied() { this.s.tone(160, 0.18, 'square', 0.12, 110); }
  alarm() { this.s.tone(440, 0.15, 'sawtooth', 0.12, 330); this.s.tone(330, 0.15, 'sawtooth', 0.12, 440, 0.16); }
  anomaly() { this.s.tone(320, 0.5, 'sine', 0.14, 960); this.s.tone(480, 0.5, 'sine', 0.1, 1440, 0.1); }
  victory() { this.s.chord([523, 659, 784, 1046], 0.9, 'triangle', 0.12); }
  gameover() { this.s.tone(330, 0.8, 'sawtooth', 0.12, 55); this.s.noise(0.6, 0.15, 300, 0.1); }
  warp() { this.s.noise(0.5, 0.1, 2400); this.s.tone(180, 0.5, 'sine', 0.12, 720); }
}
