// forge/hand/valentine/toran.mjs — a toran: a chocolate rope sagging across the top with gold end knobs, five green mango
// leaves hanging point-down (plate A, they sway) and four gold marigolds between them; the generated one read as dripping hair.
import { C } from '../../styles/_valentine-core.mjs'

const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const f = v => Math.round(v * 100) / 100

// rope: a quadratic from (2.5, 4) through a sag to (21.5, 4); y on the rope at x
const ROPE = 'M2.5 4Q12 6 21.5 4'
const ropeY = x => { const t = (x - 2.5) / 19; return 4 + 2 * 2 * t * (1 - t) }
function leaf(x, L, w) {
  const y = ropeY(x) + 0.2, ty = y + L, my = y + L * 0.42
  return { d: `M${f(x)} ${f(y)}Q${f(x + w * 2)} ${f(my)} ${f(x)} ${f(ty)}Q${f(x - w * 2)} ${f(my)} ${f(x)} ${f(y)}Z`, vein: `M${f(x)} ${f(y + 0.8)}V${f(y + L * 0.78)}` }
}
const LEAVES = [[4.4, 7.4], [8.2, 9], [12, 10.2], [15.8, 9], [19.6, 7.4]].map(([x, L]) => leaf(x, L, 1.25))
const LEAF_D = LEAVES.map(l => l.d).join(' ')
const FLOWERS = [6.3, 10.1, 13.9, 17.7].map(x => [x, f(ropeY(x) + 1.55)])
const disc = (x, y, r) => `M${f(x - r)} ${y}a${r} ${r} 0 1 0 ${f(2 * r)} 0a${r} ${r} 0 1 0 ${f(-2 * r)} 0Z`
const FLOWER_D = FLOWERS.map(([x, y]) => disc(x, y, 1.05)).join(' ')

export default function render() {
  return [
    ['path', { d: LEAF_D, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: 'wm-a' }],
    ['path', { d: FLOWER_D, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: 'wm-a' }],
    ['path', { d: ROPE, fill: 'none', stroke: C.c4, 'stroke-width': 3.1, ...LJ, class: 'wm-k' }],
    // leaves (plate A)
    ['path', { d: LEAF_D, fill: C.accent, stroke: C.ink, 'stroke-width': 0.72, ...LJ, class: 'wm-a' }],
    ['path', { d: LEAVES.map(l => l.vein).join(''), fill: 'none', stroke: C.ink, 'stroke-width': 0.45, 'stroke-linecap': 'round', 'stroke-opacity': 0.55, class: 'wm-a' }],
    ['path', { d: LEAVES.map(l => l.d.replace(/^M([\d.]+) ([\d.]+).*$/, (_, x, y) => `M${f(+x - 0.55)} ${f(+y + 1.6)}V${f(+y + 3.4)}`)).join(''), fill: 'none', stroke: C.shine, 'stroke-width': 0.5, 'stroke-linecap': 'round', 'stroke-opacity': 0.7, class: 'wm-shine' }],
    // marigolds
    ['path', { d: FLOWER_D, fill: C.tint, stroke: C.ink, 'stroke-width': 0.6, ...LJ, class: 'wm-a' }],
    ['path', { d: FLOWERS.map(([x, y]) => disc(x, y, 0.38)).join(' '), fill: C.c2, class: 'wm-a' }],
    // rope with gold end knobs
    ['path', { d: ROPE, fill: 'none', stroke: C.ink, 'stroke-width': 2, ...LJ, class: 'wm-k' }],
    ['path', { d: ROPE, fill: 'none', stroke: C.c3, 'stroke-width': 0.8, ...LJ, class: 'wm-k' }],
    ['path', { d: disc(2.5, 4, 1.1) + ' ' + disc(21.5, 4, 1.1), fill: C.tint, stroke: C.ink, 'stroke-width': 0.6, class: 'wm-k' }],
  ]
}
