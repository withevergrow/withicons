// forge/hand/sketch/lasso.mjs — a dashed freehand selection loop whose solid tail curls down, with a small
// pointer arrow just past the tail end (not touching), replacing a closed lump that read as a speech bubble.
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
const LOOP = 'M10.4 13.3C5.8 13.6 2.8 11.6 3.3 8.6C3.8 5.2 8 2.9 12.8 2.6C17.6 2.3 21.2 4.4 20.6 7.6C20.1 10.6 16 12.3 12.3 12.6'
const TAIL = 'M12.3 12.6C10.3 12.8 8.6 13.8 8.7 15.3C8.8 16.9 10.6 17.6 12.6 17.4'
const ARROW = 'M15.4 15.4L20.6 17.6L18.3 18.4L17.4 20.8Z'
export default function render() {
  return [
    ['path', { d: ghost(TAIL, 0.3, -0.3), ...GHOST, class: 'wm-k' }],
    ['path', { d: LOOP, 'stroke-dasharray': '2.4 1.7', class: 'wm-k' }],
    ['path', { d: TAIL, class: 'wm-k' }],
    ['path', { d: hatch(17.7, 17.6, 1), ...SHADE, class: 'wm-a' }],
    ['path', { d: ARROW, class: 'wm-a' }],
  ]
}
