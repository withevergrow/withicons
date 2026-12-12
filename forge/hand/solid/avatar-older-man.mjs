// forge/hand/solid/avatar-older-man.mjs — solid older man: a bald dome with two side tufts of hair held apart by a paper gap, round glasses and a bushy moustache knocked out of the face, on the family's standard bust.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
// rounded rectangle path
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

const BODY = 'M7.28 17.12L6.48 17.33L5.92 17.56L5.44 17.83L4.96 18.19L4.64 18.5L4.11 19.2L3.86 19.68L3.69 20.16L3.53 20.96L3.5 21.44L3.54 21.76L3.64 22L3.76 22.17L4 22.36L4.24 22.46L4.48 22.5L4.96 22.39L5.31 22.08L5.43 21.84L5.51 21.52L5.6 21.5L18.4 21.5L18.49 21.52L18.59 21.92L18.8 22.21L19.12 22.42L19.44 22.5L19.76 22.46L20.06 22.32L20.25 22.16L20.44 21.84L20.5 21.52L20.46 20.88L20.33 20.24L20.07 19.52L19.74 18.96L19.28 18.41L18.8 18L18.24 17.64L17.52 17.33L16.88 17.15L16.56 17.12L15.36 17.9L14.32 18.36L13.68 18.54L12.96 18.68L11.76 18.74L10.56 18.6L9.44 18.27L8.48 17.81L7.44 17.12Z'
const ell = (cx, cy, rx, ry) => normalize(circle(0, 0, 1, 0.02).map(([x, y]) => [cx + x * rx, cy + y * ry]))

export default function render() {
  let face = ell(12, 10.25, 5.25, 6.25)
  face = cut(face,
    disc(9.6, 10.25, 1.75), disc(14.4, 10.25, 1.75), stroke('M11 10H13', 0.7),
    stroke('M7.6 9.6H6.25M16.4 9.6H17.75', 0.7),
    shape('M12 12.9C10.6 12.6 9 12.8 8.6 14.4C9.7 14.2 10.8 14.9 12 14.5C13.2 14.9 14.3 14.2 15.4 14.4C15 12.8 13.4 12.6 12 12.9Z'),
    stroke('M9.5 5.6Q12 4.9 14.5 5.6', 0.7))
  const eyes = unionSets([disc(9.6, 10.25, 0.7), disc(14.4, 10.25, 0.7)])
  const tufts = unionSets([
    cut(shape('M5.6 6.8C4.2 6.9 3.2 8.2 3.5 9.6C2.9 10.7 3.4 12.4 4.8 12.9C5.5 13.4 6.3 13.4 6.6 13.1C6.2 11 6.2 8.7 6.7 6.9C6.4 6.8 6 6.75 5.6 6.8Z'), ell(12, 10.25, 6.3, 7.3)),
    cut(shape('M18.4 6.8C19.8 6.9 20.8 8.2 20.5 9.6C21.1 10.7 20.6 12.4 19.2 12.9C18.5 13.4 17.7 13.4 17.4 13.1C17.8 11 17.8 8.7 17.3 6.9C17.6 6.8 18 6.75 18.4 6.8Z'), ell(12, 10.25, 6.3, 7.3)),
  ])
  return [
    ['path', { d: D(unionSets([face, eyes, tufts])), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: BODY, class: 'wm-k' }],
  ]
}
