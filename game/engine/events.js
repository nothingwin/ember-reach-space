// events.js — minimal pub/sub bus so sim systems can announce discoveries,
// contract progress and anomalies without importing the UI layer.
export function makeBus() {
  const handlers = new Map();
  return {
    on(name, fn) {
      if (!handlers.has(name)) handlers.set(name, []);
      handlers.get(name).push(fn);
    },
    emit(name, payload) {
      for (const fn of handlers.get(name) || []) fn(payload);
    },
  };
}
