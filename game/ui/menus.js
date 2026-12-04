// ui/menus.js — shipyard menu: 18-upgrade grid with buy states.
import { UPGRADES } from '../content/upgrades-data.js';
import { canBuy } from '../sim/upgrades.js';
export function shipyardHtml(state, wallet) {
  const cells = UPGRADES.map((u) => {
    const check = canBuy(state, wallet, u);
    const owned = state.owned.has(u.id);
    const resCost = Object.entries(u.res || {}).map(([k, v]) => `${k.toUpperCase()} ${v}`).join(' + ');
    const cost = `${u.cost} CR${resCost ? ' + ' + resCost : ''}`;
    const label = owned ? 'INSTALLED ✓' : check.ok ? 'BUY — ' + cost : check.reason + ' — ' + cost;
    return `<div class="upgrade-cell ${owned ? 'owned' : ''}">
      <div class="name">${u.name}</div>
      <div>${u.cat} — ${u.desc}</div>
      <button data-act="buy-${u.id}" ${owned || !check.ok ? 'disabled' : ''}>${label}</button>
    </div>`;
  }).join('');
  return `
    <h2>SHIPYARD — KESTREL REFIT</h2>
    <p>Credits: <b>${wallet.credits}</b> · Aether ${wallet.aether} · He-3 ${wallet.helium} · Xeno ${wallet.xeno} · Bio ${wallet.bio}</p>
    <p>Upgrades are permanent across expeditions. Owned: ${state.owned.size} / 18.</p>
    <div class="upgrade-grid">${cells}</div>
    <button data-act="close">BACK</button>`;
}
export function sellBarHtml(wallet, value) {
  return `<p>Hold value: <b>${value} CR</b> — sell everything at the shipyard?</p>
    <button data-act="sell">SELL ALL RESOURCES</button>`;
}
