// engine/events.js — tiny event bus for game moments (discovery, damage, sale).
export class EventBus {
  constructor() { this.handlers = new Map(); }
  on(event, fn) {
    if (!this.handlers.has(event)) this.handlers.set(event, []);
    this.handlers.get(event).push(fn);
  }
  emit(event, payload) {
    for (const fn of this.handlers.get(event) || []) fn(payload);
  }
}
export const EVENTS = {
  DISCOVERY: 'discovery',
  DAMAGE: 'damage',
  HARVEST: 'harvest',
  SALE: 'sale',
  TRAVEL: 'travel',
  ANOMALY: 'anomaly',
};
