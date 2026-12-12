// forge/hand/chrome/mouse-pointer-click.mjs — a click in chrome: a big solid chrome cursor arrow pointing up-left, its tip
// fired by three bold hot-pink enamel ticks (up-right, up-left and down-left of the tip) in chrome bezels. The generated cursor
// was small and its burst broke into specks. The ticks are the wm-s part that twinkles about [6, 6].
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

const CURSOR = 'M8 8L22 12.5L16.25 16.25L12.5 22Z'
const TICKS = ['M10 4.75L11.25 2.5', 'M5.5 5.5L3.75 3.75', 'M4.75 10L2.5 11.25']

export default function render(icon) {
  const name = (icon && icon.name) || 'mouse-pointer-click'
  return paint(name, { K: reg([CURSOR]), S: tube(TICKS, 2.5) })
}
