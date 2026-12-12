// forge/hand/retro/toran.mjs — a festive door toran: a red rail with a fringe of five hanging flaps side by side, pointed teal mango leaves alternating with round-ended orange marigold drops, the middle leaf longest; replaces the generated three-leaf drawing that read as a claw.
import * as F from '../../styles/_retro-field.mjs'
import { loopsD, K } from '../../styles/_retro-core.mjs'
import { parsePath } from '../../kernel/geom.mjs'

// --- retro hand kit: shapes are signed-distance fields; layers stack back to front, each one inked round its own
// edge (hidden behind the layers in front), its colour tucked under the ink, cut in sunset bands; one print shadow
const HEX = { 1: '#F4B53F', 2: '#EF7D2D', 3: '#DE4B3A', 4: '#178A86', shadow: '#6B3323', shine: '#FFF3D9' }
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
  for (const s of shine) out.push(node(F.subtract(s, under), paint('shine'), 'wm-shine'))
  for (const [k, f] of ink) out.push(node(f, null, k || null, true))
  return out.filter(Boolean)
}
// the bold outline of a silhouette, re-distanced so the seams between abutting layers stay thin
const rim = (...fs) => {
  const u = F.offset(U(...fs.map(F.copy)), -0.12)
  return F.offset(F.redistance(u, F.contour(F.copy(u)), 1.6), 0.12).map(v => Math.abs(v) - K.W / 2)
}

export default function render() {
  const leaf = (x0, x1, y1) => R(`M${x0} 5 H${x1} V${y1 - 4.4} C${x1} ${y1 - 2.4} ${(x0 + x1) / 2 + 0.6} ${y1 - 0.8} ${(x0 + x1) / 2} ${y1} C${(x0 + x1) / 2 - 0.6} ${y1 - 0.8} ${x0} ${y1 - 2.4} ${x0} ${y1 - 4.4} Z`)
  const drop = (x0, x1, y1) => R(`M${x0} 5 H${x1} V${y1 - (x1 - x0) / 2} A${(x1 - x0) / 2} ${(x1 - x0) / 2} 0 0 1 ${x0} ${y1 - (x1 - x0) / 2} Z`)
  const rail = R('M3.2 1.8 H20.8 A1.9 1.9 0 0 1 20.8 5.6 H3.2 A1.9 1.9 0 0 1 3.2 1.8 Z')
  const f1 = leaf(2.4, 6.4, 17), f2 = drop(6.4, 10.2, 14.4), f3 = leaf(10.2, 13.8, 20.6), f4 = drop(13.8, 17.6, 14.4), f5 = leaf(17.6, 21.6, 17)
  return draw([
    { f: f1, c: 4, cls: 'wm-a', w: 1.2 },
    { f: f2, c: 2, cls: 'wm-a', w: 1.2 },
    { f: f3, c: 4, w: 1.2 },
    { f: f4, c: 2, cls: 'wm-a', w: 1.2 },
    { f: f5, c: 4, cls: 'wm-a', w: 1.2 },
    { f: rail, c: 3, w: 1.2 },
  ], [
    { f: rim(f1, f2, f3, f4, f5, rail) },
  ])
}
