// ui/briefing.js — surface briefing strip and lift-off prompt (DOM overlay helpers).
export function surfaceBriefHtml(planet, nodesLeft, timeLeft) {
  return `<div class="card" style="width:520px">
    <h2>${planet.name} — SURFACE OPS</h2>
    <p>${planet.desc}</p>
    <p>Hazard: <b>${planet.hazard}</b> · Nodes left: <b>${nodesLeft}</b> · Window: <b>${Math.ceil(timeLeft)}s</b></p>
    <p>Click glowing nodes to harvest. Press <span class="kbd">E</span> to lift off.</p>
    <button data-act="close">BEGIN HARVEST</button>
  </div>`;
}
export function liftOffHtml(planet) {
  return `<p>Leaving ${planet ? planet.name : 'the surface'} — cargo secured.</p>`;
}
