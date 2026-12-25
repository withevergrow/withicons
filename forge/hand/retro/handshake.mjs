// forge/hand/retro/handshake.mjs — a friendly 70s handshake: a coral hand from the right folds four rounded fingers over
// a mustard hand from the left, whose thumb lies across the top; teal cuffs. Thin inner ink and a bold rim keep the colour
// dominant where the generated drawing closed up into solid black.
import * as F from '../../styles/_retro-field.mjs'
import { loopsD, K } from '../../styles/_retro-core.mjs'
import { parsePath } from '../../kernel/geom.mjs'

// --- retro hand kit: shapes are signed-distance fields; layers stack back to front, each one inked round its own
// edge (hidden behind the layers in front), its colour tucked under the ink, cut in sunset bands; one print shadow
const HEX = { 1: '#F4B53F', 2: '#EF7D2D', 3: '#DE4B3A', 4: '#178A86', shadow: '#6B3323', cream: '#FFF3D9' }
const paint = k => `var(--with-retro-${k}, ${HEX[k]})`
const Z = 0.9 // the drawing's scale about its centre: room for the bold rim and the print shadow
const mv = pts => pts.map(([x, y]) => [(x - 12) * Z + 12 + K.SHIFT, (y - 12.4) * Z + 12 + K.SHIFT])
const lines = d => parsePath(d).map(s => ({ pts: mv(s.pts), closed: s.closed }))
const R = d => F.region(parsePath(d).map(s => mv(s.pts)), 1.6)        // a filled path
const P = pts => F.region([mv(pts)], 1.6)                               // a filled polygon
const S = (d, w) => F.strokes(lines(d), w, 1.6)                          // a stroked path (as a shape, or as ink)
const U = (...fs) => fs.reduce((a, b) => F.union(a, b))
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
  return F.offset(F.redistance(u, F.contour(F.copy(u)), 1.6), 0.12).map(v => Math.abs(v - 0.2) - 0.8)
}
const PALM = 'M5 8 L12 8 L12 16 L7.6 15.6 L3.8 13.2 Z'
const THUMB = 'M5.6 6.8 L9.4 6.9 C11.6 7.2 13.7 8.1 15.5 9.2 C16.7 10 16.5 11.9 14.9 12.2 C13.2 12.3 11.6 11.3 10.2 11.4 C9.2 11.5 8.4 12.6 7 13.2 L3.6 12.6 Z'
const RIGHT = 'M18.2 6.8 C16.4 7.1 14.6 6 12.7 6.3 C11 6.6 9.8 7.6 8.8 9.4 L13.8 17 C15.6 17.4 17.8 16 20.2 13.2 Z'
export default function render() {
  const w = 0.95, sun = { c: [2, 3], cut: [13.2], w }
  const L = [
    { f: R(PALM), c: 1, w },
    { f: S('M17 15.6 L15.2 17.6', 3.2), c: 1, w },
    { f: R(RIGHT), ...sun },
    { f: S('M14.8 14.8 L13 19.1', 3), ...sun },
    { f: S('M13 13 L10.4 17.9', 3), ...sun },
    { f: S('M11.4 11.4 L8.2 16', 3), ...sun },
    { f: S('M9.8 10.2 L6.5 13.9', 2.7), ...sun },
    { f: R(THUMB), c: 1, w },
    { f: R('M3.9 4.5 L7.2 6.3 L4 14.4 L0.8 12.7 Z'), c: 4, w: 1.2 },
    { f: R('M20.1 4.5 L16.8 6.3 L20 14.4 L23.2 12.7 Z'), c: 4, w: 1.2 },
  ]
  return draw(L, [{ f: rim(...L.map(l => l.f)), at: L.length }])
}
