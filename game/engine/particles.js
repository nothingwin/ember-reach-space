// particles.js — pooled particle system for thrust trails, scan sparks,
// harvest bursts and explosion debris. One pool, no allocation per frame.
const MAX = 420;
export function makeParticles() {
  const pool = [];
  for (let i = 0; i < MAX; i++) pool.push({ alive: false, x: 0, y: 0, vx: 0, vy: 0, life: 0, max: 1, size: 2, color: '#fff', drag: 1 });
  let cursor = 0;
  function spawn(x, y, vx, vy, life, size, color, drag = 0.98) {
    const p = pool[cursor]; cursor = (cursor + 1) % MAX;
    Object.assign(p, { alive: true, x, y, vx, vy, life, max: life, size, color, drag });
  }
  return {
    spawn,
    burst(x, y, n, color, speed = 60, life = 0.7, size = 2.4) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, s = speed * (0.3 + Math.random() * 0.9);
        spawn(x, y, Math.cos(a) * s, Math.sin(a) * s, life * (0.5 + Math.random() * 0.8), size, color);
      }
    },
    update(dt) {
      for (const p of pool) {
        if (!p.alive) continue;
        p.life -= dt; if (p.life <= 0) { p.alive = false; continue; }
        p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= p.drag; p.vy *= p.drag;
      }
    },
    draw(ctx) {
      for (const p of pool) {
        if (!p.alive) continue;
        ctx.globalAlpha = Math.max(0, p.life / p.max);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      }
      ctx.globalAlpha = 1;
    },
  };
}
