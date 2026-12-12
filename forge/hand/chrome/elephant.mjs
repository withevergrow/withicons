// forge/hand/chrome/elephant.mjs — a chrome elephant in side profile facing left: a big domed body, a round head with a
// large gunmetal ear set in front of it, a trunk hanging down and curling forward at its tip, a short white tusk, a
// printed ink eye and four separate legs (the near pair chrome, the far pair gunmetal behind, so they read apart)
// plus a little tail. The generated drawing stuck trunk and ear to the front and had blocky legs (a dome or a rock).
// The elephant rocks as one (wm-k). Chrome model and paint from _chrome-core.mjs.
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

const BODY = 'M8.5 9.5C9.5 6.75 12 5.5 15 5.5C19 5.5 21.75 8.25 21.75 12C21.75 14.5 20.5 16 18.5 16.5H10C8.25 16 7.5 14.5 7.75 12.5Z'
const HEAD = 'M7.5 3.5C10.25 3.5 11.75 5.5 11.75 8C11.75 10.5 10.25 12.25 8.25 12.5L6 12.5C4.25 12.25 3.25 10.25 3.25 8C3.25 5.5 4.75 3.5 7.5 3.5Z'
const TRUNK = 'M4.25 10.5C3.25 13 3 15.75 3.25 18.25C3.4 19.6 4.75 20.1 5.5 19.25'
// near legs (chrome) and far legs (gunmetal, set back between them)
const NEAR = 'M10.25 15.5V20.25M17.5 15.5V20.25'
const FAR = 'M13.25 15.5V19.75M20.25 14.5V19.75'
const EAR = 'M9.5 5.75C12 5 14.25 6.5 14.25 9.25C14.25 11.75 12.5 13.25 10.25 13C9.25 11.25 9 8 9.5 5.75Z'
const TAIL = 'M21.5 11.5C22.5 12.5 22.75 13.75 22.5 15'
const TUSK = 'M5.5 12.25C5.75 13.5 6.75 14.25 8 14.25'

export default function render(icon) {
  const name = (icon && icon.name) || 'elephant'
  const Ls = chrome({
    k: fld([{ d: BODY }, { d: HEAD }, { d: TRUNK, w: 2.6 }, { d: NEAR, w: 2.6 }]),
    af: fld([{ d: EAR }]),
    ab: fld([{ d: FAR, w: 2.4 }, { d: TAIL, w: 1.1 }]),
  })
  const [ex, ey] = [6.25, 7.75]
  return finish(Ls, name, { 'wm-a': 'wm-k' }, [
    ['path', { d: TD(TUSK), fill: 'none', stroke: col('shadow'), 'stroke-width': W(1.6), 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: TD(TUSK), fill: 'none', stroke: col('edge'), 'stroke-width': W(1), 'stroke-linecap': 'round', class: 'wm-k' }],
    ['circle', { cx: fx(ex), cy: fy(ey), r: W(1.05), fill: col('edge'), class: 'wm-k' }],
    ['circle', { cx: fx(ex), cy: fy(ey), r: W(0.75), fill: col('ink'), class: 'wm-k' }],
    ['circle', { cx: fx(ex - 0.25), cy: fy(ey - 0.25), r: W(0.27), fill: col('shine'), class: 'wm-k' }],
  ])
}
