// forge/hand/chrome/watermelon.mjs — a chrome watermelon slice: a half-moon tipped up to the right whose curved edge is a
// thick polished chrome rind, the cut face a big hot-pink enamel flesh set in the rind's bright bevel, with five dark
// teardrop seeds printed on the flesh pointing to the centre. The generated drawing (wavy rind, pale seeds) read as
// a mouth with teeth. The flesh and seeds are the twinkling part (wm-s). Chrome model and paint from _chrome-core.mjs.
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

// drawn level, then tipped 12 degrees about (12, 12)
const A = -12 * Math.PI / 180, CA = Math.cos(A), SA = Math.sin(A)
const rp = (x, y) => { const dx = x - 12, dy = y - 12; return [r2(12 + dx * CA - dy * SA), r2(12 + dx * SA + dy * CA)] }
const rot = d => d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (_, x, y) => rp(+x, +y).join(' '))
const SLICE = rot('M1.75 8L22.25 8C22.25 14.5 17.75 19.75 12 19.75C6.25 19.75 1.75 14.5 1.75 8Z')
const FLESH = rot('M4.75 8L19.25 8C19.25 12.75 16 16.75 12 16.75C8 16.75 4.75 12.75 4.75 8Z')
// seeds: [x, y] on the level drawing, each pointing at the slice's centre (12, 8)
const SEEDS = [[8, 10.5], [12, 10.25], [16, 10.5], [10, 13.75], [14, 13.75]]
function seed([x, y]) {
  const ux0 = x - 12, uy0 = y - 7, L = Math.hypot(ux0, uy0), ux = ux0 / L, uy = uy0 / L
  const tip = [x - ux * 0.9, y - uy * 0.9], b = [x + ux * 0.45, y + uy * 0.45], nx = -uy * 0.55, ny = ux * 0.55
  const p = (q) => rp(q[0], q[1]).map(v => `${v}`).join(' ')
  const q = (a, c) => rp(a, c)
  const [tx, ty] = q(...tip), [l1x, l1y] = q(b[0] + nx - ux * 0.4, b[1] + ny - uy * 0.4), [l2x, l2y] = q(b[0] + nx + ux * 0.35, b[1] + ny + uy * 0.35)
  const [r1x, r1y] = q(b[0] - nx + ux * 0.35, b[1] - ny + uy * 0.35), [r2x, r2y] = q(b[0] - nx - ux * 0.4, b[1] - ny - uy * 0.4)
  void p
  return `M${fx(tx)} ${fy(ty)}C${fx(l1x)} ${fy(l1y)} ${fx(l2x)} ${fy(l2y)} ${fx((l2x + r1x) / 2)} ${fy((l2y + r1y) / 2)}` +
    `C${fx(r1x)} ${fy(r1y)} ${fx(r2x)} ${fy(r2y)} ${fx(tx)} ${fy(ty)}Z`
}

export default function render(icon) {
  const name = (icon && icon.name) || 'watermelon'
  const Ls = chrome({ k: fld([{ d: SLICE }]), s: fld([{ d: FLESH }], MS) })
  return finish(Ls, name, {}, [['path', { d: SEEDS.map(seed).join(''), fill: col('ink'), class: 'wm-s' }]])
}
