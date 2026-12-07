// ambience.js — a low ship-hum bed: filtered brown noise plus a 55 Hz
// drone, started on first interaction and ducked when muted.
import { audioContext, audioState } from './synth-core.js';
export function startAmbience() {
  const ctx = audioContext();
  if (!ctx || startAmbience.done) return;
  startAmbience.done = true;
  const len = ctx.sampleRate * 2;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; }
  const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 220;
  const g = ctx.createGain(); g.gain.value = 0.05;
  src.connect(f); f.connect(g); g.connect(ctx.destination);
  src.start();
  setInterval(() => { g.gain.value = audioState.muted ? 0 : 0.05; }, 600);
}
