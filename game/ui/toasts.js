// ui/toasts.js — big center callout toasts (DOM) for EMBER REACH.
export class Toasts {
  constructor(el) {
    this.el = el;
    this.timer = null;
  }
  show(text, ms = 2200) {
    this.el.textContent = text;
    this.el.hidden = false;
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => { this.el.hidden = true; }, ms);
  }
  hide() { this.el.hidden = true; if (this.timer) clearTimeout(this.timer); }
}
