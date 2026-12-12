// forge/hand/sketch/cricket.mjs — a long cricket bat with a tapered blade and a wrapped handle with grip lines, and a round
// ball with its seam beside the blade, replacing a hatched slab with a blob handle and a tiny ball.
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
// bat axis runs from the toe (4.3, 19.7) up to the handle end (19.75, 4.25) at 45deg
const BLADE = 'M3 18.2Q2.6 18.8 3.1 19.5L4.5 20.9Q5.2 21.4 5.8 21L13.9 12.4Q14.2 12 13.9 11.6L12.4 10.1Q12 9.8 11.6 10.1Z'
const HANDLE = 'M12.6 10.6L18.4 4.8Q19.1 4.1 19.8 4.8Q20.5 5.5 19.8 6.2L14 12'
const GRIP = 'M15.5 7.7L16.8 9M17.1 6.1L18.4 7.4'
const BALL = ring(18.5, 18.2, 2.8)
const SEAM = 'M16.1 16.6C18 16.6 19.8 18.2 20 20.5'
export default function render() {
  return [
    ['path', { d: hatch(6.4, 18.2, 1.5) + hatch(8.4, 16.2, 1.3) + hatch(10.3, 14.2, 1), ...SHADE }],
    ['path', { d: ghost(BLADE + HANDLE, 0.3, -0.3), ...GHOST, class: 'wm-k' }],
    ['path', { d: BLADE + HANDLE + GRIP, class: 'wm-k' }],
    ['path', { d: ghost(BALL, 0.3, -0.3), ...GHOST, class: 'wm-a' }],
    ['path', { d: BALL + SEAM, class: 'wm-a' }],
  ]
}
