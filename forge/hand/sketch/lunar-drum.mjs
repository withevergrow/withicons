// forge/hand/sketch/lunar-drum.mjs — a shallow festival drum: oval head, straight sides with a studded band under the
// rim and a bottom band, on two short feet, with the beater held clear above the head, replacing a cramped drum.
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
const HEAD = 'M3 11.2C3 9.6 7 8.4 12 8.4C17 8.4 21 9.6 21 11.2C21 12.8 17 14 12 14C7 14 3 12.8 3 11.1'
const BODY = 'M3 11.4V17.2C3 18.8 7 20 12 20C17 20 21 18.8 21 17.2V11.4M3.3 16.2C5 17.4 8.3 18.1 12 18.1C15.7 18.1 19 17.4 20.7 16.2'
const FEET = 'M6 19.4L5.3 21.4M18 19.4L18.7 21.4'
const STUDS = [[5.2, 14.4], [8.4, 15.4], [12, 15.75], [15.6, 15.4], [18.8, 14.4]]
const STICK = 'M19.6 2.4L15.1 6' + ring(14.2, 6.7, 1)
export default function render() {
  return [
    ['path', { d: hatch(17.6, 17.6, 1.2) + hatch(19.4, 16.9, 0.9), ...SHADE }],
    ['path', { d: ghost(HEAD + BODY, 0.3, -0.3), ...GHOST, class: 'wm-k' }],
    ['path', { d: HEAD + BODY + FEET, class: 'wm-k' }],
    ...STUDS.map(([cx, cy]) => ['circle', { cx, cy, r: 0.5, fill: 'currentColor', stroke: 'none', class: 'wm-s' }]),
    ['path', { d: STICK, class: 'wm-a' }],
  ]
}
