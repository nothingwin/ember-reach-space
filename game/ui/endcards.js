// ui/endcards.js — expedition results, game-over and victory cards.
export function resultsHtml({ title, score, grade, credits, resources, discoveries, systemsMapped, planetsVisited, bestScore, endless }) {
  const disc = discoveries.length
    ? discoveries.map((d) => `<tr><td>${d.name}</td><td>+${d.points}</td></tr>`).join('')
    : '<tr><td>No discoveries logged</td><td>—</td></tr>';
  return `
    <h1>${title}</h1>
    <p class="big">SCORE ${score} &nbsp;·&nbsp; GRADE ${grade}</p>
    <p>Best run: ${bestScore} · Credits earned: ${credits} · Resources banked: ${resources}</p>
    <table>
      <tr><th>SYSTEMS MAPPED</th><td>${systemsMapped} / 7</td></tr>
      <tr><th>PLANETS VISITED</th><td>${planetsVisited} / 12</td></tr>
    </table>
    <h2>DISCOVERIES</h2>
    <table><tr><th>FIND</th><th>PTS</th></tr>${disc}</table>
    ${endless ? '<p>Endless mode unlocked — keep flying, Captain.</p>' : ''}
    <button data-act="again">NEW EXPEDITION</button>
    ${endless ? '<button data-act="endless">KEEP FLYING (ENDLESS)</button>' : ''}
    <button data-act="title" class="ghost">TITLE SCREEN</button>`;
}
export function helpHtml() {
  return `
    <h2>HOW TO PLAY</h2>
    <p><span class="kbd">CLICK</span> a planet on the galaxy map to plot a course, then fly. Travel burns fuel and days.</p>
    <p>On a surface, <span class="kbd">CLICK</span> glowing resource nodes to harvest them before the hazard timer ends. Press <span class="kbd">E</span> to lift off.</p>
    <p>Anomalies offer a risky choice and a safe one. Upgrades at the shipyard (<span class="kbd">U</span>) are permanent across expeditions.</p>
    <p>Map all 7 systems to win. Lose all hull or all fuel and the expedition ends.</p>
    <p>Keys: <span class="kbd">WASD / arrows</span> thrust · <span class="kbd">SHIFT</span> boost · <span class="kbd">M</span> mute · <span class="kbd">H</span> help · <span class="kbd">Esc</span> pause · <span class="kbd">U</span> shipyard · <span class="kbd">1–9</span> quick-select planet.</p>
    <button data-act="close">GOT IT</button>`;
}
