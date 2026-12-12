// forge/hand/chrome/loader-pinwheel.mjs — four curved chrome sail blades turning round a pink enamel hub, each blade
// its own polished piece with a clear gap to the next, so it reads as a pinwheel, not a swirl.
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
const blade = k => {
  const a = k * Math.PI / 2, c = Math.cos(a), s = Math.sin(a)
  const R = ([x, y]) => [r2(12 + x * c - y * s), r2(12 + x * s + y * c)]
  const P = [[0.7, -2.4], [0.7, -10.2]], n = 16
  for (let i = 1; i <= n; i++) { // the sail: a quadratic from the tip back to the hub, bellied clockwise
    const t = i / n, u = 1 - t
    const q = [u * u * 0.7 + 2 * u * t * 10.2 + t * t * 2.4, u * u * -10.2 + 2 * u * t * -9 + t * t * -0.9]
    P.push(q)
  }
  return 'M' + P.map(R).map(p => p.join(' ')).join('L') + 'Z'
}
export default function render(icon) {
  const name = (icon && icon.name) || 'loader-pinwheel'
  const blades = U(...[0, 1, 2, 3].map(k => reg(blade(k))))
  const hub = reg(disc(12, 12, 1.9))
  return draw(name, { K: minus(blades, grow(hub, 0.7)), S: hub })
}
