// collision.js — circle overlap tests for ship/planet arrival, rover/nodes
// and scan pulse/site reveals.
export const circlesHit = (ax, ay, ar, bx, by, br) => Math.hypot(bx - ax, by - ay) < ar + br;
export const pointInCircle = (px, py, cx, cy, r) => Math.hypot(px - cx, py - cy) <= r;
export const pointInRect = (px, py, x, y, w, h) => px >= x && px <= x + w && py >= y && py <= y + h;
