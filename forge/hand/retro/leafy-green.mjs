// forge/hand/retro/leafy-green.mjs — a bunch of leafy greens: three ruffled teal leaves fanning up from one bundle of mustard stalks, each with a clean ink midrib; replaces the scalloped blob crossed by a diagonal slash.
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
// a ruffled leaf blade from base (bx, by) along angle a (radians from straight up), length l, half-width w
const leaf = (bx, by, a, l, w) => {
  const L = [], Rr = [], ux = Math.sin(a), uy = -Math.cos(a), px = -uy, py = ux
  for (let i = 0; i <= 40; i++) {
    const s = i / 40, h = w * Math.pow(Math.sin(Math.PI * Math.min(1, s * 0.92 + 0.04)), 0.75) + (s > 0.15 && s < 0.9 ? 0.28 * Math.sin(s * 26) : 0)
    const cx = bx + ux * l * s, cy = by + uy * l * s
    L.push([+(cx - px * h).toFixed(3), +(cy - py * h).toFixed(3)]); Rr.unshift([+(cx + px * h).toFixed(3), +(cy + py * h).toFixed(3)])
  }
  return P([...L, ...Rr])
}
const ray = (bx, by, a, l0, l1) => `M${(bx + Math.sin(a) * l0).toFixed(2)} ${(by - Math.cos(a) * l0).toFixed(2)} L${(bx + Math.sin(a) * l1).toFixed(2)} ${(by - Math.cos(a) * l1).toFixed(2)}`
export default function render() {
  const A = 0.7
  const left = leaf(9.8, 13.4, -A, 10, 3.9), right = leaf(14.2, 13.4, A, 10, 3.9), mid = leaf(12, 12.4, 0, 10.6, 4.1)
  const stalks = R('M8.6 12.6 H15.4 L13.8 20.8 A1.2 1.2 0 0 1 12.6 21.8 H11.4 A1.2 1.2 0 0 1 10.2 20.8 Z')
  return draw([
    { f: left, c: 4, w: 1.1 },
    { f: right, c: 4, w: 1.1 },
    { f: mid, c: 4, w: 1.1 },
    { f: stalks, c: 1, w: 1.3 },
  ], [
    { f: rim(left, right, mid, stalks) },
    { f: S(`${ray(9.8, 13.4, -A, 1.6, 7.8)} ${ray(14.2, 13.4, A, 1.6, 7.8)}`, 1.05), at: 2 },
    { f: S(ray(12, 12.4, 0, 0.6, 8.4), 1.05), at: 3 },
  ])
}
