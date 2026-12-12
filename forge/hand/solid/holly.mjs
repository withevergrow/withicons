// forge/hand/solid/holly.mjs — two spiky holly leaves spreading from the centre with a midrib cut, and three separate round berries above them.
import { parsePath, circle, simplify, polyD, area, transform } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate, erode } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.15).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.15))
const ell = (cx, cy, rx, ry, a = 0) => normalize(transform(circle(0, 0, 1, 0.03).map(([x, y]) => [cx + x * rx, cy + y * ry]), { rotate: a * Math.PI / 180, about: [cx, cy] }))
const stroke = (d, w) => unionSets(parsePath(d, 0.15).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.035, true), true)).join('')
// a holly leaf along the axis a->b: spikes at the tip and three per side, scalloped between, midrib cut
const leaf = (a, b, W) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux
  const at = (t, w) => [a[0] + ux * L * t + nx * w, a[1] + uy * L * t + ny * w]
  const ts = [0.04, 0.3, 0.56, 0.8, 1], ws = [0.45, 1.05, 1.05, 0.8, 0]
  const side = sgn => ts.map((t, i) => at(t, sgn * W * ws[i]))
  const L1 = side(1), R1 = side(-1)
  const f = p => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`
  const scallop = (p, q, sgn, tm) => { const c = at(tm, sgn * W * 0.3); return `Q${f(c)} ${f(q)}` }
  let d = `M${f(L1[0])}`
  for (let i = 1; i < 5; i++) d += scallop(L1[i - 1], L1[i], 1, (ts[i - 1] + ts[i]) / 2)
  for (let i = 3; i >= 0; i--) d += scallop(R1[i + 1], R1[i], -1, (ts[i] + ts[i + 1]) / 2)
  d += 'Z'
  return cut(shape(d), stroke(`M${f(at(0.12, 0))}L${f(at(0.78, 0))}`, 0.75))
}

export default function render() {
  const berries = unionSets([disc(12, 4.3, 1.75), disc(9.8, 8.1, 1.75), disc(14.2, 8.1, 1.75)])
  const leaves = unionSets([leaf([11.4, 12.6], [2, 17.6], 3.6), leaf([12.6, 12.6], [22, 17.6], 3.6)])
  return [
    ['path', { d: D(cut(leaves, dilate(berries, 1))), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(berries), class: 'wm-a' }],
  ]
}
