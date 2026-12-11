// forge/hand/chrome/wreath.mjs — a holiday wreath kept simple: a thick scalloped chrome ring round an open centre, a tight cluster of three pink enamel berries at its upper right and one pink bow at the foot. The earlier ring had ten lobes, scattered berries and a busy bow and read as mud at 24px.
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

const C = [12, 10.25]
const at = (R, deg) => { const t = deg * Math.PI / 180; return [+(C[0] + R * Math.cos(t)).toFixed(2), +(C[1] + R * Math.sin(t)).toFixed(2)] }
export default function render(icon) {
  const name = (icon && icon.name) || 'wreath'
  // foliage: lobes of two sizes round the outside, and a softly scalloped inner edge (so it reads as leaves, not a cog)
  const lobes = Array.from({ length: 14 }, (_, i) => { const r = i % 2 ? 1.45 : 1.85; const [x, y] = at(6.9 - r * 0.2, i * 360 / 14 - 80); return disc(x, y, r) })
  const nubs = Array.from({ length: 9 }, (_, i) => { const [x, y] = at(4.25, i * 40 - 70); return disc(x, y, 0.75) })
  const B = [[14.15, 5.2], [17.6, 6.1], [15.05, 8.65]]
  const berries = B.map(([x, y]) => disc(x, y, 1.8))
    return make(name, {
    k: un(minus(reg(disc(C[0], C[1], 6.6), ...lobes), reg(disc(C[0], C[1], 4.1))), reg(...nubs)),
    crumbs: 3,
    s: [reg('M11.25 18.5C9.5 15.75 5.75 15.75 5.75 18.5C5.75 21.25 9.5 21.25 11.25 18.5Z', 'M12.75 18.5C14.5 15.75 18.25 15.75 18.25 18.5C18.25 21.25 14.5 21.25 12.75 18.5Z', disc(12, 18.5, 1.35)), reg(...berries)],
  }, { 'wm-s': 'wm-a' })
}
