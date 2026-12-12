// forge/hand/glass/clover.mjs — a four-leaf clover: four distinct heart-shaped glass leaflets whose tips meet at the centre
// with a clean gap between each pair, and a short stem curving out of the bottom gap, so it never reads as a cloud.
import { softLayers, softPaint } from '../../styles/_glass-soft.mjs'
import { circle, transform } from '../../kernel/geom.mjs'
import { setOf, unionSets, intersectSets, roundStrokeSet } from '../../kernel/bool.mjs'

const C = [12, 10.7]
const S = r => setOf([r])
// one heart leaflet pointing down at the centre, drawn upright above it, then turned
function heart(rot) {
  const [cx, cy] = C
  const lobeR = 2.6, ly = cy - 6.9, lx = 2.05
  const tip = [cx, cy - 0.2]
  const tri = [[cx - lx - lobeR * 0.9, ly + 1.1], [cx + lx + lobeR * 0.9, ly + 1.1], tip]
  const g = 1.0 * Math.SQRT2 // half the gap between neighbouring leaflets, measured across the diagonal
  const wedge = [[cx, cy - g], [cx - 14, cy - 14 - g], [cx + 14, cy - 14 - g]]
  const set = intersectSets(unionSets([S(circle(cx - lx, ly, lobeR, 0.15)), S(circle(cx + lx, ly, lobeR, 0.15)), S(tri)]), S(wedge))
  return set.map(r => transform(r, { rotate: rot, about: C }))
}

export default function render() {
  const leaves = unionSets([0, 1, 2, 3].map(i => heart(Math.PI / 4 + i * Math.PI / 2)))
  const stem = roundStrokeSet([[12, 14.6], [12, 18.8], [12.8, 20.8], [14.6, 21.9]], 1.1)
  const L = softLayers({ name: 'hand-clover', paths: [], lines: [], fills: [{ set: unionSets([leaves, stem]) }], cutouts: [], fillSet: [] })
  if (!L) return null
  const { defs, out } = softPaint(L, 'clover')
  return [['defs', {}, defs], ...out.map(([t, a]) => [t, a.class ? a : { ...a, class: 'wm-k' }])]
}
