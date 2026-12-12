// forge/hand/chrome/crutch.mjs — a long chrome underarm crutch laid on the diagonal so it fills the icon: a curved
// gunmetal underarm cuff at the top, two slim chrome rails that close into one long shaft, a gunmetal hand grip set
// between the rails and a gunmetal rubber tip at the foot. The generated drawing was small with a heavy top and the
// pad, handle and shaft merged. The crutch rocks as one (wm-k). Chrome model and paint from _chrome-core.mjs.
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

// drawn upright on a long axis, then turned 38 degrees about (12, 12) so the cuff points up to the right
const A = 38 * Math.PI / 180, CA = Math.cos(A), SA = Math.sin(A)
const rot = d => d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (_, x, y) => {
  const dx = +x - 12, dy = +y - 11.25
  return `${r2(12 + dx * CA - dy * SA)} ${r2(12 + dx * SA + dy * CA)}`
})
const RAILS = rot('M9 1.75C9 6.5 10.5 11.5 12 14M15 1.75C15 6.5 13.5 11.5 12 14M12 14L12 20.5')
const CUFF = rot('M7.5 0.75C10 -0.25 14 -0.25 16.5 0.75')
const GRIP = rot('M9.75 7.25L14.25 7.25')
const TIP = rot('M12 21.5L12 22.75')

export default function render(icon) {
  const name = (icon && icon.name) || 'crutch'
  const Ls = chrome({
    k: fld([{ d: RAILS, w: 2.1 }]),
    af: fld([{ d: CUFF, w: 2.5 }, { d: TIP, w: 2.8 }]),
    ab: fld([{ d: GRIP, w: 2 }]),
  })
  return finish(Ls, name, { 'wm-a': 'wm-k' })
}
