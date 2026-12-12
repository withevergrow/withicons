// forge/hand/chrome/violin.mjs — a chrome violin: a figure-eight body with a narrow waist and two f-hole slits, a
// gunmetal fingerboard up a long neck to a curled scroll, and a thin bow across it on the diagonal.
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
  const name = (icon && icon.name) || 'violin'
  const body = reg('M12 8.4C15.2 8.4 16.4 9.8 16.4 11.6C16.4 13 15 13.6 15 14.8C15 15.8 17.4 16.4 17.4 18.8C17.4 21.2 15 22.2 12 22.2C9 22.2 6.6 21.2 6.6 18.8C6.6 16.4 9 15.8 9 14.8C9 13.6 7.6 13 7.6 11.6C7.6 9.8 8.8 8.4 12 8.4Z')
  const neck = U(st('M12 9V4.4', 2), reg(disc(12, 3, 1.5)))
  const holes = st('M9.8 16Q9.1 17.6 9.8 19.4M14.2 16Q14.9 17.6 14.2 19.4', 0.8)
  const board = st('M12 5.2V14.6', 1.2)
  const bow = st('M3.2 16.4L21 7', 1.2)
  const K0 = minus(U(body, neck), holes)
  return draw(name, { K: K0, A: board, B: minus(bow, grow(U(body, neck), 0.45)) })
}
