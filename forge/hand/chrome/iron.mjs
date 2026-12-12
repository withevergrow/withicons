// forge/hand/chrome/iron.mjs — a clothes iron in side profile: a pointed chrome body on a gunmetal soleplate, a clear
// handle arch with an open grip, a pink enamel heat dial, and two puffs of steam rising from the nose.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_chrome-field.mjs'
import { layers, emit, col, K } from '../../styles/_chrome-core.mjs'

// shared scaffold (same recipe as the generator: geometry on the chrome distance field, painted by layers/emit)
const M0 = 0.7
const r2 = v => Math.round(v * 100) / 100
const tf = p => [(p[0] - 12) * K.SCALE + 12 + K.TX, (p[1] - 12) * K.SCALE + 12 + K.TY]
const lines = d => parsePath(d).map(s => ({ pts: s.pts.map(tf), closed: s.closed }))
const reg = d => F.region(parsePath(d).map(s => s.pts.map(tf)), M0)
const st = (d, w) => F.strokes(lines(d), w, M0)
const U = (...a) => a.reduce((x, y) => F.union(x, y))
const minus = (A, B) => F.subtract(F.copy(A), B)
const grow = (A, e) => A.map(v => v >= M0 - 1e-6 ? M0 : v - e)
const disc = (cx, cy, r) => `M${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}Z`
const size = n => n.reduce((a, x) => a + (x[0] === 'defs' ? 0 : JSON.stringify(x[1]).length), 0)
// pieces: K chrome body, A gunmetal in front (parted from the body by a dark seam), B gunmetal behind, S enamel jewel
function draw(name, P, T = {}) {
  let k = P.K ? F.open(P.K, K.ROUND) : null
  const A = P.A ? F.open(P.A, K.ROUND) : null, B = P.B ? F.open(P.B, K.ROUND) : null, S = P.S || null
  let seam = null
  if (k && A) { const g = grow(P.A, K.GAP) // grown from the raw field (an opened field has no margin far value)
    seam = minus(F.intersect(F.copy(g), k), A); k = minus(k, g) }
  if (S) { const m = grow(S, K.MOAT); if (k) k = minus(k, m); if (seam) seam = minus(seam, m) }
  const sil = U(...[k, A, B, S].filter(Boolean).map(x => F.copy(x)))
  const Ls = layers({ T, K: k, Af: A, Ab: B, S, sil, txt: null, seam })
  let out = emit(Ls, name, 0)
  for (let t = 1; t < 3 && size(out) > 9000; t++) out = emit(Ls, name, t)
  return out
}
export default function render(icon) {
  const name = (icon && icon.name) || 'iron'
  const body = reg('M3 17.2C4.2 13.2 7.6 11.2 12.6 11.2H20Q21.6 11.2 21.6 12.8V17.2Z')
  const handle = st('M10.4 11.4C10.4 7.6 11.6 6.4 13.8 6.4H19Q20.6 6.4 20.6 8V11.4', 2)
  const sole = reg('M3 17.8H21.6V19.2Q21.6 20.2 20.6 20.2H3.6Q2.6 20.2 2.6 19.2Z')
  const dial = reg(disc(16.6, 14.3, 1.5))
  const steam = st('M4.6 9.8Q3.6 8.6 4.6 7.4Q5.6 6.2 4.6 5M7.6 8.6Q6.6 7.4 7.6 6.2Q8.6 5 7.6 3.8', 1.1)
  return draw(name, { K: U(body, handle), B: sole, A: steam, S: dial })
}
