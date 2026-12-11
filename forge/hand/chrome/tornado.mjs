// forge/hand/chrome/tornado.mjs — a tornado in chrome: one polished funnel, wide at the top and tapering to a hook that curls
// off to the left at the ground, cut by three curved grooves into four bands that narrow as they go down. The generated
// one was four loose bars of uneven width (a hamburger, a sound level). The lower bands are the wm-a part that sways.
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

const FUNNEL = 'M3 2Q12 4 21 2Q22.5 2 21.75 3.75C21 6 20.25 8.5 18.75 11.5C17.75 13.5 16.75 15 16 17.5C15.25 20.5 12.5 21.75 9.5 21.5' +
  'Q8.75 21.25 9.5 20.75C11 20 11.25 19 11 17.75C10.5 15.5 9.5 13 7.75 11C5.5 8.5 3.25 6 2.25 3.75Q1.75 2.5 3 2.5Z'
const GROOVES = ['M0 6.75Q12 9.25 24 6.75', 'M0 11Q13 13.5 24 11.25', 'M0 15Q13.5 17 24 15.25']
const TOP = 'M0 0H24V6.75Q12 9.25 0 6.75Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'tornado'
  const body = F.subtract(reg([FUNNEL]), tube(GROOVES, 0.95))
  const top = F.intersect(F.copy(body), reg([TOP]))
  const low = F.subtract(F.copy(body), reg([TOP]))
  return paint(name, { K: top }, [{ F: low, cls: 'wm-a' }])
}
