// forge/hand/chrome/thandai.mjs — a tall tapered chrome tumbler of thandai: a rim band parted from the milky drink by a groove, a gunmetal straw leaning out the back and a pink enamel rose petal floating over the rim. The generated cup was pale with a leaf-like straw.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_chrome-field.mjs'
import { K, layers, emit } from '../../styles/_chrome-core.mjs'

// drawn at final size in output units; fields compose the pieces, the shared chrome paint (_chrome-core layers) does the rest
const M0 = 0.7
const disc = (cx, cy, r) => `M${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}Z`
const reg = (...ds) => { const f = F.field(M0); for (const d of ds) for (const s of parsePath(d)) if (s.pts.length > 2) F.region([s.pts], M0, f); return f }
const line = (w, ...ds) => { const f = F.field(M0); for (const d of ds) for (const s of parsePath(d)) F.strokes([{ pts: s.pts, closed: false }], w, M0, f); return f }
const un = (...fs) => { const o = F.field(M0); for (const f of fs) if (f) F.union(o, f); return o }
const minus = (A, B) => F.subtract(F.copy(A), B)
const size = n => n.reduce((a, x) => a + (x[0] === 'defs' ? 0 : x[1].d.length + 70), 0)
// k chrome body, cut grooves/holes through it, af gunmetal in front (parted by a seam), ab gunmetal behind, s enamel jewels
function make(name, { k, cut, af, ab, s }, tags = {}) {
  let K0 = cut ? minus(k, cut) : k, Af = af || null, Ab = ab || null, seam = null
  if (Af) { const g = F.offset(F.copy(Af), -K.GAP); seam = F.intersect(F.copy(g), K0); K0 = minus(K0, g); if (Ab) Ab = minus(Ab, g) }
  if (s) { const m = F.offset(F.copy(s), -K.MOAT); K0 = minus(K0, m); if (Af) Af = minus(Af, m); if (Ab) Ab = minus(Ab, m); if (seam) seam = minus(seam, m) }
  const rd = f => (f && F.any(f)) ? F.open(f, K.ROUND) : null
  const sil = un(k, af, ab, s)
  if (cut) F.subtract(sil, cut)
  const M = { T: {}, K: rd(K0), Af: rd(Af), Ab: rd(Ab), S: s || null, sil, txt: null, seam: seam && F.any(seam) ? seam : null }
  const Ls = layers(M)
  for (const L of Ls.list) L.cls = L.cls ? (tags[L.cls] || L.cls) : 'wm-k'
  let out = emit(Ls, name, 0)
  for (let t = 1; t < 3 && size(out) > 9000; t++) out = emit(Ls, name, t)
  return out
}

export default function render(icon) {
  const name = (icon && icon.name) || 'thandai'
  return make(name, {
    k: reg('M4.75 7.25H18.75L16.85 20A1.75 1.75 0 0 1 15.1 21.5H8.4A1.75 1.75 0 0 1 6.65 20Z'),
    // the drink line under the rim
    cut: line(1.05, 'M5.5 10.75H18'),
    ab: line(2.1, 'M14.25 9L18.75 2.25'),
    s: reg('M6 6.25C5.75 3.75 7.75 1.75 10.75 2.25C10.75 4.75 8.75 6.75 6 6.25Z'),
  }, { 'wm-a': 'wm-k', 'wm-s': 'wm-a' })
}
