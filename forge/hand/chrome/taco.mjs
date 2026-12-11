// forge/hand/chrome/taco.mjs — a polished chrome taco seen from the side and tipped up to the right: a half-moon shell
// standing on its fold, a ruffled gunmetal lettuce frill spilling out along the whole open top, and three hot-pink
// enamel tomato dice tucked into the leaves. The generated drawing read as a cloud over a slab (a pie); the tilt and
// the frill make it a taco, not a bowl. Lettuce and tomato are the wiggling part (wm-a, origin [12, 9]).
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

// drawn level, then tipped 14 degrees about (12, 13) (the open top leans up to the right)
const A = -14 * Math.PI / 180, CA = Math.cos(A), SA = Math.sin(A)
const rot = d => d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (_, x, y) => {
  const dx = +x - 12, dy = +y - 13
  return `${r2(12 + dx * CA - dy * SA)} ${r2(13 + dx * SA + dy * CA)}`
})
const SHELL = rot('M2.5 11.5L21.5 11.5C21.5 17.25 17.25 21 12 21C6.75 21 2.5 17.25 2.5 11.5Z')
// the lettuce: a ruffled frill of round leaves along the open top
const LETTUCE = rot('M2.25 12.5C1.25 10.25 2.75 8 5 8.5C5 6 8.25 5 9.75 7C10.75 4.75 13.75 4.75 14.75 7' +
   'C16 5 19.25 6 19.25 8.5C21.5 8 23 10.25 21.75 12.5Z')
const disc = (x, y, r) => { const [cx, cy] = rot(`${x} ${y}`).split(' ').map(Number); const k = 0.55 * r
  return `M${r2(cx - r)} ${cy}C${r2(cx - r)} ${r2(cy - k)} ${r2(cx - k)} ${r2(cy - r)} ${cx} ${r2(cy - r)}C${r2(cx + k)} ${r2(cy - r)} ${r2(cx + r)} ${r2(cy - k)} ${r2(cx + r)} ${cy}` +
    `C${r2(cx + r)} ${r2(cy + k)} ${r2(cx + k)} ${r2(cy + r)} ${cx} ${r2(cy + r)}C${r2(cx - k)} ${r2(cy + r)} ${r2(cx - r)} ${r2(cy + k)} ${r2(cx - r)} ${cy}Z` }
// tomato dice: printed enamel dots tucked into the leaves
const TOMATO = [[7.5, 10.25], [12.25, 9.25], [16.75, 10.25]].map(p => rot(`${p[0]} ${p[1]}`).split(' ').map(Number))

export default function render(icon) {
  const name = (icon && icon.name) || 'taco'
  const Ls = chrome({
    k: fld([{ d: SHELL }]),
    ab: fld([{ d: LETTUCE }]),
  })
  const dots = TOMATO.flatMap(([x, y]) => [
    ['circle', { cx: fx(x), cy: fy(y), r: W(1.45), fill: col('shadow'), class: 'wm-a' }],
    ['circle', { cx: fx(x), cy: fy(y), r: W(1.1), fill: col('accent'), class: 'wm-a' }],
    ['circle', { cx: fx(x - 0.35), cy: fy(y - 0.4), r: W(0.4), fill: col('shine'), 'fill-opacity': 0.9, class: 'wm-a' }],
  ])
  return finish(Ls, name, {}, dots)
}
