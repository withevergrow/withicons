// forge/hand/rangoli/mistletoe.mjs — a hanging sprig of mistletoe: a small kumkum-to-violet bow and cord at the top, two
// symmetrical pairs of oval glow leaves hanging down from the junction (the inner pair in front), and three round berries with a shine at the
// junction (the generated drawing scattered leaves, berries, an oversized bow and a sparkle into an unclear cluster).
// Motion: the sprig sways from its cord (12 3); berries wm-s pulse at 12 11.5.
import { col } from '../../styles/_rangoli-core.mjs'
import { disc } from '../../styles/_rangoli-motifs.mjs'

const N = 'mistletoe'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const P = (x, y) => `${r2(x)} ${r2(y)}`
const J = [12, 9.8]
// an oval leaf from the junction, angle deg from straight down (+ = toward the right), length L, half-width w
function leaf(deg, L, w, dy = 0, start = 1.2) {
  const a = deg * Math.PI / 180, u = [Math.sin(a), Math.cos(a)], n = [-u[1], u[0]]
  const q = (s, k) => P(J[0] + u[0] * s + n[0] * k * w, J[1] + dy + u[1] * s + n[1] * k * w)
  const s0 = start, s1 = L
  return `M${q(s0, 0)}C${q(s0 + 0.2, 0.9)} ${q(s0 + (s1 - s0) * 0.3, 1.3)} ${q(s0 + (s1 - s0) * 0.55, 1.3)}` +
    `C${q(s0 + (s1 - s0) * 0.85, 1.3)} ${q(s1, 0.95)} ${q(s1, 0)}C${q(s1, -0.95)} ${q(s0 + (s1 - s0) * 0.85, -1.3)} ${q(s0 + (s1 - s0) * 0.55, -1.3)}` +
    `C${q(s0 + (s1 - s0) * 0.3, -1.3)} ${q(s0 + 0.2, -0.9)} ${q(s0, 0)}Z`
}
function rib(deg, L) {
  const a = deg * Math.PI / 180, u = [Math.sin(a), Math.cos(a)]
  return `M${P(J[0] + u[0] * 2.6, J[1] + u[1] * 2.6)}L${P(J[0] + u[0] * (L - 1.4), J[1] + u[1] * (L - 1.4))}`
}
const OUTER = [[-82, 8.2, 1.55], [82, 8.2, 1.55]], INNER = [[-28, 9.6, 1.6], [28, 9.6, 1.6]], LEAVES = [...OUTER, ...INNER]
const leaves = (dy, L = LEAVES) => L.map(l => leaf(l[0], l[1], l[2], dy)).join('')
const BERRIES = [[12, 8.7], [10.55, 10.6], [13.45, 10.6]]

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 9, cy: 12, r: 12, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 8, y1: 2, x2: 16, y2: 14, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: leaves(0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    // cord and bow
    ['path', { d: 'M12 4.2V8', fill: 'none', stroke: url(1), 'stroke-width': 1, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M12 3.6C10.8 2.2 8.6 2 8.6 3.6C8.6 5.2 10.8 4.9 12 3.6ZM12 3.6C13.2 2.2 15.4 2 15.4 3.6C15.4 5.2 13.2 4.9 12 3.6Z' + disc(12, 3.6, 0.95), fill: url(1), class: 'wm-k' }],
    ['path', { d: leaves(0, OUTER), fill: url(0), class: 'wm-k' }],
    ['path', { d: leaves(0.5, INNER), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-k' }],
    ['path', { d: leaves(0, INNER), fill: url(0), class: 'wm-k' }],
    ['path', { d: LEAVES.map(l => rib(l[0], l[1])).join(''), fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.3, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: BERRIES.map(b => disc(b[0], b[1] + 0.45, 1.35)).join(''), fill: col('shadow'), 'fill-opacity': 0.5, class: 'wm-s' }],
    ['path', { d: BERRIES.map(b => disc(b[0], b[1], 1.35)).join(''), fill: url(1), class: 'wm-s' }],
    ['path', { d: BERRIES.map(b => disc(b[0] - 0.45, b[1] - 0.45, 0.35)).join(''), fill: col('shine'), 'fill-opacity': 0.85, class: 'wm-s' }],
  ]
}
