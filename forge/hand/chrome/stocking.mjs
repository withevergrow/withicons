// forge/hand/chrome/stocking.mjs — a Christmas stocking in polished chrome: a leg bending at a round heel into a long foot
// with a rounded toe, gunmetal heel and toe patches set in by dark seams, and a hot-pink enamel cuff in a chrome bezel
// across the top, the festive cue. The earlier one was a plain boot with a grey cuff that read as a mug or a bandage.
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

const disc = (x, y, r) => `M${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}Z`
const BODY = 'M7.25 7V14C7.25 18.5 10.25 21.75 14.5 21.75H17.75C20 21.75 21.75 20 21.75 17.9C21.75 15.9 20.1 14.25 18 14.25' +
  'H17.5C16.4 14.25 15.75 13.5 15.75 12.5V7Z'
const CUFF = 'M7.25 2.25H15.75A1.75 1.75 0 0 1 17.5 4V6A1.75 1.75 0 0 1 15.75 7.75H7.25A1.75 1.75 0 0 1 5.5 6V4A1.75 1.75 0 0 1 7.25 2.25Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'stocking'
  const body = reg([BODY])
  const patches = F.intersect(F.copy(body), reg([disc(7.5, 21.75, 5.25), disc(22.25, 18, 4)]))
  return paint(name, { K: body, Af: patches, S: reg([CUFF]) })
}
