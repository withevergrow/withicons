// forge/hand/chrome/signpost.mjs — a direction signpost: two fat chrome boards with arrow points, the top one pointing right and the lower one left, on a stout gunmetal post with a foot. The generated boards were plain pills on a thin post.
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
  const name = (icon && icon.name) || 'signpost'
  return make(name, {
    k: reg('M3 3.5H17.25L21 7L17.25 10.5H3Z', 'M21 12H6.75L3 15.5L6.75 19H21Z'),
    ab: un(reg('M10.5 2H13.5V21H10.5Z'), reg('M8 19.75H16V21.5H8Z')),
  }, { 'wm-a': 'wm-k' })
}
