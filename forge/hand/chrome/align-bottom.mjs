// forge/hand/chrome/align-bottom.mjs — align bottom in chrome: two polished chrome bars of equal width standing just above
// one straight chrome baseline, a tall one and a short one, with equal margins and one even gutter (align-top flipped).
// The generated bars differed in width and stood on a heavy rule, reading as a chart. The bars are the wm-a part that
// settles down.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_chrome-field.mjs'
import { layers, emit } from '../../styles/_chrome-core.mjs'

// the style's placement (scaled about the centre, lifted for the shadow) and field helpers
const SC = 0.88, OX = -0.2, OY = -0.55, M0 = 0.7
const tf = p => [(p[0] - 12) * SC + 12 + OX, (p[1] - 12) * SC + 12 + OY]
const subs = d => parsePath(d).map(s => ({ pts: s.pts.map(tf), closed: s.closed }))
const reg = (ds, into = F.field(M0)) => { for (const d of ds) F.region(subs(d).filter(s => s.closed && s.pts.length > 2).map(s => s.pts), M0, into); return into }
const tube = (ds, w, into = F.field(M0)) => F.strokes(ds.flatMap(subs), w, M0, into)
const size = n => n.reduce((a, x) => a + (x[0] === 'defs' ? 0 : x[1].d.length + 70), 0)
// paint the pieces with the style's own layer recipe: front A parted from the chrome by a dark seam, S jewels cleared
// by a moat, every edge rounded
// (extra: more chrome pieces [{ F, cls }] painted in front of the rest, each its own polished piece)
function paint(name, { K, Af = null, Ab = null, S = null, cut = null }, extra = []) {
  const raw = F.copy(K)
  let seam = null
  if (cut) { F.subtract(K, cut); if (Af) F.subtract(Af, cut) }
  if (Af) { const g = F.offset(F.copy(Af), -0.42); F.subtract(K, g); seam = F.intersect(F.copy(g), raw); if (cut) F.subtract(seam, cut) }
  if (S) { const m = F.offset(F.copy(S), -0.55); F.subtract(K, m); if (Af) F.subtract(Af, m); if (Ab) F.subtract(Ab, m); if (seam) F.subtract(seam, m) }
  const sil = F.copy(K); for (const x of [Af, Ab, S]) if (x) F.union(sil, x)
  const o = x => x ? F.open(x, 0.32) : null
  const Ls = layers({ T: {}, K: o(K), Af: o(Af), Ab: o(Ab), S: S, sil, txt: null, seam })
  for (const L of Ls.list) if (!L.cls) L.cls = 'wm-k'
  for (const { F: X, cls } of extra) {
    const E = layers({ T: { noGlint: true }, K: o(X), Af: null, Ab: null, S: null, sil: F.copy(X), txt: null, seam: null })
    for (const L of E.list) if (L.cls !== 'wm-shine') L.cls = L.cls === 'wm-shadow' ? 'wm-shadow' : cls
    Ls.list.splice(1, 0, ...E.list.filter(L => L.cls === 'wm-shadow'))
    Ls.list.push(...E.list.filter(L => L.cls !== 'wm-shadow'))
  }
  let out = emit(Ls, name, 0)
  for (let t = 1; t < 3 && size(out) > 9000; t++) out = emit(Ls, name, t)
  return out
}

const box = (x0, y0, x1, y1, r = 1.5) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render(icon) {
  const name = (icon && icon.name) || 'align-bottom'
  return paint(name, { K: tube(['M3 20.5H21'], 2.9) }, [{ F: reg([box(4, 3.25, 10.75, 17), box(13.25, 10, 20, 17)]), cls: 'wm-a' }])
}
