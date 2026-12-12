// forge/hand/chrome/ferris-wheel.mjs — a polished chrome ferris wheel: a slim gunmetal rim with six spokes and six
// round gondolas riding on it, turning about a hub held up by a chrome A-frame on a base bar. The generator painted
// a muddy disc with stubby spokes and no gondolas, so it read as a fan or a turbine.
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

const C = [12, 9.25], R = 6.5
const FRAME = 'M12 9.25L6.75 20.5M12 9.25L17.25 20.5M4.25 21H19.75'
const pt = (a, r) => [+(C[0] + r * Math.cos(a)).toFixed(2), +(C[1] + r * Math.sin(a)).toFixed(2)]
const ANG = [0, 1, 2, 3, 4, 5, 6, 7].map(k => k * Math.PI / 4)

export default function render(icon) {
  const name = (icon && icon.name) || 'ferris-wheel'
  // the wheel turns (the A part): chrome rim, spokes and gondolas
  const spokes = ANG.map(a => { const p = pt(a, R); return `M${C[0]} ${C[1]}L${p[0]} ${p[1]}` }).join('')
  const wheel = tube(disc(C[0], C[1], R), 1.3)
  F.union(wheel, tube(spokes, 0.95))
  F.union(wheel, reg(ANG.map(a => { const p = pt(a, R); return disc(p[0], p[1], 1.55) }).join('')))
  F.union(wheel, reg(disc(C[0], C[1], 1.7)))
  // the A-frame stands behind it, in gunmetal
  const frame = minus(tube(FRAME, 1.9), grow(wheel, 0.35))
  const Ls = { T: {}, K: F.open(wheel, 0.25), Af: null, Ab: F.open(frame, 0.25), S: null, sil: F.union(F.copy(wheel), frame), txt: null, seam: null }
  const out = paint(name, Ls)
  // the generator tags the front piece wm-k; here the wheel is the moving part and the frame the body
  return out.map(n => n[0] === 'path' && (n[1].class === 'wm-k' || n[1].class === 'wm-a') ? [n[0], { ...n[1], class: n[1].class === 'wm-k' ? 'wm-a' : 'wm-k' }] : n)
}
