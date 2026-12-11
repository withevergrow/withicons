// forge/hand/chrome/vacuum.mjs — a canister vacuum: a chrome cylinder on a wheel, a gunmetal hose curving up to the
// grip, a long straight wand down to a wide floor head.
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
  const name = (icon && icon.name) || 'vacuum'
  const can = reg('M5.4 11.2H9.2Q11.4 11.2 11.4 13.4V19.2Q11.4 21.4 9.2 21.4H5.4Q3.2 21.4 3.2 19.2V13.4Q3.2 11.2 5.4 11.2Z')
  const button = reg(disc(7.3, 16.2, 1.25))
  const wand = st('M14.2 4.8L18.6 18.4', 1.8)
  const grip = st('M13.2 3.6L16.2 3', 2)
  const head = reg('M15 18.4H20.8Q22 18.4 22 19.6V20.2Q22 21.4 20.8 21.4H15Q13.8 21.4 13.8 20.2V19.6Q13.8 18.4 15 18.4Z')
  const hose = st('M7.3 11.6C7.3 6.4 9.6 4.2 13.6 4.6', 1.6)
  const Kb = U(can, wand, grip, head)
  return draw(name, { K: Kb, A: minus(hose, grow(Kb, 0)), S: button })
}
