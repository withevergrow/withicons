// forge/hand/solid/cable.mjs — a thick cord looping between two matching two-pin plugs (one up, one down), every part at one solid weight.
import { parsePath, circle, simplify, polyD, area, transform } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate, erode } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.15).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.15))
const ell = (cx, cy, rx, ry, a = 0) => normalize(transform(circle(0, 0, 1, 0.03).map(([x, y]) => [cx + x * rx, cy + y * ry]), { rotate: a * Math.PI / 180, about: [cx, cy] }))
const stroke = (d, w) => unionSets(parsePath(d, 0.15).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.035, true), true)).join('')
const plug = (cx, top, dir) => {
  // dir 1: pins up, head below; dir -1: pins down, head above
  const y = v => top + dir * v
  const ys = (a, b) => [Math.min(y(a), y(b)), Math.max(y(a), y(b))]
  const box = (x0, x1, a, b, r) => { const [y0, y1] = ys(a, b); return shape(`M${x0 + r} ${y0}H${x1 - r}Q${x1} ${y0} ${x1} ${y0 + r}V${y1 - r}Q${x1} ${y1} ${x1 - r} ${y1}H${x0 + r}Q${x0} ${y1} ${x0} ${y1 - r}V${y0 + r}Q${x0} ${y0} ${x0 + r} ${y0}Z`) }
  return unionSets([
    box(cx - 2.2, cx - 0.9, 0, 3.6, 0.5), box(cx + 0.9, cx + 2.2, 0, 3.6, 0.5),
    box(cx - 3, cx + 3, 3.2, 8.4, 1.3),
    box(cx - 1.3, cx + 1.3, 8, 10, 0.4),
  ])
}

export default function render() {
  const plugs = unionSets([plug(6, 2, 1), plug(18, 22, -1)])
  const cord = cut(stroke('M6 11.5V15.2C6 19.8 12 19.8 12 15.2V8.8C12 4.2 18 4.2 18 8.8V12.5', 2), plugs)
  return [
    ['path', { d: D(cord), class: 'wm-k' }],
    ['path', { d: D(plugs), class: 'wm-a' }],
  ]
}
