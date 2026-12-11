// forge/hand/chrome/pretzel.mjs — a fat chrome pretzel knot: the rounded outer loop, the two arms crossing in a twist
// down to the bottom, three clear holes, and a few salt crystals on the dough.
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
  const name = (icon && icon.name) || 'pretzel'
  const loop = st('M12 8.2C9.6 4.4 3.2 4.6 3.2 10.6C3.2 16.4 7.6 19.8 12 19.8C16.4 19.8 20.8 16.4 20.8 10.6C20.8 4.6 14.4 4.4 12 8.2Z', 2.7)
  const arms = st('M12 8.2C11 10.4 9.4 12.6 7.6 18.6M12 8.2C13 10.4 14.6 12.6 16.4 18.6', 2.7)
  const out = draw(name, { K: U(loop, arms) })
  const salt = [[6.6, 5.7], [17.4, 5.7], [3.5, 12.6], [20.5, 12.6], [14.8, 19.3]]
  for (const [x, y] of salt) { const p = tf([x, y]); out.push(['rect', { x: r2(p[0] - 0.42), y: r2(p[1] - 0.42), width: 0.84, height: 0.84, rx: 0.22, fill: col('shine'), stroke: col('c2'), 'stroke-width': 0.25, class: 'wm-deco' }]) }
  return out
}
