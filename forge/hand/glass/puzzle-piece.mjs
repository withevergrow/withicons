// forge/hand/glass/puzzle-piece.mjs — a jigsaw piece as one frosted glass slab: a square body with four straight edges,
// two round-necked knobs (top, right) and two matching notches (left, bottom), so it never reads as a cloud or a mitten.
import { softLayers, softPaint } from '../../styles/_glass-soft.mjs'
import { circle, rect } from '../../kernel/geom.mjs'
import { setOf, unionSets, differenceSets } from '../../kernel/bool.mjs'

const S = r => setOf([r])
const rr = (x0, y0, x1, y1, r) => {
  const pts = []
  for (const [cx, cy, a0] of [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]])
    for (let i = 0; i <= 8; i++) { const a = (a0 + i * 11.25) * Math.PI / 180; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]) }
  return pts
}
// a knob / notch: a neck and a round head, pointing out from (x, y) in direction (dx, dy)
const knob = (x, y, dx, dy, out, rH, neck) => {
  const cx = x + dx * out, cy = y + dy * out
  const n = dx ? rect(x - dx * 0.6, y - neck / 2, cx, y + neck / 2) : rect(x - neck / 2, y - dy * 0.6, x + neck / 2, cy)
  return unionSets([S(n.map(p => p)), S(circle(cx, cy, rH, 0.15))])
}

export default function render() {
  const body = S(rr(3, 7, 17, 21, 1.6))
  const piece = differenceSets(
    unionSets([body, knob(10, 7, 0, -1, 2.05, 2.35, 1.75), knob(17, 14, 1, 0, 2.05, 2.35, 1.75)]),
    unionSets([knob(3, 14, 1, 0, 1.85, 2.1, 1.6), knob(10, 21, 0, -1, 1.85, 2.1, 1.6)]),
  )
  const big = piece.map(r => r.map(([x, y]) => [12 + (x - 12.1) * 1.1, 12 + (y - 11.85) * 1.1]))
  const L = softLayers({ name: 'hand-puzzle-piece', paths: [], lines: [], fills: [{ set: big }], cutouts: [], fillSet: [] })
  if (!L) return null
  const { defs, out } = softPaint(L, 'puzzle-piece')
  return [['defs', {}, defs], ...out.map(([t, a]) => [t, a.class ? a : { ...a, class: 'wm-k' }])]
}
