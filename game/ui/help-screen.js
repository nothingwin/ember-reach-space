// help-screen.js — how to play: controls, the loop, and the win/lose rules.
import { panel, button } from '../render/panel-kit.js';
import { txt, FONT, FONT_SM } from '../render/text-draw.js';
const LINES = [
  ['FLY', 'WASD / arrow keys thrust the Kestrel. She drifts — feather the drive. Click any charted planet and autopilot flies the dashed route; the tag on the line is the fuel that leg will burn.'],
  ['SCAN', 'SPACE fires a resonance pulse. Hidden sites and anomalies inside the ring are revealed — revealed sites open resonance lanes (-20% fuel) and unlock contracts.'],
  ['LAND', 'Fly into a planet and press LAND & SURVEY. Drive the rover with A/D, hold E at glowing nodes to drill. Watch the hazard timer: storms and vents bite the hull.'],
  ['TRADE', 'Sell cargo anywhere [S]. Helium-3 refines into fuel; docks sell fuel at 2 CR/unit. Stations (Kestrel Dock, Nullharbor) open the SHIPYARD: 22 upgrades in 6 categories.'],
  ['CONTRACTS', 'Accept up to 3 of 24 survey contracts [C]. Charting a whole system pays best. Finish contracts for credits and resources.'],
  ['WIN / LOSE', 'Chart all 9 systems to win. Hull at 0% or fuel gone mid-flight ends the survey. Press END SURVEY any time to bank your score. Anomalies are gambles — choose with your hull in mind.'],
];
export function drawHelpScreen(ctx, G) {
  ctx.fillStyle = 'rgba(3,5,12,0.72)'; ctx.fillRect(0, 0, 1024, 640);
  panel(ctx, 132, 60, 760, 500, 'HOW TO PLAY — THE LONG SURVEY', '#6ea8ff');
  let y = 108;
  for (const [head, body] of LINES) {
    txt(ctx, head, 152, y, 'bold 14px "Segoe UI", sans-serif', '#ffd76a');
    // wrap body manually at ~96 chars
    const words = body.split(' '); let line = '', ly = y;
    for (const w of words) {
      if ((line + ' ' + w).length > 98) { txt(ctx, line, 232, ly, FONT_SM, '#dbe9ff'); line = w; ly += 16; }
      else line = line ? line + ' ' + w : w;
    }
    txt(ctx, line, 232, ly, FONT_SM, '#dbe9ff');
    y = ly + 34;
  }
  button(G, ctx, 'back-title', 412, 574, 200, 36, '← BACK');
  txt(ctx, 'Tip: outer systems pay more and bite harder. The map rewards going further.', 512, 596 + 34, FONT, '#7dffce', 'center');
}
