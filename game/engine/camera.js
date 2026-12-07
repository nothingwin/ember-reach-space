// camera.js — the galaxy map is one 1024x640 chart, so the camera is a
// subtle parallax/shake layer rather than a scrolling viewport: it drifts
// a few pixels toward the ship and shakes on hull impacts.
import { clamp, lerp } from './utils.js';
export function makeCamera() {
  return {
    x: 0, y: 0, shake: 0,
    update(dt, focusX, focusY) {
      this.x = lerp(this.x, clamp((focusX - 512) * 0.03, -14, 14), 1 - Math.pow(0.001, dt));
      this.y = lerp(this.y, clamp((focusY - 320) * 0.03, -10, 10), 1 - Math.pow(0.001, dt));
      this.shake = Math.max(0, this.shake - dt * 14);
    },
    kick(amount) { this.shake = Math.min(9, this.shake + amount); },
    offset(t) {
      if (this.shake <= 0) return { x: this.x, y: this.y };
      return {
        x: this.x + Math.sin(t * 61) * this.shake * 0.6,
        y: this.y + Math.cos(t * 53) * this.shake * 0.6,
      };
    },
  };
}
