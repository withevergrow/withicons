// forge/hand/chrome/cloud-fog.mjs — a puffy chrome cloud with two thick gunmetal fog bars drifting well clear below it, so the darker fog never merges into the cloud. The generated bars were thin and the same tone as the cloud.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_chrome-field.mjs'
import { K, layers, emit } from '../../styles/_chrome-core.mjs'

// drawn at final size in output units; fields compose the pieces, the shared chrome paint (_chrome-core layers) does the rest
const M0 = 0.7
const disc = (cx, cy, r) => `M${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}Z`
const reg = (...ds) => { const f = F.field(M0); for (const d of ds) for (const s of parsePath(d)) if (s.pts.length > 2) F.region([s.pts], M0, f); return f }
const line = (w, ...ds) => { const f = F.field(M0); for (const d of ds) for (const s of parsePath(d)) F.strokes([{ pts: s.pts, closed: s.closed }], w, M0, f); return f }
const un = (...fs) => { const o = F.field(M0); for (const f of fs) if (f) F.union(o, f); return o }
const minus = (A, B) => F.subtract(F.copy(A), B)
const size = n => n.reduce((a, x) => a + (x[0] === 'defs' ? 0 : x[1].d.length + 70), 0)
// k chrome body, cut grooves/holes through it, af gunmetal in front (parted by a seam), ab gunmetal behind,
// s enamel jewels (a list: each group gets its own enamel ramp, the first keeps the S plate, the rest join the body)
function make(name, { k, cut, af, ab, s, crumbs = 0 }, tags = {}) {
  const ss = s ? [].concat(s) : [], sAll = ss.length ? un(...ss) : null
  let K0 = cut ? minus(k, cut) : k, Af = af || null, Ab = ab || null, seam = null
  if (Af) { const g = F.offset(F.copy(Af), -K.GAP); seam = F.intersect(F.copy(g), K0); K0 = minus(K0, g); if (Ab) Ab = minus(Ab, g) }
  if (sAll) { const m = F.offset(F.copy(sAll), -K.MOAT); K0 = minus(K0, m); if (Af) Af = minus(Af, m); if (Ab) Ab = minus(Ab, m); if (seam) seam = minus(seam, m) }
  const rd = f => (f && F.any(f)) ? F.open(f, K.ROUND) : null
  const sil = un(k, af, ab, sAll)
  if (cut) F.subtract(sil, cut)
  // crumbs of the body the jewels' moats cut loose (smaller than crumbs u²) are dropped, from the shadow too
  const K1 = rd(K0)
  if (crumbs) for (const c of F.components(K1, true)) if (c.area < crumbs) for (const q of c.cells) { K1[q] = 0.7; if (!(sAll && sAll[q] < 0.3)) sil[q] = 0.7 }
  const M = { T: {}, K: K1, Af: rd(Af), Ab: rd(Ab), S: ss[0] || null, sil, txt: null, seam: seam && F.any(seam) ? seam : null }
  const Ls = layers(M)
  for (const L of Ls.list) L.cls = L.cls ? (tags[L.cls] || L.cls) : 'wm-k'
  for (const x of ss.slice(1)) {
    const E = layers({ T: { noGlint: true }, K: null, Af: null, Ab: null, S: x, sil: x, txt: null, seam: null })
    for (const L of E.list) if (L.cls !== 'wm-shadow') Ls.list.push({ ...L, cls: L.cls || 'wm-k' })
  }
  let out = emit(Ls, name, 0)
  for (let t = 1; t < 3 && size(out) > 9000; t++) out = emit(Ls, name, t)
  return out
}

export default function render(icon) {
  const name = (icon && icon.name) || 'cloud-fog'
  return make(name, {
    k: un(reg(disc(7, 8.5, 3.75), disc(12.5, 6.5, 5), disc(17.5, 8.75, 3.5)), reg('M7 8.5H17.5V12.25H7Z')),
    ab: un(line(2.9, 'M3.75 15.75H15', 'M18.25 15.75H20.25'), line(2.9, 'M6.75 20.4H20.25')),
  })
}
