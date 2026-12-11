// forge/hand/solid/lasso.mjs — solid lasso: a thick twisted oval rope loop (twist nicks knocked out) closed by a knot, with the rope's tail trailing down in an S curve to a frayed end; no cursor arrow.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
// rounded rectangle path
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

const LOOP = 'M7.5 12.5C3.5 11.5 2.25 9.5 2.25 7.75C2.25 4.25 6.75 2 12.5 2C18.25 2 21.75 4.5 21.75 7.75C21.75 11.25 17.5 13.25 12.5 13.25C10.75 13.25 9 13 7.5 12.5'

export default function render() {
  // twist nicks across the rope, evenly spaced along the loop
  const pts = parsePath(LOOP, 0.05)[0].pts
  let nicks = [], run = 0
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i]
    run += Math.hypot(bx - ax, by - ay)
    if (run >= 2.6 && i < pts.length - 30) {
      run = 0
      const tx = bx - ax, ty = by - ay, L = Math.hypot(tx, ty), ux = tx / L, uy = ty / L
      const nx = -uy, ny = ux, h = 1.6
      nicks.push(stroke(`M${bx - nx * h - ux * 0.6} ${by - ny * h - uy * 0.6}L${bx + nx * h + ux * 0.6} ${by + ny * h + uy * 0.6}`, 0.5))
    }
  }
  const loop = cut(stroke(LOOP, 2.4), ...nicks)
  const knot = shape('M5.25 11Q7.5 9.75 9.5 11.25Q10.25 13.25 8.85 15Q6.6 15.75 5.25 14.15Q4.5 12.5 5.25 11Z')
  const tail = stroke('M7.25 14.5C6.5 17 10 17.25 10.25 19.5C10.4 20.75 9.5 21.5 8.25 21.75', 2.2)
  return [
    ['path', { d: D(unionSets([loop, knot])), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(tail), class: 'wm-a' }],
  ]
}
