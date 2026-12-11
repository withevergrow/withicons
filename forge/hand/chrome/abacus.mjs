// forge/hand/chrome/abacus.mjs — a chrome abacus: a polished rounded frame on two little feet, three slim gunmetal rods
// across it and round beads threaded on them, counted into two groups: chrome beads pushed to the left and hot-pink
// enamel beads to the right, so the gap between the groups reads at 16px. The generated drawing showed wavy bands
// (a grille or bacon). The whole abacus moves as one (wm-k). Chrome model and paint from _chrome-core.mjs.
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

const ell = (x, y, rx, ry) => `M${x - rx} ${y}C${x - rx} ${r2(y - ry * 0.55)} ${r2(x - rx * 0.55)} ${y - ry} ${x} ${y - ry}C${r2(x + rx * 0.55)} ${y - ry} ${x + rx} ${r2(y - ry * 0.55)} ${x + rx} ${y}` +
  `C${x + rx} ${r2(y + ry * 0.55)} ${r2(x + rx * 0.55)} ${y + ry} ${x} ${y + ry}C${r2(x - rx * 0.55)} ${y + ry} ${x - rx} ${r2(y + ry * 0.55)} ${x - rx} ${y}Z`
const FRAME = 'M5 3H19A2 2 0 0 1 21 5V18.5A2 2 0 0 1 19 20.5H5A2 2 0 0 1 3 18.5V5A2 2 0 0 1 5 3Z'
const FEET = 'M5 20.5V21.75M19 20.5V21.75'
const ROWS = [7.5, 12, 16.5]
const RODS = ROWS.map(y => `M3 ${y}H21`).join('')
// beads per row: [left group x], [right group x]
const LEFT = [[6.25, 9.25], [6.25], [6.25, 9.25, 12.25]]
const RIGHT = [[14.75, 17.75], [11.75, 14.75, 17.75], [17.75]]
const BX = 1.35, BY = 1.75

export default function render(icon) {
  const name = (icon && icon.name) || 'abacus'
  const Ls = chrome({
    k: fld([{ d: FRAME, w: 2.3 }, { d: FEET, w: 2.3 }, ...LEFT.flatMap((xs, i) => xs.map(x => ({ d: ell(x, ROWS[i], BX, BY) })))]),
    ab: fld([{ d: RODS, w: 0.9 }]),
    s: fld(RIGHT.flatMap((xs, i) => xs.map(x => ({ d: ell(x, ROWS[i], BX - 0.1, BY - 0.1) }))), MS),
  })
  // each bead gets its own enamel ramp (one ramp over all of them washed the top row white)
  const box = l => [Math.min(...l.map(p => p[0])), Math.min(...l.map(p => p[1])), Math.max(...l.map(p => p[0])), Math.max(...l.map(p => p[1]))]
  Ls.list = Ls.list.flatMap(L => Array.isArray(L.fill) && L.fill[0] === 'enamel' ? L.loops.map(l => ({ ...L, loops: [l], fill: ['enamel', box(l)] })) : [L])
  return finish(Ls, name, { 'wm-a': 'wm-k', 'wm-s': 'wm-k' })
}
