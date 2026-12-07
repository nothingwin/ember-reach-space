// timer.js — cooldowns and one-shot timers keyed by name, ticked once per frame.
export function makeTimers() {
  const map = new Map();
  return {
    set(name, seconds) { map.set(name, seconds); },
    get(name) { return map.get(name) || 0; },
    ready(name) { return (map.get(name) || 0) <= 0; },
    tick(dt) { for (const [k, v] of map) map.set(k, v - dt); },
    clear(name) { map.delete(name); },
  };
}
