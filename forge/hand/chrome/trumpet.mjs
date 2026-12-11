// forge/hand/chrome/trumpet.mjs — a simple chrome trumpet: a long lead pipe from a small mouthpiece into a wide bell,
// a loop below tied in by three valve casings, and three clear gunmetal valve pegs standing on top.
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
  const name = (icon && icon.name) || 'trumpet'
  const pipe = st('M3 11.6H16', 2.1)
  const mouth = reg('M1.6 9.6L3.6 10.8V12.4L1.6 13.6Z')
  const bell = reg('M15 10.4C18 10.4 20.2 8.4 21.8 5.6V17.6C20.2 14.8 18 12.8 15 12.8Z')
  const loop = st('M7.4 11.6Q4.8 11.6 4.8 13.9Q4.8 16.2 7.4 16.2H13.6', 1.8)
  const valves = st('M7.4 11.6V16.2M10.4 11.6V16.2M13.4 11.6V16.2', 1.6)
  const pegs = U(st('M7.4 9.4V7.4M10.4 9.4V7.4M13.4 9.4V7.4', 1.3), reg(disc(7.4, 6.6, 1.15)), reg(disc(10.4, 6.6, 1.15)), reg(disc(13.4, 6.6, 1.15)))
  return draw(name, { K: U(pipe, mouth, bell, loop, valves), A: pegs })
}
