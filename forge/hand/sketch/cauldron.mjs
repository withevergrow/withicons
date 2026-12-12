// forge/hand/sketch/cauldron.mjs — a round witch pot with a thick lip band, two small ear handles, three stubby legs
// and two clean bubbles rising above, replacing a dark mass where pot, legs and lumpy handles ran together.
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
const LIP = 'M5.2 8.2Q12 7.9 18.8 8.2Q19.9 8.3 19.8 9.3Q19.7 10.4 18.6 10.4Q12 10.6 5.4 10.4Q4.3 10.4 4.2 9.3Q4.2 8.3 5.2 8.2Z'
const POT = 'M5.6 10.6C3.4 12.6 3.6 16.8 6.6 18.5C9.4 20 14.6 20 17.4 18.5C20.4 16.8 20.6 12.6 18.4 10.6'
const EARS = 'M4.3 9.1Q2.4 8.9 2.3 10.5Q2.35 12 4.3 11.8M19.7 9.1Q21.6 8.9 21.7 10.5Q21.65 12 19.7 11.8'
const LEGS = 'M7.6 19.3L7 21.2M12 19.7V21.4M16.4 19.3L17 21.2'
const BUBBLES = ring(10, 5.2, 1.15) + ring(14.4, 3.6, 1.45)
export default function render() {
  return [
    ['path', { d: hatch(15.6, 16.6, 1.6) + hatch(17.2, 14.8, 1.2) + hatch(13.6, 17.8, 1), ...SHADE }],
    ['path', { d: ghost(LIP + POT, 0.3, -0.3), ...GHOST, class: 'wm-k' }],
    ['path', { d: LIP + POT + LEGS, class: 'wm-k' }],
    ['path', { d: EARS, class: 'wm-a' }],
    ['path', { d: BUBBLES, class: 'wm-s' }],
  ]
}
