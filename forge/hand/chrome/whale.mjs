// forge/hand/chrome/whale.mjs — a chrome whale in side profile facing left: a big round head, a curved back tapering
// to a slim tail stock that lifts into a raised gunmetal fluke, a groove for the mouth, a printed
// ink eye with a catchlight, and a hot-pink enamel water spout standing clear above the head. The generated drawing
// merged the spout into the head and had no fluke (a bird or a slipper). The spout rises (wm-s).
// Chrome model and paint from _chrome-core.mjs.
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

const BODY = 'M2 14C2 10.5 5 8.5 9 8.5C13 8.5 15.5 10.5 17 13.5C17.6 14.6 18.5 14.25 19 13.25L19.75 11.5L21.5 12.25' +
  'L20.25 15C19 17.5 17 19.5 12 19.5H7C4 19.5 2 17.5 2 14Z'
// the fluke: two lobes lifted above the tail stock
const FLUKE = 'M20.5 12.25C19 11.75 17.25 10.5 17.25 8.25C18.75 8.25 20 9 20.75 10.25C21 8.75 22 7.75 23 7.5' +
  'C23.25 9.5 22.75 11.5 20.5 12.25Z'
const MOUTH = 'M2.75 15C4.75 15.75 6.75 15.75 8.25 15'
// the spout: a jet that splits into two arcs, clear of the head
const SPOUT = 'M7.5 6V3.75M7.5 3.75C6.75 2.5 5 2 3.75 2.75M7.5 3.75C8.25 2.5 10 2 11.25 2.75'

export default function render(icon) {
  const name = (icon && icon.name) || 'whale'
  const Ls = chrome({
    k: fld([{ d: BODY }]),
    ab: fld([{ d: FLUKE }]),
    s: fld([{ d: SPOUT, w: 2 }], MS),
    cut: fld([{ d: MOUTH, w: 0.9 }]),
  })
  const [ex, ey] = [5.25, 12.75]
  return finish(Ls, name, {}, [
    ['circle', { cx: fx(ex), cy: fy(ey), r: W(1.25), fill: col('edge'), class: 'wm-k' }],
    ['circle', { cx: fx(ex), cy: fy(ey), r: W(0.9), fill: col('ink'), class: 'wm-k' }],
    ['circle', { cx: fx(ex - 0.3), cy: fy(ey - 0.3), r: W(0.32), fill: col('shine'), class: 'wm-k' }],
  ])
}
