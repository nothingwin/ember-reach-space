// input.js — keyboard + mouse state for the canvas. Clicks are queued so
// screens consume them once, in draw order of the button registry.
export function makeInput(canvas) {
  const input = {
    keys: new Set(),
    mouse: { x: 0, y: 0, down: false },
    clicks: [],
    attach() {
      const rect = () => canvas.getBoundingClientRect();
      window.addEventListener('keydown', (e) => {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
        input.keys.add(e.key.length === 1 ? e.key.toLowerCase() : e.key);
        input.lastKey = e.key;
      });
      window.addEventListener('keyup', (e) => input.keys.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key));
      canvas.addEventListener('mousemove', (e) => {
        const r = rect();
        input.mouse.x = (e.clientX - r.left) * (canvas.width / r.width);
        input.mouse.y = (e.clientY - r.top) * (canvas.height / r.height);
      });
      canvas.addEventListener('mousedown', (e) => {
        const r = rect();
        const x = (e.clientX - r.left) * (canvas.width / r.width);
        const y = (e.clientY - r.top) * (canvas.height / r.height);
        input.mouse.down = true;
        input.clicks.push({ x, y });
      });
      window.addEventListener('mouseup', () => { input.mouse.down = false; });
    },
    pressed(key) { return input.keys.has(key); },
    consumeClicks() { const c = input.clicks; input.clicks = []; return c; },
  };
  return input;
}
