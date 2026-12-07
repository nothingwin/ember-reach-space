// nebula.js — soft colour clouds of the dying Ember Reach: ember orange
// near home, violet toward the Void. Pre-rendered to an offscreen canvas.
let cached = null;
export function drawNebula(ctx) {
  if (!cached) {
    cached = document.createElement('canvas');
    cached.width = 1024; cached.height = 640;
    const c = cached.getContext('2d');
    const blobs = [
      [150, 150, 300, 'rgba(255,120,40,0.16)'], [380, 110, 240, 'rgba(80,160,255,0.12)'],
      [620, 140, 260, 'rgba(90,255,160,0.10)'], [870, 130, 250, 'rgba(255,90,60,0.13)'],
      [190, 340, 260, 'rgba(60,140,255,0.13)'], [440, 330, 240, 'rgba(255,200,80,0.10)'],
      [690, 340, 260, 'rgba(80,255,190,0.11)'], [900, 330, 240, 'rgba(190,160,255,0.12)'],
      [520, 510, 320, 'rgba(160,80,255,0.16)'], [120, 540, 200, 'rgba(255,120,40,0.08)'],
      [830, 530, 220, 'rgba(255,80,180,0.09)'],
    ];
    for (const [x, y, r, col] of blobs) {
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
    }
  }
  ctx.drawImage(cached, 0, 0);
}
