// ui/log.js — discovery log panel (DOM) for EMBER REACH.
export class DiscoveryLog {
  constructor(el) {
    this.el = el;
    this.entries = [];
  }
  add(text, kind = '') {
    this.entries.push({ text, kind });
    if (this.entries.length > 8) this.entries.shift();
    this.render();
  }
  render() {
    const items = this.entries.map((e, i) =>
      `<div class="entry ${i === this.entries.length - 1 ? 'latest' : ''} ${e.kind}">${e.text}</div>`).join('');
    this.el.innerHTML = '<h3>DISCOVERY LOG</h3>' + items;
  }
  clear() { this.entries = []; this.render(); }
}
