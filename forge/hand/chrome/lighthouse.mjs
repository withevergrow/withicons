// forge/hand/chrome/lighthouse.mjs — a polished chrome lighthouse: a tall tapering tower banded with two gunmetal
// stripes, a gallery deck, a lantern room with a pink enamel lamp under a pointed roof, and two pink enamel light
// beams fanning out symmetrically either side. The generator drew a stubby cone with stray pink dashes.
// Same placement and paint as the generator (_chrome-core layers/emit); only the geometry is drawn here.
import { parsePath, area } from '../../kernel/geom.mjs'
import * as F from '../../styles/_chrome-field.mjs'
import { layers, emit, col } from '../../styles/_chrome-core.mjs'

// the style's placement: drawing scaled about the centre and lifted for the shadow
const S = 0.88, OX = -0.2, OY = -0.55, M0 = 0.7
const tf = p => [(p[0] - 12) * S + 12 + OX, (p[1] - 12) * S + 12 + OY]
const lines = d => parsePath(d).map(s => ({ pts: s.pts.map(tf), closed: s.closed }))
const rings = d => parsePath(d).map(s => s.pts.map(tf))
const reg = d => F.region(rings(d), M0)
const tube = (d, w) => F.strokes(lines(d), w, M0)
const has = x => x && F.any(x)
const minus = (A, B) => F.subtract(F.copy(A), B)
const grow = (A, e) => F.offset(F.copy(A), -e)
const disc = (cx, cy, r) => `M${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}Z`
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`
const size = n => n.reduce((a, x) => a + (x[0] === 'defs' ? 0 : x[1].d.length + 70), 0)

// the generator's model: a chrome body, a front gunmetal piece on a dark parting seam, gunmetal pieces behind,
// enamel jewels in a moat whose floor is a dark seam
function compose({ K, Af = null, Ab = null, J = null }) {
  const gap = has(Af) ? grow(Af, 0.42) : null, moat = has(J) ? grow(J, 0.55) : null
  const sil = F.copy(K)
  for (const x of [Af, Ab, J]) if (has(x)) F.union(sil, x)
  let cut = gap
  if (moat) cut = cut ? F.union(F.copy(cut), moat) : moat
  const under = F.copy(K)
  if (has(Af)) F.union(under, Af)
  const seam = cut ? F.intersect(F.copy(cut), under) : null
  const round = (x, r) => has(x) ? F.open(F.copy(x), r) : null
  return {
    T: {}, K: round(cut ? minus(K, cut) : K, 0.32), Af: round(moat && has(Af) ? minus(Af, moat) : Af, 0.25),
    Ab: round(moat && has(Ab) ? minus(Ab, moat) : Ab, 0.25), S: round(J, 0.25), sil, txt: null, seam,
  }
}
const smooth = r => r.length < 5 ? r : r.map((p, i) => {
  const a = r[(i - 1 + r.length) % r.length], b = r[(i + 1) % r.length]
  return [(a[0] + 2 * p[0] + b[0]) / 4, (a[1] + 2 * p[1] + b[1]) / 4]
})
// one = the icon moves as one piece (no motion parts): every drawn layer is the body
function paint(name, M, one = false) {
  const Ls = layers(M)
  if (M.seam && !has(M.Af)) {
    // a moat with no front gunmetal piece: lay its dark floor in before the jewels
    const loops = F.contour(F.copy(M.seam)).filter(l => l.length > 2 && Math.abs(area(l)) >= 0.04).map(smooth)
    const i = Ls.list.findIndex(L => L.cls === 'wm-s')
    if (loops.length) Ls.list.splice(i < 0 ? Ls.list.length : i, 0, { loops, fill: col('shadow'), cls: 'wm-k', q: 'body' })
  }
  for (const L of Ls.list) {
    if (L.cls === 'wm-shine' || L.cls === 'wm-shadow') continue
    if (one || !L.cls) L.cls = 'wm-k'
  }
  let out = emit(Ls, name, 0)
  for (let t = 1; t < 3 && size(out) > 9000; t++) out = emit(Ls, name, t)
  return out
}

const TOWER = 'M10 9.5H14L16.25 20.25H7.75Z'
const BASE = 'M5.5 19.75H18.5A1 1 0 0 1 18.5 21.75H5.5A1 1 0 0 1 5.5 19.75Z'
const DECK = 'M8.25 8.25H15.75A0.75 0.75 0 0 1 15.75 9.75H8.25A0.75 0.75 0 0 1 8.25 8.25Z'
const LANTERN = 'M9.5 4H14.5V8.75H9.5Z'
const ROOF = 'M8.75 4.5Q12 0.25 15.25 4.5Z'
const GLASS = 'M10.85 5.1H13.15V7.6H10.85Z'
const BANDS = 'M2 13.25H22V16H2Z'
const BEAMS = 'M8 5.75L1.75 3.5Q1 6.25 1.75 9L8 6.75Z M16 5.75L22.25 3.5Q23 6.25 22.25 9L16 6.75Z'
const LAMP = 'M11.4 5.65H12.6V7.05H11.4Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'lighthouse'
  const tower = reg(TOWER)
  const K = F.copy(tower)
  for (const d of [BASE, DECK, LANTERN, ROOF]) F.union(K, reg(d))
  F.subtract(K, reg(GLASS))
  const Af = F.intersect(reg(BANDS), F.offset(F.copy(tower), 0.1))
  const J = reg(BEAMS)
  F.union(J, reg(LAMP))
  return paint(name, { ...compose({ K, Af, J }), T: { noGlint: true } })
}
