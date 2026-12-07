// synth-music.js — generative ambient music: a slow minor-key pad cycle
// with a sparse pentatonic pluck melody, scheduled bar by bar. Different
// seed per screen mood (map = calm, surface = tense, void = sparse).
import { tone, audioContext, audioState } from './synth-core.js';
const CHORDS = [ [110, 165, 220, 262], [87, 131, 175, 220], [98, 147, 196, 247], [110, 165, 208, 262] ];
const PENTA = [440, 523, 587, 659, 784, 880];
export function makeMusic() {
  let timer = null, bar = 0;
  function scheduleBar() {
    if (!audioContext() || audioState.muted) return;
    const chord = CHORDS[bar % CHORDS.length];
    for (const f of chord) tone(f, 3.6, 'triangle', 0.045);
    tone(chord[0] / 2, 3.6, 'sine', 0.06);
    const plucks = 1 + (bar % 3);
    for (let i = 0; i < plucks; i++) {
      if (Math.random() < 0.75) tone(PENTA[Math.floor(Math.random() * PENTA.length)], 0.7, 'sine', 0.05, 0.4 + i * 1.1 + Math.random() * 0.4);
    }
    bar += 1;
  }
  return {
    start() { if (timer) return; timer = setInterval(scheduleBar, 3600); },
    stop() { if (timer) clearInterval(timer); timer = null; },
  };
}
