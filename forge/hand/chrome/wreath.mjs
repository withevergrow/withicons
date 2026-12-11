// forge/hand/chrome/wreath.mjs — a holiday wreath kept simple: a thick scalloped chrome ring round an open centre, a tight cluster of three pink enamel berries at its upper right and one pink bow at the foot. The earlier ring had ten lobes, scattered berries and a busy bow and read as mud at 24px.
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

const C = [12, 10.25]
const at = (R, deg) => { const t = deg * Math.PI / 180; return [+(C[0] + R * Math.cos(t)).toFixed(2), +(C[1] + R * Math.sin(t)).toFixed(2)] }
export default function render(icon) {
  const name = (icon && icon.name) || 'wreath'
  const lobes = Array.from({ length: 12 }, (_, i) => { const [x, y] = at(6.55, i * 30 - 75); return disc(x, y, 1.75) })
  const berries = [[14.5, 5.4], [17.6, 5.75], [16.1, 8.3]].map(([x, y]) => disc(x, y, 1.5))
  return make(name, {
    k: minus(reg(disc(C[0], C[1], 6.75), ...lobes), reg(disc(C[0], C[1], 3.4))),
    s: un(reg(...berries),
      reg('M11.25 18.5C9.5 15.75 5.75 15.75 5.75 18.5C5.75 21.25 9.5 21.25 11.25 18.5Z', 'M12.75 18.5C14.5 15.75 18.25 15.75 18.25 18.5C18.25 21.25 14.5 21.25 12.75 18.5Z', disc(12, 18.5, 1.35))),
  }, { 'wm-s': 'wm-a' })
}
