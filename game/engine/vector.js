// vector.js — tiny 2D vector helpers used by flight physics and rendering.
export const vec = (x = 0, y = 0) => ({ x, y });
export const add = (a, b) => ({ x: a.x + b.x, y: a.y + b.y });
export const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y });
export const scale = (a, s) => ({ x: a.x * s, y: a.y * s });
export const len = (a) => Math.hypot(a.x, a.y);
export const norm = (a) => { const l = len(a) || 1; return { x: a.x / l, y: a.y / l }; };
export const angleOf = (a) => Math.atan2(a.y, a.x);
export const fromAngle = (ang, mag = 1) => ({ x: Math.cos(ang) * mag, y: Math.sin(ang) * mag });
