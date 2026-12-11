// forge/hand/chrome/nutcracker.mjs — a nutcracker soldier in polished chrome, front on: a tall gunmetal shako hat over a
// hot-pink enamel hat band, a long chrome face running down into a rounded beard, two dark eyes, a curled gunmetal
// moustache, and the hinged jaw drawn by the mouth slot cut across the beard. The earlier one was heavy black ink with a
// stiff white beard that read as a robot or a doorman.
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
const HAT = 'M8.25 1.5H15.75Q16.75 1.5 16.8 2.5L17.25 8.5H6.75L7.2 2.5Q7.25 1.5 8.25 1.5Z'
const BAND = box(5.5, 7.5, 18.5, 9.75, 1.1)
const FACE = box(6.75, 9.5, 17.25, 15.5, 1)
// the beard and the hinged jaw below the moustache, the mouth slot cut across it
const BEARD = 'M6.75 15.75H17.25V17C17.25 19.75 15 22 12 22C9 22 6.75 19.75 6.75 17Z'
const MOUTH = 'M9 18.5H15'
const MOUSTACHE = 'M5.75 14.75Q9.25 12.5 12 14.5Q14.75 12.5 18.25 14.75Q15.25 17.5 12 16Q8.75 17.5 5.75 14.75Z'
const r2 = v => Math.round(v * 100) / 100
const star = (x, y, r, w = 0.3) =>
  `M${r2(x)} ${r2(y - r)}Q${r2(x + w)} ${r2(y - w)} ${r2(x + r)} ${r2(y)}Q${r2(x + w)} ${r2(y + w)} ${r2(x)} ${r2(y + r)}` +
  `Q${r2(x - w)} ${r2(y + w)} ${r2(x - r)} ${r2(y)}Q${r2(x - w)} ${r2(y - w)} ${r2(x)} ${r2(y - r)}Z`

export default function render(icon) {
  const name = (icon && icon.name) || 'nutcracker'
  // the moustache sits in front of the beard too: the beard is parted round it
  const beard = F.subtract(F.subtract(reg([BEARD]), tube([MOUTH], 0.9)), F.offset(reg([MOUSTACHE]), -0.42))
  const out = paint(name, { K: reg([FACE]), Af: reg([HAT, MOUSTACHE]), S: reg([BAND]) }, [{ F: beard, cls: 'wm-k' }])
  // two dark eyes on the face, and the glint moved onto the hat (on the face it would cover an eye)
  const gi = out.findIndex(n => n[0] === 'path' && n[1].class === 'wm-shine' && /Q/.test(n[1].d))
  if (gi >= 0) out.splice(gi, 1)
  for (const x of [9.75, 14.25]) { const [cx, cy] = tf([x, 12]); out.push(['circle', { cx: r2(cx), cy: r2(cy), r: r2(0.95 * SC), fill: 'var(--with-chrome-ink, #10131B)', class: 'wm-k' }]) }
  const [gx, gy] = tf([8.6, 3])
  out.push(['path', { d: star(gx, gy, 1.4), fill: 'var(--with-chrome-shine, #FFFFFF)', class: 'wm-shine' }])
  return out
}
