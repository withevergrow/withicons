// forge/hand/chrome/octopus.mjs — a chrome octopus: a tall domed chrome head, two printed eyes (white with big dark ink
// pupils and a catchlight) set low on it, and six gunmetal tentacles fanning out below, the outer ones curling up and
// out, the inner ones waving, with light sucker dots on the outer curls. The generated drawing had two big pale oval
// eyes and squiggly legs (a ghost or a jellyfish). The tentacles wiggle (wm-a, origin [12, 14]).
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

const HEAD = 'M12 2C16.25 2 18.75 5.25 18.75 9.25C18.75 12 17.5 13.75 15.75 14.5H8.25C6.5 13.75 5.25 12 5.25 9.25C5.25 5.25 7.75 2 12 2Z'
// six tentacles from under the head: outer pair curls up and out, the middle ones wave down
const ARMS = [
  'M7.5 13C5.5 14.5 3.75 15.5 2.75 14.5C2 13.75 2.5 12.5 3.5 12.75',
  'M9 14C8.25 16.5 6.5 18.5 4.75 19C3.75 19.25 3.25 18.5 3.75 17.75',
  'M10.75 14.5C10.75 17 10 19.5 8.5 21',
  'M13.25 14.5C13.25 17 14 19.5 15.5 21',
  'M15 14C15.75 16.5 17.5 18.5 19.25 19C20.25 19.25 20.75 18.5 20.25 17.75',
  'M16.5 13C18.5 14.5 20.25 15.5 21.25 14.5C22 13.75 21.5 12.5 20.5 12.75',
]
const EYES = [[9.6, 11.25], [14.4, 11.25]]
const SUCKERS = [[4.75, 15.6], [6.4, 17.6], [19.25, 15.6], [17.6, 17.6]]

export default function render(icon) {
  const name = (icon && icon.name) || 'octopus'
  const Ls = chrome({ k: fld([{ d: HEAD }]), ab: fld(ARMS.map(d => ({ d, w: 2.1 }))) })
  const eyes = EYES.flatMap(([x, y]) => [
    ['circle', { cx: fx(x), cy: fy(y), r: W(1.55), fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: fx(x), cy: fy(y), r: W(1.3), fill: col('edge'), class: 'wm-k' }],
    ['circle', { cx: fx(x + 0.15), cy: fy(y + 0.2), r: W(0.85), fill: col('ink'), class: 'wm-k' }],
    ['circle', { cx: fx(x - 0.2), cy: fy(y - 0.15), r: W(0.3), fill: col('shine'), class: 'wm-k' }],
  ])
  const suckers = SUCKERS.map(([x, y]) => ['circle', { cx: fx(x), cy: fy(y), r: W(0.35), fill: col('tint'), class: 'wm-a' }])
  return finish(Ls, name, {}, [...suckers, ...eyes])
}
