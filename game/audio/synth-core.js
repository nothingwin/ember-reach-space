// synth-core.js — shared WebAudio plumbing: one lazy AudioContext, a master
// gain, and a mute flag mirrored into the HUD button. No audio assets.
let ctx = null, master = null;
export const audioState = { muted: false, started: false };
export function ensureAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = audioState.muted ? 0 : 0.5;
    master.connect(ctx.destination);
    audioState.started = true;
  } catch { ctx = null; }
  return ctx;
}
export function setMuted(m) {
  audioState.muted = m;
  if (master && ctx) master.gain.setTargetAtTime(m ? 0 : 0.5, ctx.currentTime, 0.03);
}
export function tone(freq, dur, type = 'sine', vol = 0.2, when = 0, slideTo = null) {
  if (!ensureAudio() || audioState.muted) return;
  const t = ctx.currentTime + when;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master);
  o.start(t); o.stop(t + dur + 0.05);
}
export function noiseBurst(dur, vol = 0.15, freq = 800, when = 0) {
  if (!ensureAudio() || audioState.muted) return;
  const t = ctx.currentTime + when;
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 0.8;
  const g = ctx.createGain(); g.gain.value = vol;
  src.connect(f); f.connect(g); g.connect(master);
  src.start(t);
}
export function audioContext() { return ctx; }
