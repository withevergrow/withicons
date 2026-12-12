// forge/hand/chrome/ice-cream-bowl.mjs — a chrome sundae: a footed chrome coupe (round bowl, short stem, flat foot) (its foot a gunmetal stand) holding
// two round gunmetal scoops side by side, a hot-pink enamel cherry sitting in the dip between them and a slim
// gunmetal wafer stick leaning out of the right scoop. The generated drawing was a dark dome over a flat dish (a
// burger or a hat). The scoops, cherry and wafer sway together (wm-a, origin [12, 13]). Model and paint from _chrome-core.mjs.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_chrome-field.mjs'
import { layers, emit, K, col } from '../../styles/_chrome-core.mjs'

// the style's placement: the drawing scaled about the centre and lifted for the shadow
const r2 = v => Math.round(v * 100) / 100
const tf = p => [(p[0] - 12) * K.SCALE + 12 + K.TX, (p[1] - 12) * K.SCALE + 12 + K.TY]
const fx = v => r2((v - 12) * K.SCALE + 12 + K.TX)
const fy = v => r2((v - 12) * K.SCALE + 12 + K.TY)
const W = w => r2(w * K.SCALE)
const TD = d => d.replace(/(-?\d*\.?\d+)[ ,](-?\d*\.?\d+)/g, (_, x, y) => `${fx(+x)} ${fy(+y)}`)
const M0 = 0.7, MS = K.MOAT + 0.6
const has = f => !!f && F.any(f)
// a field from parts on the 24 grid: { d, w } a round stroke w wide, { d } a filled region
function fld(parts, m = M0) {
  const f = F.field(m)
  for (const p of parts) {
    const subs = parsePath(p.d).map(s => ({ pts: s.pts.map(tf), closed: s.closed }))
    if (p.w) F.strokes(subs, p.w * K.SCALE, m, f); else F.region(subs.map(s => s.pts), m, f)
  }
  return f
}
// the style's chrome model from fields: k the chrome body, af gunmetal set in front of it (a dark parting seam),
// ab gunmetal behind it, s enamel jewels (cleared by a moat), cut grooves and holes through the body
function chrome({ k, af = null, ab = null, s = null, cut = null }) {
  const K0 = F.copy(k)
  let seam = null
  if (has(cut)) F.subtract(K0, cut)
  if (has(af)) { const g = F.offset(F.copy(af), -K.GAP); seam = F.intersect(F.copy(g), K0); F.subtract(K0, g) }
  const moat = has(s) ? F.offset(F.copy(s), -K.MOAT) : null
  const Af = has(af) ? F.copy(af) : null, Ab = has(ab) ? F.copy(ab) : null
  if (moat) for (const x of [K0, seam, Af, Ab]) if (x) F.subtract(x, moat)
  const sil = F.copy(k)
  for (const x of [af, ab, s]) if (has(x)) F.union(sil, x)
  if (has(cut)) F.subtract(sil, cut)
  const round = x => has(x) ? F.open(x, K.ROUND) : null
  return layers({ T: {}, K: round(K0), Af: round(Af), Ab: round(Ab), S: has(s) ? s : null, sil, txt: null, seam })
}
const size = n => n.reduce((a, x) => a + (x[0] === 'defs' ? 0 : JSON.stringify(x[1]).length + 20), 0)
// emit in the lightest tier that fits, classes renamed by map, printed extras laid on top under the glint
function finish(Ls, name, map = {}, extras = []) {
  for (const L of Ls.list) L.cls = L.cls ? (map[L.cls] || L.cls) : (map.k || 'wm-k')
  let out = emit(Ls, name, 0)
  for (let t = 1; t < 3 && size(out) > 9000; t++) out = emit(Ls, name, t)
  const gi = out.findIndex(n => n[0] === 'path' && n[1].class === 'wm-shine' && /Q/.test(n[1].d))
  const glint = gi >= 0 ? out.splice(gi, 1) : []
  return [...out, ...extras, ...glint]
}

const disc = (x, y, r) => `M${x - r} ${y}C${x - r} ${r2(y - r * 0.55)} ${r2(x - r * 0.55)} ${y - r} ${x} ${y - r}C${r2(x + r * 0.55)} ${y - r} ${x + r} ${r2(y - r * 0.55)} ${x + r} ${y}` +
  `C${x + r} ${r2(y + r * 0.55)} ${r2(x + r * 0.55)} ${y + r} ${x} ${y + r}C${r2(x - r * 0.55)} ${y + r} ${x - r} ${r2(y + r * 0.55)} ${x - r} ${y}Z`
// the coupe: a wide round bowl on a short stem and a flat foot
const BOWL = 'M2.5 12.25H21.5C21.5 16.25 17.5 18.75 12 18.75C6.5 18.75 2.5 16.25 2.5 12.25Z'
const FOOT = 'M12 18V21.25M8.75 21.5H15.25'
const SCOOPS = [disc(8.25, 10.25, 3.75), disc(15.75, 10.25, 3.75)]
const WAFER = 'M17.75 8.25L20.5 3.75'
const CHERRY = disc(12, 5.25, 2)

export default function render(icon) {
  const name = (icon && icon.name) || 'ice-cream-bowl'
  const Ls = chrome({
    k: fld([{ d: BOWL }]),
    ab: fld([...SCOOPS.map(d => ({ d })), { d: WAFER, w: 2.2 }, { d: FOOT, w: 2.4 }]),
    s: fld([{ d: CHERRY }], MS),
  })
  return finish(Ls, name, { 'wm-s': 'wm-a' }, [
    ['path', { d: TD('M12 3.25C12.25 2.25 13 1.5 14 1.25'), fill: 'none', stroke: col('c3'), 'stroke-width': W(0.8), 'stroke-linecap': 'round', class: 'wm-a' }],
  ])
}
