// render/effects.js — particles, floating text and shockwave rings.
export class Particles {
  constructor() { this.list = []; }
  burst(x, y, color, n = 24, speed = 160) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = speed * (0.3 + Math.random() * 0.7);
      this.list.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.5 + Math.random() * 0.5, max: 1, color, r: 1.5 + Math.random() * 2.5 });
    }
  }
  sparkle(x, y, color) { this.burst(x, y, color, 8, 60); }
  update(dt) {
    for (const p of this.list) {
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.vx *= 0.98; p.vy *= 0.98;
      p.life -= dt;
    }
    this.list = this.list.filter((p) => p.life > 0);
  }
  draw(ctx) {
    for (const p of this.list) {
      ctx.globalAlpha = Math.max(0, p.life / p.max);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}
export class FloatTexts {
  constructor() { this.list = []; }
  add(x, y, str, color = '#ffd166') { this.list.push({ x, y, str, color, life: 1.4 }); }
  update(dt) { for (const f of this.list) { f.y -= 30 * dt; f.life -= dt; } this.list = this.list.filter((f) => f.life > 0); }
  draw(ctx) {
    ctx.font = '700 16px sans-serif';
    ctx.textAlign = 'center';
    for (const f of this.list) {
      ctx.globalAlpha = Math.max(0, Math.min(1, f.life));
      ctx.fillStyle = f.color;
      ctx.fillText(f.str, f.x, f.y);
    }
    ctx.globalAlpha = 1;
  }
}
export function drawCallout(ctx, str, sub, t, w = 1280) {
  const a = Math.min(1, t * 2);
  ctx.globalAlpha = a;
  ctx.font = '800 44px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ff7a2a';
  ctx.shadowColor = '#ff7a2a';
  ctx.shadowBlur = 24;
  ctx.fillText(str, w / 2, 180);
  ctx.shadowBlur = 0;
  if (sub) {
    ctx.font = '16px sans-serif';
    ctx.fillStyle = '#e8eefc';
    ctx.fillText(sub, w / 2, 214);
  }
  ctx.globalAlpha = 1;
}
