// forge/hand/retro/worm.mjs — a fat earthworm arching along: a thick rounded body in alternating orange and red ring
// segments with slim ink rings, a mustard head raised at the right with an ink eye; replaces a thin squiggle.
import * as F from '../../styles/_retro-field.mjs'
import { loopsD, K } from '../../styles/_retro-core.mjs'
import { parsePath } from '../../kernel/geom.mjs'

// --- retro hand kit: shapes are signed-distance fields; layers stack back to front, each one inked round its own
// edge (hidden behind the layers in front), its colour tucked under the ink, cut in sunset bands; one print shadow
const paint = k => `var(--with-retro-${k}, ${HEX[k]})`
const mv = pts => pts.map(([x, y]) => [x + K.SHIFT, y + K.SHIFT])
const lines = d => parsePath(d).map(s => ({ pts: mv(s.pts), closed: s.closed }))
const R = d => F.region(parsePath(d).map(s => mv(s.pts)), 1.6)          // a filled path (even-odd)
const P = pts => F.region([mv(pts)], 1.6)                               // a filled polygon
const D = (x, y, r) => F.strokes([{ pts: mv([[x, y]]) }], 2 * r, 1.6)   // a disc
const S = (d, w) => F.strokes(lines(d), w, 1.6)                          // a stroked path (as a shape, or as ink)
const U = (...fs) => fs.reduce((a, b) => F.union(a, b))
const I = (a, b) => F.intersect(F.copy(a), b)
const X = (a, b) => F.subtract(F.copy(a), b)
const ring = (cx, cy, rx, ry, rot = 0, n = 72) => Array.from({ length: n }, (_, i) => {
  const t = 2 * Math.PI * i / n, x = rx * Math.cos(t), y = ry * Math.sin(t), c = Math.cos(rot), s = Math.sin(rot)
  return [+(cx + x * c - y * s).toFixed(3), +(cy + x * s + y * c).toFixed(3)]
})
const E = (cx, cy, rx, ry, rot = 0) => P(ring(cx, cy, rx, ry, rot))     // a filled ellipse
const node = (Fd, fill, cls, ink = false) => {
  const d = loopsD(F.trace(Fd, ink ? K.TOL : K.TOL_C, ink ? 0.15 : 0.3), ink ? 2 : 1)
  if (!d) return null
  const a = { d, 'fill-rule': 'evenodd' }
  if (fill) a.fill = fill
  if (cls) a.class = cls
  return ['path', a]
}
// layers: { f, c (role, or roles top to bottom), cut (gap tops between bands), w (ink, 0 = none), cls }
// marks: extra ink { f, cls, at (hidden by the layers after this index) }; shine: cream highlights { f, cls }
function draw(layers, marks = [], shine = []) {
  const ink = new Map()
  const inkOf = k => { if (!ink.has(k || '')) ink.set(k || '', F.field(1.2)); return ink.get(k || '') }
  const hide = (o, i) => { for (let j = i + 1; j < layers.length; j++) F.subtract(o, layers[j].f); return o }
  layers.forEach((L, i) => {
    if (L.w === 0) return
    const w = L.w || K.W
    F.union(inkOf(L.cls), hide(L.f.map(v => Math.abs(v) - w / 2), i))
  })
  for (const m of marks) F.union(inkOf(m.cls), m.at == null ? m.f : hide(m.f, m.at))
  const all = F.field(1.2)
  for (const f of ink.values()) F.union(all, f)
  const under = F.offset(F.copy(all), K.TUCK)
  const sil = F.copy(all)
  for (const L of layers) F.union(sil, L.f)
  F.fillHoles(sil, K.HOLE)
  const out = [node(F.subtract(F.shift(sil, K.OFF, K.OFF, 1.2), F.offset(F.copy(sil), 0.25)), paint('shadow'), 'wm-shadow')]
  layers.forEach((L, i) => {
    if (L.c == null) return
    const v = F.subtract(hide(F.copy(L.f), i), under)
    const cs = [].concat(L.c), cut = L.cut || []
    cs.forEach((c, k) => {
      const y0 = k ? cut[k - 1] + K.GAPS[Math.min(k - 1, 2)] : -1, y1 = k < cs.length - 1 ? cut[k] : 25
      out.push(node(cs.length > 1 ? F.clipBand(F.copy(v), y0 + K.SHIFT, y1 + K.SHIFT) : v, paint(c), L.cls))
    })
  })
  for (const s of shine) out.push(node(F.subtract(F.copy(s.f || s), under), paint('cream'), s.cls || 'wm-shine'))
  for (const [k, f] of ink) out.push(node(f, null, k || null, true))
  return out.filter(Boolean)
}
const HEX0 = { 1: '#F4B53F', 2: '#EF7D2D', 3: '#DE4B3A', 4: '#178A86', shadow: '#6B3323', cream: '#FFF3D9' }
const HEX = HEX0
const bez = (p0, p1, p2, p3, t) => [0, 1].map(k => (1 - t) ** 3 * p0[k] + 3 * (1 - t) ** 2 * t * p1[k] + 3 * (1 - t) * t * t * p2[k] + t ** 3 * p3[k])
export default function render() {
  F.setClip(null)
  const C = [[4.4, 16.2], [6, 10.6], [10.2, 10.4], [12.2, 14.2], [14.2, 18], [18.4, 18.2], [19.8, 12.6]]
  const at = t => t < 0.5 ? bez(C[0], C[1], C[2], C[3], t * 2) : bez(C[3], C[4], C[5], C[6], t * 2 - 1)
  const body = S('M4.4 16.2 C6 10.6 10.2 10.4 12.2 14.2 C14.2 18 18.4 18.2 19.8 12.6', 5)
  const nrm = t => { const a = at(Math.max(t - 0.005, 0)), b = at(Math.min(t + 0.005, 1)), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [-dy / l, dx / l] }
  const tan = t => { const n = nrm(t); return [n[1], -n[0]] }
  const cutAt = (t, push = 0) => {
    const p = at(t), n = nrm(t), d = tan(t)
    return [[p[0] + n[0] * 3.4 + d[0] * push, p[1] + n[1] * 3.4 + d[1] * push], [p[0] - n[0] * 3.4 + d[0] * push, p[1] - n[1] * 3.4 + d[1] * push]]
  }
  const T = [0.2, 0.4, 0.6, 0.76]
  // a strip following the curve from t0 to t1 (pushed out past the round ends)
  const strip = (t0, t1) => {
    const L = [], Rt = []
    for (let k = 0; k <= 12; k++) {
      const t = t0 + (t1 - t0) * k / 12, [a, b] = cutAt(t, t === 0 ? -4 : t === 1 ? 4 : 0)
      L.push(a); Rt.push(b)
    }
    return P(L.concat(Rt.reverse()))
  }
  const ts = [0, ...T, 1]
  const segs = []
  for (let k = 0; k + 1 < ts.length; k++) segs.push(I(body, strip(ts[k], ts[k + 1])))
  const r = 'M' + T.map(t => cutAt(t).map(p => p.map(v => v.toFixed(2)).join(' ')).join(' L')).join(' M')
  const ringInk = I(S(r, 1.3), body)
  const cols = [2, 3, 2, 3, 1]
  return draw([{ f: body, c: null }, ...segs.map((s, k) => ({ f: s, c: cols[k], w: 0 }))],
    [{ f: ringInk }, { f: D(20.2, 12.4, 0.85) }])
}
