// forge/hand/solid/rose-bouquet.mjs — solid rose bouquet: three round blooms with spiral petal cutouts, two leaves fanning out behind them, set in a wrapped paper cone with a fold seam.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
// one curl cut into a bloom: a spiral from the centre outward
const curl = (cx, cy, r0, r1, turns, w) => {
  const pts = []
  const n = 60
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = -Math.PI / 2 + t * turns * 2 * Math.PI, r = r0 + (r1 - r0) * t
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)])
  }
  return roundStrokeSet(pts, w)
}

export default function render() {
  const blooms = [[12, 5, 3.5], [6.5, 9.5, 3.25], [17.5, 9.5, 3.25]]
  const front = unionSets([disc(6.5, 9.5, 3.25), disc(17.5, 9.5, 3.25)])
  let top = cut(disc(12, 5, 3.5), dilate(front, 0.9))
  let sides = front
  let flowers = unionSets([top, sides])
  flowers = cut(flowers, ...blooms.map(([x, y, r]) => curl(x, y + 0.1, 0.35, r - 1.15, 1.2, 0.85)))
  const cone = shape('M4.75 13.75H19.25L14.25 22Q12 23.25 9.75 22Z')
  let wrap = cut(cone, dilate(front, 0.9), stroke('M8.5 13.25L12.5 23', 0.85))
  const leaves = unionSets([
    shape('M8.25 6.25Q5.5 2.25 1.5 2.75Q2.5 6.75 7 7.5Z'),
    shape('M15.75 6.25Q18.5 2.25 22.5 2.75Q21.5 6.75 17 7.5Z'),
  ])
  const leaf = cut(leaves, dilate(unionSets([disc(12, 5, 3.5), front]), 0.9))
  return [
    ['path', { d: D(unionSets([wrap, leaf])), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(flowers), 'fill-rule': 'evenodd', class: 'wm-a' }],
  ]
}
