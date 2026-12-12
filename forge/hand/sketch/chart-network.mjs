// forge/hand/sketch/chart-network.mjs — three equal pencil rings joined by short straight links that stop at each
// ring, in front of a simple L axis, replacing uneven nodes whose links cut through them.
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
const N = [[8.5, 15], [12.5, 7.5], [17.5, 13]], R = 1.9, G = 0.75
const link = ([ax, ay], [bx, by]) => { const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, o = R + G
  return `M${r2(ax + ux * o)} ${r2(ay + uy * o)}L${r2(bx - ux * o)} ${r2(by - uy * o)}` }
const AXIS = 'M3.5 3.2Q3.45 11 3.5 18.5Q3.5 20.5 5.5 20.5Q13 20.55 20.8 20.5'
const LINKS = link(N[0], N[1]) + link(N[1], N[2]) + link(N[0], N[2])
const NODES = N.map(([x, y]) => ring(x, y, R)).join('')
export default function render() {
  return [
    ['path', { d: ghost(AXIS, 0.3, -0.3), ...GHOST, class: 'wm-a' }],
    ['path', { d: AXIS, class: 'wm-a' }],
    ['path', { d: ghost(NODES, 0.3, -0.3), ...GHOST, class: 'wm-k' }],
    ['path', { d: NODES + LINKS, class: 'wm-k' }],
  ]
}
