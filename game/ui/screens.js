// ui/screens.js — title, pause and briefing screen cards (DOM overlay).
export function titleHtml(save) {
  return `
    <h1>EMBER REACH</h1>
    <p class="big">Seven star systems. Twelve planets. One dying cluster to map.</p>
    <p>You are Captain of the survey ship <b>Kestrel</b>. Chart the Ember Reach before its stars go dark.
    Fuel and time make every route a decision. Discoveries change the next move. The map rewards going further.</p>
    <table>
      <tr><th>BEST RUN</th><td>${save.bestScore} (${save.bestGrade})</td></tr>
      <tr><th>TOTAL CREDITS</th><td>${save.totalCredits}</td></tr>
      <tr><th>EXPEDITIONS</th><td>${save.expeditions}</td></tr>
      <tr><th>DISCOVERIES</th><td>${save.discoveries.length}</td></tr>
    </table>
    <button data-act="start">BEGIN EXPEDITION</button>
    <button data-act="help" class="ghost">HOW TO PLAY</button>
    <button data-act="shipyard" class="ghost">SHIPYARD</button>
    <p>Keyboard + mouse · Sound on recommended · Your upgrades and discoveries persist between expeditions.</p>`;
}
export function pauseHtml() {
  return `
    <h2>PAUSED</h2>
    <p>The Kestrel holds position. The stars wait.</p>
    <button data-act="resume">RESUME</button>
    <button data-act="shipyard">SHIPYARD</button>
    <button data-act="help" class="ghost">HOW TO PLAY</button>
    <button data-act="quit" class="ghost">ABANDON EXPEDITION</button>`;
}
export function surfaceBarHtml(planet, timeLeft, nodesLeft) {
  return `<p><b>${planet.name}</b> — ${planet.hazard} · hazard timer ${Math.ceil(timeLeft)}s · nodes left ${nodesLeft}</p>`;
}
