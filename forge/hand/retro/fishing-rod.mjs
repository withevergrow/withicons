// forge/hand/retro/fishing-rod.mjs — a slim tapered rod rising from bottom-left with an orange cork grip, a big teal reel with a mustard hub, and a line dropping from the tip past a coral bobber to a clear J hook; replaces the heavy flag-like triangle.
import * as F from '../../styles/_retro-field.mjs'
import { loopsD, K } from '../../styles/_retro-core.mjs'
import { parsePath } from '../../kernel/geom.mjs'

// --- retro hand kit: shapes are signed-distance fields; layers stack back to front, each one inked round its own
// edge (hidden behind the layers in front), its colour tucked under the ink, cut in sunset bands; one print shadow
const HEX = { 1: '#F4B53F', 2: '#EF7D2D', 3: '#DE4B3A', 4: '#178A86', shadow: '#6B3323', cream: '#FFF3D9' }
const paint = k => `var(--with-retro-${k}, ${HEX[k]})`
const mv = pts => pts.map(([x, y]) => [x + K.SHIFT, y + K.SHIFT])
const lines = d => parsePath(d).map(s => ({ pts: mv(s.pts), closed: s.closed }))
const R = d => F.region(parsePath(d).map(s => mv(s.pts)), 1.6)        // a filled path
const P = pts => F.region([mv(pts)], 1.6)                               // a filled polygon
const D = (x, y, r) => F.strokes([{ pts: mv([[x, y]]) }], 2 * r, 1.6)   // a disc
const S = (d, w) => F.strokes(lines(d), w, 1.6)                          // a stroked path (as a shape, or as ink)
const U = (...fs) => fs.reduce((a, b) => F.union(a, b))
const ell = (cx, cy, rx, ry, rot = 0, n = 72) => Array.from({ length: n }, (_, i) => {
  const t = 2 * Math.PI * i / n, x = rx * Math.cos(t), y = ry * Math.sin(t), c = Math.cos(rot), s = Math.sin(rot)
  return [+(cx + x * c - y * s).toFixed(3), +(cy + x * s + y * c).toFixed(3)]
})
const node = (Fd, fill, cls, ink = false) => {
  const d = loopsD(F.trace(Fd, ink ? K.TOL : K.TOL_C, ink ? 0.15 : 0.3), ink ? 2 : 1)
  if (!d) return null
  const a = { d, 'fill-rule': 'evenodd' }
  if (fill) a.fill = fill
  if (cls) a.class = cls
  return ['path', a]
}
// layers: { f, c (role, or roles top to bottom), cut (gap tops between bands), w (ink, 0 = none), cls }
// marks: extra ink { f, cls, at (hidden by the layers after this index) }; shine: cream highlight fields
function draw(layers, marks = [], shine = []) {
  F.setClip(null)
  const ink = new Map()
  const inkOf = k => { if (!ink.has(k || '')) ink.set(k || '', F.field(1.2)); return ink.get(k || '') }
  const hide = (o, i) => { for (let j = i + 1; j < layers.length; j++) F.subtract(o, layers[j].f); return o }
  layers.forEach((L, i) => {
    if (L.w === 0) return
    const w = L.w || K.W
    F.union(inkOf(L.cls), hide(L.f.map(v => Math.abs(v) - w / 2), i))
  })
  for (const m of marks) F.union(inkOf(m.cls), m.at == null ? m.f : hide(F.copy(m.f), m.at))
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
      if (c == null) return
      const y0 = k ? cut[k - 1] + K.GAPS[k - 1] : -1, y1 = k < cs.length - 1 ? cut[k] : 25
      out.push(node(cs.length > 1 ? F.clipBand(F.copy(v), y0 + K.SHIFT, y1 + K.SHIFT) : v, paint(c), L.cls))
    })
  })
  for (const s of shine) out.push(node(F.subtract(s, under), paint('cream'), 'wm-shine'))
  for (const [k, f] of ink) out.push(node(f, null, k || null, true))
  return out.filter(Boolean)
}
// the bold outline of a silhouette, re-distanced so the seams between abutting layers stay thin
const rim = (...fs) => {
  const u = F.offset(U(...fs.map(F.copy)), -0.12)
  return F.offset(F.redistance(u, F.contour(F.copy(u)), 1.6), 0.12).map(v => Math.abs(v) - K.W / 2)
}
// a convex polygon / quad from points, and points rotated about a centre (geometry baked, no transform)
const rot = (pts, a, cx = 12, cy = 12) => { const c = Math.cos(a), s = Math.sin(a); return pts.map(([x, y]) => [+(cx + (x - cx) * c - (y - cy) * s).toFixed(3), +(cy + (x - cx) * s + (y - cy) * c).toFixed(3)]) }
export default function render() {
  const rod = P([[2.9, 20.1], [4.3, 21.4], [18.9, 3.6], [18.1, 3.1]])
  const grip = S('M4 20.2 L7.4 16.6', 3.6)
  const reel = D(10.6, 18.6, 2.9)
  const hub = D(10.6, 18.6, 1.1)
  const bob = D(18.6, 10.6, 2.1)
  return draw([
    { f: grip, c: 2, w: 1.5 },
    { f: reel, c: 4, w: 1.5 },
    { f: hub, c: 1, w: 1.1 },
    { f: bob, c: [3, 1], cut: [10.3], w: 1.3, cls: 'wm-a' },
  ], [
    { f: rod, at: 0 },
    { f: S('M18.6 3.4 V20 A1.9 1.9 0 0 1 14.8 20 V18.8', 1.25), cls: 'wm-a', at: 2 },
    { f: S('M14.8 18.8 L16.1 19.7', 1.25), cls: 'wm-a' },
  ])
}
