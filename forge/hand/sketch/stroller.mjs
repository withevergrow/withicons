// forge/hand/sketch/stroller.mjs — a pram in side view: a half-dome hood with one rib over a deep basket, a single push
// handle running from the frame corner, and two wheels on short struts, replacing loosely joined parts.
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
const BASKET = 'M3.2 10.1Q10 10 16.8 10.1C16.6 13.6 13.6 15.6 10 15.6C6.4 15.6 3.4 13.6 3.2 10.1Z'
const HANDLE = 'M16.6 10.2L19.4 4.6Q19.6 4 20.3 4H21.3'
const STRUTS = 'M7.6 15.4L6.9 16.6M12.4 15.4L13.1 16.6'
const HOOD = 'M3.6 9.6C3.6 6 6.1 3.3 9.7 3.2V9.6M9.6 9.5L5.2 5.3'
const WHEELS = ring(6.4, 19, 1.9) + ring(13.6, 19, 1.9)
export default function render() {
  return [
    ['path', { d: hatch(7, 7.4, 1.2) + hatch(8, 8.4, 0.8) + hatch(13.6, 12.6, 1.2), ...SHADE }],
    ['path', { d: ghost(BASKET + HANDLE, 0.3, -0.3), ...GHOST, class: 'wm-k' }],
    ['path', { d: BASKET + HANDLE + STRUTS, class: 'wm-k' }],
    ['path', { d: HOOD, class: 'wm-a' }],
    ['path', { d: WHEELS, class: 'wm-k' }],
  ]
}
