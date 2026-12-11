// forge/hand/retro/avatar-unicorn.mjs — a unicorn head in profile facing left: a mustard head with a pointed cream
// horn, a rounded ear, an ink eye and nostril, and a flowing mane banded coral, orange and teal
// with clear gaps; replaces the generated drawing whose horn, mane and head merged into one dark lump.
import * as F from '../../styles/_retro-field.mjs'
import { loopsD, K } from '../../styles/_retro-core.mjs'
import { parsePath } from '../../kernel/geom.mjs'

// --- retro hand kit: shapes are signed-distance fields; layers stack back to front, each one inked round its own
// edge (hidden behind the layers in front), its colour tucked under the ink, cut in sunset bands; one print shadow
const HEX = { 1: '#F4B53F', 2: '#EF7D2D', 3: '#DE4B3A', 4: '#178A86', shadow: '#6B3323', shine: '#FFF3D9', letter: '#2A160E' }
const paint = k => `var(--with-retro-${k}, ${HEX[k]})`
const mv = pts => pts.map(([x, y]) => [x + K.SHIFT, y + K.SHIFT])
const lines = d => parsePath(d).map(s => ({ pts: mv(s.pts), closed: s.closed }))
const R = (d, m = 1.6) => F.region(parsePath(d).map(s => mv(s.pts)), m) // a filled path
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
      const y0 = k ? cut[k - 1] + K.GAPS[k - 1] : -1, y1 = k < cs.length - 1 ? cut[k] : 25
      out.push(node(cs.length > 1 ? F.clipBand(F.copy(v), y0 + K.SHIFT, y1 + K.SHIFT) : v, paint(c), L.cls))
    })
  })
  for (const s of shine) out.push(node(F.subtract(s, under), paint('shine'), 'wm-shine'))
  for (const [k, f] of ink) out.push(node(f, null, k || null, true))
  return out.filter(Boolean)
}

const flip = d => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => `${+(24 - x).toFixed(2)} ${y}`)
const fp = pts => pts.map(([x, y]) => [24 - x, y])
export default function render() {
  const head = R(flip('M9.4 21.6 C9 17.6 9.4 13.6 10.8 11 C12 8.8 13.8 7.8 15.8 8 C17.8 8.2 19.4 10 20.8 12.6 C21.6 14.4 21.2 16.4 19.4 16.8 C17.8 17.2 16.6 16.4 15.8 15.6 C15 17.4 15 19.6 15.6 21.6 Z'))
  const horn = P(fp([[13.2, 8.6], [18.6, 9.8], [19.8, 1.2]]))
  const ear = R(flip('M12 9.6 C11.2 7.4 11.6 5.2 13 4 C14.4 5.4 14.8 7.4 14.2 9 Z'))
  const lock = d => R(flip(d))
  return draw([
    { f: lock('M14.6 8.4 C9.6 4.4 3.2 7 2.4 12.8 C2 16.2 2.6 19.2 3.4 21.6 H10 C9.4 17.6 9.4 13.6 10.8 11 C11.8 9.4 13 8.6 14.6 8.4 Z'), c: [3, 2, 4], cut: [10.2, 15] },
    { f: ear, c: 1, w: 2 },
    { f: head, c: 1 },
    { f: horn, c: 'shine', w: 1.7, cls: 'wm-a' },
  ], [
    { f: D(24 - 17, 11.8, 1.1) },
    { f: D(24 - 19.8, 14.6, 0.6) },
  ])
}
