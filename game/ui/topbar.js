// ui/topbar.js — DOM top HUD: resources, fuel, hull, day, mute button.
import { fmt } from '../engine/utils.js';
export class TopBar {
  constructor(root) {
    this.root = root;
    this.els = {
      system: document.getElementById('hud-system'),
      day: document.getElementById('hud-day'),
      credits: document.getElementById('res-credits'),
      fuel: document.getElementById('res-fuel'),
      aether: document.getElementById('res-aether'),
      helium: document.getElementById('res-helium'),
      xeno: document.getElementById('res-xeno'),
      bio: document.getElementById('res-bio'),
      hull: document.getElementById('hud-hull'),
      mute: document.getElementById('btn-mute'),
    };
  }
  show() { this.root.hidden = false; }
  hide() { this.root.hidden = true; }
  update(wallet, exp, systemName, muted) {
    this.els.system.textContent = systemName || '—';
    this.els.day.textContent = 'SOL ' + exp.day;
    this.els.credits.innerHTML = 'CR <b>' + fmt(wallet.credits) + '</b>';
    this.els.fuel.innerHTML = 'FUEL <b>' + Math.floor(wallet.fuel) + '/' + wallet.fuelMax + '</b>';
    this.els.aether.innerHTML = 'AETHER <b>' + wallet.aether + '</b>';
    this.els.helium.innerHTML = 'HE-3 <b>' + wallet.helium + '</b>';
    this.els.xeno.innerHTML = 'XENO <b>' + wallet.xeno + '</b>';
    this.els.bio.innerHTML = 'BIO <b>' + wallet.bio + '</b>';
    this.els.hull.textContent = 'HULL ' + Math.max(0, Math.floor(wallet.hull)) + '%';
    this.els.hull.style.color = wallet.hull < 30 ? '#ff4d5e' : '';
    this.els.mute.textContent = muted ? 'SOUND OFF' : 'SOUND ON';
  }
  onMute(fn) { this.els.mute.addEventListener('click', fn); }
  onHelp(fn) { document.getElementById('btn-help').addEventListener('click', fn); }
}
