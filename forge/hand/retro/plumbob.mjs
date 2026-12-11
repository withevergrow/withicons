// forge/hand/retro/plumbob.mjs — a tall faceted green crystal floating point-down: a taller upper pyramid over a short
// lower one, seen slightly turned, lime lit left facet, mid green faces, deep green shadow facet, slim ridge and
// girdle ink inside the chunky retro outline, a cream glint and the brown print shadow.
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
const HEX = { ...HEX0, 1: '#2FB33A', 2: '#B6F24A', 3: '#0B6B1E' }
export default function render() {
  F.setClip(null)
  const T = [12, 1.6], L = [5.8, 13.6], C = [13.2, 14.8], Rr = [18.2, 13.4], B = [12, 22.4]
  const UL = P([T, L, C]), UR = P([T, C, Rr]), LL = P([L, B, C]), LR = P([C, B, Rr])
  const pt = p => p.join(' ')
  const out = S(`M${pt(T)} L${pt(Rr)} L${pt(B)} L${pt(L)} Z`, K.W)
  const ridge = S(`M${pt(T)} L${pt(C)} L${pt(B)} M${pt(L)} L${pt(C)} L${pt(Rr)}`, 1.3)
  return draw([
    { f: UR, c: 1, w: 0, cls: 'wm-k' },
    { f: LL, c: 1, w: 0, cls: 'wm-k' },
    { f: UL, c: 2, w: 0, cls: 'wm-k' },
    { f: LR, c: 3, w: 0, cls: 'wm-k' },
  ], [{ f: out, cls: 'wm-k' }, { f: ridge, cls: 'wm-k' }], [{ f: S('M11.4 5.8 L10.2 10.6', 1) }])
}
