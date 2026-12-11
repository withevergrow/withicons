// forge/hand/solid/dices.mjs — two separate tilted solid dice (five pips in front, three behind) with a clear paper gap between them, replacing the merged two-pip blob that read as a logo.
import { parsePath, circle, simplify, polyD, area, transform } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate, erode } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.15).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.15))
const ell = (cx, cy, rx, ry, a = 0) => normalize(transform(circle(0, 0, 1, 0.03).map(([x, y]) => [cx + x * rx, cy + y * ry]), { rotate: a * Math.PI / 180, about: [cx, cy] }))
const stroke = (d, w) => unionSets(parsePath(d, 0.15).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.035, true), true)).join('')
const rsq = (cx, cy, s, r, deg) => {
  const h = s / 2, x0 = cx - h, y0 = cy - h, x1 = cx + h, y1 = cy + h
  const d = `M${x0 + r} ${y0}H${x1 - r}Q${x1} ${y0} ${x1} ${y0 + r}V${y1 - r}Q${x1} ${y1} ${x1 - r} ${y1}H${x0 + r}Q${x0} ${y1} ${x0} ${y1 - r}V${y0 + r}Q${x0} ${y0} ${x0 + r} ${y0}Z`
  return normalize(transform(parsePath(d, 0.12)[0].pts, { rotate: deg * Math.PI / 180, about: [cx, cy] }))
}
const pips = (cx, cy, list, r, deg) => {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
  return unionSets(list.map(([u, v]) => disc(cx + u * c - v * s, cy + u * s + v * c, r)))
}

export default function render() {
  const front = rsq(9, 15, 11, 2.4, -14)
  const back = cut(rsq(16.4, 7.6, 9, 2, 16), dilate(front, 1.2))
  const k = 2.75, b = 2.2
  const frontInk = cut(front, pips(9, 15, [[-k, -k], [k, -k], [0, 0], [-k, k], [k, k]], 1.1, -14))
  const backInk = cut(back, pips(16.4, 7.6, [[-b, -b], [0, 0], [b, b]], 0.95, 16))
  return [
    ['path', { d: D(frontInk), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(backInk), 'fill-rule': 'evenodd', class: 'wm-a' }],
  ]
}
