// forge/hand/chrome/cassette-tape.mjs — a chrome cassette: a rounded shell with a pink enamel label strip on top, a
// window with two gunmetal reel hubs, and the trapezoid head guard with two holes along the bottom edge.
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
  const name = (icon && icon.name) || 'cassette-tape'
  const shell = reg('M4.4 4.6H19.6Q22 4.6 22 7V17.6Q22 20 19.6 20H4.4Q2 20 2 17.6V7Q2 4.6 4.4 4.6Z')
  const label = reg('M5.6 6.6H18.4Q19 6.6 19 7.2V8.4Q19 9 18.4 9H5.6Q5 9 5 8.4V7.2Q5 6.6 5.6 6.6Z')
  const win = reg('M8 10.4H16Q17.8 10.4 17.8 12.4Q17.8 14.4 16 14.4H8Q6.2 14.4 6.2 12.4Q6.2 10.4 8 10.4Z')
  const guard = st('M6.6 20L8 16.8H16L17.4 20', 0.9)
  const holes = U(reg(disc(10, 18.4, 0.6)), reg(disc(14, 18.4, 0.6)))
  const hubs = minus(U(reg(disc(8.9, 12.4, 1.35)), reg(disc(15.1, 12.4, 1.35))), U(reg(disc(8.9, 12.4, 0.45)), reg(disc(15.1, 12.4, 0.45))))
  return draw(name, { K: minus(shell, U(grow(win, 0), guard, holes)), A: hubs, S: label })
}
