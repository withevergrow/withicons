// forge/hand/sketch/fuel.mjs — a petrol pump: tall box with a display window, a hose leaving the side and curling up
// to the nozzle hung on top, standing on a base line, replacing a rough box with an odd hook.
const r2 = n => Math.round(n * 100) / 100
const ghost = (d, dx, dy, k = 0.012) => d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, x, y) =>
  `${r2(+x + dx + (+y - 12) * k)} ${r2(+y + dy - (+x - 12) * k)}`)
// a pencil ring: four quarter Beziers from the top, running a touch past the start
const ring = (cx, cy, r) => { const k = 0.552 * r, P = (x, y) => `${r2(x)} ${r2(y)}`
  return `M${P(cx - 0.2 * r, cy - r)}C${P(cx + k, cy - r - 0.03)} ${P(cx + r, cy - k)} ${P(cx + r, cy)}C${P(cx + r, cy + k)} ${P(cx + k, cy + r)} ${P(cx, cy + r)}`
    + `C${P(cx - k, cy + r)} ${P(cx - r, cy + k)} ${P(cx - r, cy)}C${P(cx - r, cy - k)} ${P(cx - k, cy - r)} ${P(cx + 0.25 * r, cy - r + 0.06)}` }
// hachure at -38deg centred on (x, y)
const hatch = (x, y, len) => { const dx = 0.788 * len / 2, dy = 0.616 * len / 2; return `M${r2(x - dx)} ${r2(y + dy)}L${r2(x + dx)} ${r2(y - dy)}` }
const GHOST = { 'stroke-width': 0.5, 'stroke-opacity': 0.5 }, SHADE = { 'stroke-width': 0.8, 'stroke-opacity': 0.5 }
const BOX = 'M5.6 3Q9 2.9 12 3Q13.4 3.1 13.5 4.5Q13.6 12 13.5 19.8L4.1 19.8Q4 12 4.1 4.5Q4.2 3.1 5.6 3Z'
const WINDOW = 'M6.5 5.6Q8.8 5.5 11.1 5.6L11.1 9.4Q8.8 9.5 6.5 9.4Z'
const BASE = 'M2.5 20.3Q9 20.2 15.5 20.35'
const HOSE = 'M13.6 14.6Q16.3 14.6 16.4 12.2Q16.4 10.2 16.4 8.4Q16.5 6.4 18.4 6.4Q20.2 6.5 20.3 8.4L20.3 16.4Q20.3 18.6 18.4 18.6'
const NOZZLE = 'M19.5 8.4L19.7 5.6Q19.8 4.8 20.6 4.9Q21.4 5 21.3 5.8L21.1 8.4ZM20.4 4.9L20.2 3.4'
export default function render() {
  return [
    ['path', { d: hatch(7.2, 15.8, 1.6) + hatch(9.6, 15.4, 1.6) + hatch(11.4, 14.4, 1.1), ...SHADE }],
    ['path', { d: ghost(BOX + BASE, 0.3, -0.3), ...GHOST, class: 'wm-k' }],
    ['path', { d: BOX + WINDOW + BASE, class: 'wm-k' }],
    ['path', { d: HOSE + NOZZLE, class: 'wm-a' }],
  ]
}
