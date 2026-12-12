// forge/hand/chrome/face-mask.mjs: a chrome surgical mask, a wide rounded body with three pleat grooves and gunmetal
// ear loops behind it on both sides. The generated drawing lost the loops and read as a pill or a pair of lips.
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
export default function render(icon) {
  const name = (icon && icon.name) || 'face-mask'
  const K = reg('M6.5 6.5C10 5.75 14 5.75 17.5 6.5A2 2 0 0 1 19.25 8.5V12.75C19.25 15.5 17.5 17.75 15.25 18.25C13 18.75 11 18.75 8.75 18.25C6.5 17.75 4.75 15.5 4.75 12.75V8.5A2 2 0 0 1 6.5 6.5Z')
  F.subtract(K, tube('M8 9.75C10.75 9.25 13.25 9.25 16 9.75M7.75 12.5C10.5 12 13.5 12 16.25 12.5M8.25 15.25C10.75 15.75 13.25 15.75 15.75 15.25', 1.05))
  const Ab = tube('M5.5 8.5C3 8.5 2 10.25 2 12.25C2 14.25 3.25 15.75 5.75 16M18.5 8.5C21 8.5 22 10.25 22 12.25C22 14.25 20.75 15.75 18.25 16', 1.9)
  return chrome(name, { K, Ab })
}
