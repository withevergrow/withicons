// forge/hand/solid/mithai-box.mjs — solid mithai box: an open sweet box with a separate rim strip and a diamond knocked out of its front, three sweets (kaju katli diamond, laddoo ball, barfi square) sitting above the rim.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
// rounded rectangle path
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  let box = unionSets([shape(rr(2, 11.75, 22, 14, 1.125)), shape('M3.25 15H20.75V20Q20.75 21.75 19 21.75H5Q3.25 21.75 3.25 20Z')])
  box = cut(box, shape('M12 16.4L13.6 18.25L12 20.1L10.4 18.25Z'))
  let sweets = unionSets([
    shape('M6 4.9L8.75 7.75L6 10.6L3.25 7.75Z'),
    disc(12, 8, 2.6),
    shape(rr(15.4, 5.6, 20.6, 10.6, 0.9)),
  ])
  sweets = cut(sweets, stroke('M10.7 7.1Q11.2 6.3 12 6.2', 0.6), shape('M15 7.6H21V8.3H15Z'))
  return [
    ['path', { d: D(box), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(sweets), 'fill-rule': 'evenodd', class: 'wm-a' }],
  ]
}
