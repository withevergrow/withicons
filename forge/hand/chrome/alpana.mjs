// forge/hand/chrome/alpana.mjs: a bold rangoli rosette, four fat chrome petals on the axes over four gunmetal petals on the
// diagonals, round a hot-pink enamel centre. The generated drawing scattered tiny swirls round a dot: noise at 24px.
import { parsePath, simplify } from '../../kernel/geom.mjs'
import * as F from '../../styles/_chrome-field.mjs'
import { layers, emit } from '../../styles/_chrome-core.mjs'

// the style's placement (drawing scaled about the centre, lifted for the shadow) and its model widths
const SC = 0.88, OX = -0.2, OY = -0.55, M0 = 0.7
const r2 = v => Math.round(v * 100) / 100
const tf = p => [(p[0] - 12) * SC + 12 + OX, (p[1] - 12) * SC + 12 + OY]
const subs = d => parsePath(d).map(s => ({ pts: s.pts.map(tf), closed: s.closed }))
const reg = (d, into = null) => F.region(subs(d).map(s => s.pts), M0, into)
const tube = (d, w, into = null) => F.strokes(subs(d), w, M0, into)
const minus = (A, B) => F.subtract(F.copy(A), B)
const grow = (A, e) => F.offset(F.copy(A), -e)
const exact = A => F.redistance(A, F.contour(F.copy(A)).map(l => simplify(l, 0.006, true)), 1.6)
const disc = (cx, cy, r) => `M${r2(cx + r)} ${cy}A${r} ${r} 0 1 1 ${r2(cx - r)} ${cy}A${r} ${r} 0 1 1 ${r2(cx + r)} ${cy}Z`
// a polygon with its corners rounded by radius r (quadratic corners)
function rpoly(P, r) {
  const n = P.length, q = []
  for (let i = 0; i < n; i++) {
    const p = P[i], a = P[(i + n - 1) % n], b = P[(i + 1) % n]
    const da = Math.hypot(a[0] - p[0], a[1] - p[1]), db = Math.hypot(b[0] - p[0], b[1] - p[1])
    const k = Math.min(r, da / 2, db / 2)
    q.push([[p[0] + (a[0] - p[0]) * k / da, p[1] + (a[1] - p[1]) * k / da], p, [p[0] + (b[0] - p[0]) * k / db, p[1] + (b[1] - p[1]) * k / db]])
  }
  return q.map(([s, c, e], i) => `${i ? 'L' : 'M'}${r2(s[0])} ${r2(s[1])}Q${r2(c[0])} ${r2(c[1])} ${r2(e[0])} ${r2(e[1])}`).join('') + 'Z'
}
const size = n => n.reduce((a, x) => a + (x[0] === 'defs' ? 0 : x[1].d.length + 70), 0)
// paint like the generator: K chrome body, Af gunmetal set in front on a dark parting seam, Ab gunmetal behind,
// S an enamel jewel in a chrome bezel, cleared from everything by a moat; convex corners rounded (inflation)
function chrome(name, { K, Af = null, Ab = null, S = null }) {
  let seam = null
  if (Af) { const g = grow(Af, 0.42); seam = F.intersect(F.copy(g), K); K = minus(K, g) }
  if (S) { S = exact(S); const m = grow(S, 0.55); K = minus(K, m); if (Af) Af = minus(Af, m); if (Ab) Ab = minus(Ab, m); if (seam) seam = minus(seam, m) }
  const rnd = A => A && F.any(A) ? F.open(A, 0.32) : null
  K = rnd(K); Af = rnd(Af); Ab = rnd(Ab)
  const sil = F.field(1); for (const A of [K, Af, Ab, S]) if (A) F.union(sil, A)
  const Ls = layers({ T: {}, K, Af, Ab, S, sil, txt: null, seam })
  let out = emit(Ls, name, 0)
  for (let t = 1; t < 3 && size(out) > 9000; t++) out = emit(Ls, name, t)
  return out
}
const rot = (d, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => { x -= 12; y -= 12; return `${r2(12 + x * c - y * s)} ${r2(12 + x * s + y * c)}` }) }
export default function render(icon) {
  const name = (icon && icon.name) || 'alpana'
  const big = 'M12 1.75C15.75 4.75 15.75 9 12 12C8.25 9 8.25 4.75 12 1.75Z'
  const small = 'M12 3.75C15 6.25 15 9.5 12 12C9 9.5 9 6.25 12 3.75Z'
  const K = reg(disc(12, 12, 4.25))
  for (const a of [0, 90, 180, 270]) reg(rot(big, a), K)
  const Ab = F.field(M0)
  for (const a of [45, 135, 225, 315]) reg(rot(small, a), Ab)
  const S = reg(disc(12, 12, 2.25))
  return chrome(name, { K, Ab, S })
}
