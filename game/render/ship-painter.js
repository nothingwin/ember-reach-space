// ship-painter.js — the survey ship Kestrel: a recognisable arrow-hull
// silhouette whose shape grows with installed modules (bigger drive glow,
// shield ring, cargo pods, sensor dish, drill prow, tank pods).
export function drawShip(ctx, x, y, angle, G, scale = 1) {
  const u = G ? G.upgrades : {};
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.scale(scale, scale);
  // engine glow
  const driveTier = (u['ion-thrusters'] ? 1 : 0) + (u['plasma-drive'] ? 1 : 0) + (u['ember-ramjet'] ? 1 : 0);
  if (G && G.ship.thrusting) {
    const fl = 12 + driveTier * 4 + Math.sin(G.time * 40) * 3;
    const gr = ctx.createLinearGradient(-10, 0, -10 - fl, 0);
    gr.addColorStop(0, 'rgba(160,220,255,0.95)'); gr.addColorStop(0.4, 'rgba(255,160,60,0.8)'); gr.addColorStop(1, 'rgba(255,80,20,0)');
    ctx.fillStyle = gr;
    ctx.beginPath(); ctx.moveTo(-10, -3.4); ctx.lineTo(-10 - fl, 0); ctx.lineTo(-10, 3.4); ctx.closePath(); ctx.fill();
  }
  // tank pods
  if (u['aux-tank'] || u['stellar-reservoir']) { ctx.fillStyle = '#7dff8a'; ctx.fillRect(-8, -9.5, 9, 3.4); ctx.fillRect(-8, 6.1, 9, 3.4); }
  // wings
  ctx.fillStyle = '#31435f';
  ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(-11, -11); ctx.lineTo(-6, -3); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(-11, 11); ctx.lineTo(-6, 3); ctx.closePath(); ctx.fill();
  // cargo pods
  if (u['expanded-hold'] || u['ore-bays'] || u['quantum-manifest']) { ctx.fillStyle = '#8a6d3b'; ctx.fillRect(-7, -6.4, 6, 3); ctx.fillRect(-7, 3.4, 6, 3); }
  // hull
  const hg = ctx.createLinearGradient(0, -6, 0, 6);
  hg.addColorStop(0, '#e8eef7'); hg.addColorStop(0.5, '#9fb2cc'); hg.addColorStop(1, '#5d718f');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(3, -5); ctx.lineTo(-10, -3.6); ctx.lineTo(-10, 3.6); ctx.lineTo(3, 5); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#22314d'; ctx.lineWidth = 1; ctx.stroke();
  // drill prow
  if (u['laser-drill'] || u['plasma-cutter'] || u['core-extractor']) { ctx.fillStyle = '#ff9d5c'; ctx.beginPath(); ctx.moveTo(13, -1.6); ctx.lineTo(19, 0); ctx.lineTo(13, 1.6); ctx.closePath(); ctx.fill(); }
  // cockpit + stripe
  ctx.fillStyle = '#7fd4ff'; ctx.beginPath(); ctx.arc(5.5, 0, 2.3, 0, 7); ctx.fill();
  ctx.fillStyle = '#ff7a59'; ctx.fillRect(-4, -1, 7, 2);
  // sensor dish
  if (u['deep-scanner'] || u['resonance-array'] || u['void-listener']) {
    ctx.strokeStyle = '#c792ff'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(-3, -7.6, 2.6, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.fillStyle = '#c792ff'; ctx.fillRect(-3.6, -6.4, 1.2, 2.6);
  }
  ctx.restore();
  // shield ring (unrotated)
  if (u['deflector-mesh'] || u['storm-ward'] || u['void-aegis']) {
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.strokeStyle = 'rgba(139,233,255,0.4)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, 0, 17, 0, 7); ctx.stroke();
    ctx.restore();
  }
}
