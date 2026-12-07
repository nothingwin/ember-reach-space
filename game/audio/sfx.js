// sfx.js — all sound effects are synthesized: scan sweeps, reveal chimes,
// drill ticks, hull hits, contract fanfares. No samples, no files.
import { tone, noiseBurst } from './synth-core.js';
export function makeSfx() {
  return {
    click() { tone(660, 0.06, 'square', 0.08); },
    deny() { tone(160, 0.16, 'sawtooth', 0.12); tone(120, 0.2, 'sawtooth', 0.1, 0.05); },
    scan() { tone(220, 0.7, 'sine', 0.16, 0, 1420); tone(440, 0.7, 'triangle', 0.08, 0.05, 2100); },
    reveal() { tone(880, 0.14, 'sine', 0.16); tone(1174, 0.16, 'sine', 0.16, 0.09); tone(1568, 0.24, 'sine', 0.14, 0.18); },
    harvest() { tone(520, 0.07, 'triangle', 0.14); tone(780, 0.09, 'triangle', 0.12, 0.05); noiseBurst(0.08, 0.05, 2400); },
    drill() { noiseBurst(0.1, 0.07, 500); },
    hit() { noiseBurst(0.3, 0.22, 300); tone(90, 0.32, 'sawtooth', 0.16, 0, 45); },
    warn() { tone(740, 0.12, 'square', 0.1); tone(740, 0.12, 'square', 0.1, 0.18); },
    arrive() { tone(392, 0.16, 'triangle', 0.14); tone(523, 0.2, 'triangle', 0.14, 0.1); tone(659, 0.3, 'triangle', 0.12, 0.2); },
    chart() { tone(523, 0.12, 'sine', 0.14); tone(659, 0.12, 'sine', 0.14, 0.08); tone(784, 0.12, 'sine', 0.14, 0.16); tone(1046, 0.3, 'sine', 0.14, 0.24); },
    contract() { tone(587, 0.1, 'square', 0.08); tone(880, 0.22, 'square', 0.08, 0.08); },
    buy() { tone(700, 0.08, 'triangle', 0.14); tone(1050, 0.14, 'triangle', 0.14, 0.06); noiseBurst(0.06, 0.04, 3000); },
    victory() { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.34, 'triangle', 0.14, i * 0.13)); },
    gameover() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.4, 'sawtooth', 0.1, i * 0.18)); },
  };
}
