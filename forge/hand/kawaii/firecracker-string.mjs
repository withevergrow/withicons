// forge/hand/kawaii/firecracker-string.mjs: a lunar-new-year string of four small red firecrackers with lemon
// end bands, hung alternately left and right off a thin cord under a golden knot; each has a short fuse tip and the
// bottom one sparks. Replaces the lantern-like generated drawing.
import { sparkleD } from '../../styles/_kawaii-face.mjs'
const RED = 'var(--with-kawaii-accent, #FF5C9A)'
const GOLD = 'var(--with-kawaii-fill-3, #FFD23A)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const SPARKLE = 'var(--with-kawaii-sparkle, #FFB627)'
const r2 = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${r2(x - r)} ${y}a${r} ${r} 0 1 0 ${r2(2 * r)} 0a${r} ${r} 0 1 0 ${r2(-2 * r)} 0Z`

// a cracker from inner end (x, y) along unit dir (ux, uy): length L, half-width h, rounded ends
const LEN = 6, HW = 1.7
function cracker(x, y, ux, uy) {
  const nx = -uy, ny = ux
  const P = (t, s) => [x + ux * t + nx * s, y + uy * t + ny * s]
  const f = p => `${r2(p[0])} ${r2(p[1])}`
  const k = 0.55
  const a = P(0, HW), b = P(LEN, HW), c = P(LEN, -HW), d = P(0, -HW)
  const body = `M${f(a)}L${f(b)}Q${f(P(LEN + k, HW))} ${f(P(LEN + k, 0))}Q${f(P(LEN + k, -HW))} ${f(c)}L${f(d)}Q${f(P(-k, -HW))} ${f(P(-k, 0))}Q${f(P(-k, HW))} ${f(a)}Z`
  const band = `M${f(P(LEN - 1.1, HW))}L${f(P(LEN - 1.1, -HW))}`
  const fuse = `M${f(P(LEN + k, 0))}L${f(P(LEN + 1.4, 0.3))}`
  const tip = P(LEN + 1.4, 0.3)
  const shine = `M${f(P(1, HW * 0.4))}L${f(P(2.6, HW * 0.4))}`
  return { body, band, fuse, tip, shine }
}
const C = [
  cracker(11.25, 4.6, -0.92, 0.39),
  cracker(12.75, 8.75, 0.92, 0.39),
  cracker(11.25, 12.9, -0.92, 0.39),
  cracker(12.75, 17.05, 0.92, 0.39),
]

export default function render() {
  const out = [['path', { d: 'M12 3.75V18.5', 'stroke-width': 1.2, class: 'wm-k' }]]
  const top = C.slice(0, 3), last = C[3]
  out.push(['path', { d: top.map(c => c.body).join(''), fill: RED, 'fill-opacity': 0.85, 'stroke-width': 1.3, class: 'wm-k' }])
  out.push(['path', { d: top.map(c => c.shine).join(''), stroke: SHINE, 'stroke-width': 0.75, 'stroke-opacity': 0.9, class: 'wm-shine' }])
  out.push(['path', { d: top.map(c => c.band + c.fuse).join(''), 'stroke-width': 1, class: 'wm-k' }])
  out.push(['path', { d: top.map(c => disc(r2(c.tip[0]), r2(c.tip[1]), 0.65)).join(''), fill: GOLD, stroke: 'none', class: 'wm-k' }])
  out.push(['path', { d: last.body, fill: RED, 'fill-opacity': 0.85, 'stroke-width': 1.3, class: 'wm-s' }])
  out.push(['path', { d: last.shine, stroke: SHINE, 'stroke-width': 0.75, 'stroke-opacity': 0.9, class: 'wm-shine' }])
  out.push(['path', { d: last.band + last.fuse, 'stroke-width': 1, class: 'wm-s' }])
  out.push(['path', { d: sparkleD(r2(last.tip[0] + 0.4), r2(last.tip[1] + 0.3), 1.7), fill: SPARKLE, stroke: 'none', class: 'wm-s' }])
  out.push(['path', { d: 'M12 1.25L13.6 2.85L12 4.45L10.4 2.85Z', fill: GOLD, 'stroke-width': 1.3, class: 'wm-k' }])
  return out
}
