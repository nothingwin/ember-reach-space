// engine/camera.js — screen shake and drift for impact moments.
import { range } from './rng.js';
export class Camera {
  constructor() { this.shake = 0; this.x = 0; this.y = 0; }
  kick(amount) { this.shake = Math.max(this.shake, amount); }
  update(dt) {
    if (this.shake > 0.1) {
      this.x = (Math.random() - 0.5) * this.shake;
      this.y = (Math.random() - 0.5) * this.shake;
      this.shake *= Math.pow(0.02, dt);
    } else { this.x = 0; this.y = 0; this.shake = 0; }
  }
  apply(ctx) { ctx.translate(this.x, this.y); }
}
export function driftOffset(t, amp = 6) { return Math.sin(t * 0.4) * amp; }
export { range };
