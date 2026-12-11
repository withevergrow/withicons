// forge/hand/sketch/dental-chair.mjs — a pencil dental chair in side view: headrest block, thick reclined back, seat and
// sloping leg rest on a pedestal and foot bar, with an overhead lamp on a swing arm, replacing a thin stick chair.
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
const HEAD = 'M3.2 3.4Q4.4 3.1 5.6 3.3Q6.4 3.5 6.3 4.3L6.1 5.6Q5.95 6.4 5.1 6.4Q3.9 6.45 2.85 6.2Q2.1 6 2.2 5.2L2.4 4Q2.5 3.5 3.2 3.4Z'
const CHAIR = 'M5.1 8.4Q5.6 7.7 6.4 8.1Q6.9 8.4 7.2 9L9.6 12.4L15.3 12.4Q15.9 12.4 16.4 12.8L20.2 15.9Q20.8 16.5 20.3 17.2Q19.7 17.9 19 17.4L15 14.8L9.1 14.8Q8.3 14.8 7.9 14.2L5.2 9.8Q4.85 9.1 5.1 8.4Z'
const BASE = 'M12.1 14.9Q12.05 17.6 12.1 20.2M7.6 20.4Q12 20.3 16.6 20.45'
const LAMP = 'M15.5 2.5Q16.9 3.8 18.3 5.3M16.3 8.1Q16.5 5.6 18.6 5.5Q20.8 5.6 21 8.1Q18.65 8.2 16.3 8.1Z'
export default function render() {
  return [
    ['path', { d: hatch(7.2, 11.6, 1.4) + hatch(10.9, 14, 1.2) + hatch(13.2, 14, 1.2), ...SHADE }],
    ['path', { d: ghost(CHAIR + BASE, 0.3, -0.3), ...GHOST, class: 'wm-k' }],
    ['path', { d: CHAIR + HEAD + BASE, class: 'wm-k' }],
    ['path', { d: ghost(LAMP, 0.3, -0.3), ...GHOST, class: 'wm-a' }],
    ['path', { d: LAMP, class: 'wm-a' }],
  ]
}
