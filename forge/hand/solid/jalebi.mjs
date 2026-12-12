// forge/hand/solid/jalebi.mjs — solid jalebi: one thick fried coil spiralling out from the centre with a crinkled, bead-by-bead edge, glossy syrup shine knocked out along two turns and two syrup drops falling below.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
// rounded rectangle path
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

// a fried coil: overlapping beads of batter along an archimedean spiral (radius r0 + k * t), so the edge crinkles
function coilSet(cx, cy, r0, k, a, b) {
  const out = []
  let t = a, i = 0
  while (t <= b) {
    const r = r0 + k * t
    out.push(disc(cx + r * Math.cos(t), cy + r * Math.sin(t), i % 2 ? 1.2 : 1.45))
    t += 0.75 / Math.max(r, 1.2); i++
  }
  return unionSets(out)
}

// centreline of a spiral arc as path data
function spiralD(cx, cy, r0, k, a, b) {
  let d = ''
  for (let t = a; t <= b + 1e-6; t += 0.08) {
    const r = r0 + k * t
    d += (d ? 'L' : 'M') + (cx + r * Math.cos(t)).toFixed(3) + ' ' + (cy + r * Math.sin(t)).toFixed(3)
  }
  return d
}

export default function render() {
  const k = 3.6 / (2 * Math.PI)
  let coil = coilSet(12, 10.5, 0.4, k, Math.PI * 0.7, Math.PI * 4.55)
  coil = cut(coil,
    stroke(spiralD(12, 10.5, 0.1, k, Math.PI * 3.05, Math.PI * 3.45), 0.6),
    stroke(spiralD(12, 10.5, 0.1, k, Math.PI * 1.65, Math.PI * 1.95), 0.55))
  const drops = unionSets([shape('M9 19.6Q9.9 20.7 9.9 21.35A0.9 0.9 0 0 1 8.1 21.35Q8.1 20.7 9 19.6Z'), shape('M15.25 19.9Q15.95 20.7 15.95 21.2A0.7 0.7 0 0 1 14.55 21.2Q14.55 20.7 15.25 19.9Z')])
  return [
    ['path', { d: D(coil), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(drops), class: 'wm-deco' }],
  ]
}
