// forge/hand/chrome/boxing-glove.mjs — a round chrome glove fist with a distinct thumb bulge set off by one groove,
// over a separate gunmetal cuff band with a pink enamel lace stripe.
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
  const name = (icon && icon.name) || 'boxing-glove'
  const fist = reg('M8 13C7.4 6.4 9.6 2.8 14 2.8C18.4 2.8 20.6 6 20.4 10.4L20 14.4Q19.8 16.4 17.8 16.4H9.8Q8.2 16.4 8 14.6Z')
  const thumb = reg('M8.2 9C5.4 8.8 3.8 10.6 4 12.8C4.2 15.2 6.6 16.4 9 16.2Z')
  const groove = st('M8.2 9.6C9.4 11 9.8 12.6 9.6 14.4', 0.85)
  const cuff = reg('M9.2 17.4H18.6Q19.6 17.4 19.6 18.4V20.6Q19.6 21.6 18.6 21.6H9.2Q8.2 21.6 8.2 20.6V18.4Q8.2 17.4 9.2 17.4Z')
  return draw(name, { K: minus(U(fist, thumb), groove), A: cuff })
}
