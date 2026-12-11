// forge/hand/chrome/toaster.mjs — a chrome pop-up toaster: a wide rounded chrome body with two dark slots across its top
// face, two slices of gunmetal toast standing up out of the slots (wide, puffy bread crowns), a gunmetal lever
// sticking out of the right side, a hot-pink enamel dial on the front and two little feet. The generated drawing (two
// lumps over a box with a pink slot) read as a lunchbox. The toast pops (wm-a, origin [12, 10]).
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

const BODY = 'M6 9.5H18C20.25 9.5 21.25 11 21.25 13.5V17C21.25 18.75 20.25 19.75 18.5 19.75H5.5C3.75 19.75 2.75 18.75 2.75 17V13.5C2.75 11 3.75 9.5 6 9.5Z'
const FEET = 'M6 20.25V20.75M18 20.25V20.75'
// a slice of toast: straight sides and a wide, puffy crown
const slice = x => `M${x - 2} 11.5V6.25C${x - 3.5} 5.75 ${x - 3.5} 2.25 ${x - 1.25} 2.25H${x + 1.25}C${x + 3.5} 2.25 ${x + 3.5} 5.75 ${x + 2} 6.25V11.5Z`
const TOAST = [slice(8), slice(16)]
const SLOTS = 'M4.75 11.75H11.25M12.75 11.75H19.25'
const LEVER = 'M21.25 13.25H22.5'
const DIAL = 'M17.5 14.75A1.5 1.5 0 1 1 17.5 17.75A1.5 1.5 0 1 1 17.5 14.75Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'toaster'
  const Ls = chrome({
    k: fld([{ d: BODY }, { d: FEET, w: 2 }]),
    af: fld(TOAST.map(d => ({ d }))),
    ab: fld([{ d: LEVER, w: 1.9 }]),
    s: fld([{ d: DIAL }], MS),
    cut: fld([{ d: SLOTS, w: 1 }]),
  })
  // the lever is a fixed part of the body; the toast is the popping part
  for (const L of Ls.list) if (L.cls === 'wm-a' && L.loops.every(l => l.every(p => p[0] > 19))) L.cls = 'wm-k'
  return finish(Ls, name, { 'wm-s': 'wm-k' })
}
