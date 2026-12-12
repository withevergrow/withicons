// forge/hand/chrome/tickets-plane.mjs — a polished chrome boarding pass: a wide ticket with round side notches and a
// row of punched perforation holes setting off the stub, and one big pink enamel plane flying across the main part.
// The generator laid a small busy plane over a wavy strip, so the plane merged with the notches and the stub was lost.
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

const TICKET = 'M3.5 5H20.5A1.5 1.5 0 0 1 22 6.5V10A2 2 0 0 0 22 14V17.5A1.5 1.5 0 0 1 20.5 19H3.5A1.5 1.5 0 0 1 2 17.5V14A2 2 0 0 0 2 10V6.5A1.5 1.5 0 0 1 3.5 5Z'
const PERF = [7.6, 10.5, 13.5, 16.4]
const PLANE = 'M14.25 12C14.25 11.3 13.6 10.85 12.9 10.85H11.2L8.6 6.75H7L8.4 10.85H6.4L5.3 9.4H4.1L4.75 12L4.1 14.6H5.3L6.4 13.15H8.4L7 17.25H8.6L11.2 13.15H12.9C13.6 13.15 14.25 12.7 14.25 12Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'tickets-plane'
  const K = reg(TICKET)
  F.subtract(K, reg(PERF.map(y => disc(17.5, y, 0.62)).join('')))
  const J = reg(PLANE)
  return paint(name, compose({ K, J }))
}
