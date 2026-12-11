// forge/hand/retro/peacock-feather.mjs — a peacock feather: a teal teardrop vane with a big concentric eye (mustard,
// orange, dark centre) and a straight quill with a pair of side barbs; replaces the generated drawing whose tiny eye
// and curled stem read as a snail.
import * as F from '../../styles/_retro-field.mjs'
import { loopsD, K } from '../../styles/_retro-core.mjs'
import { parsePath } from '../../kernel/geom.mjs'

// --- retro hand kit: shapes are signed-distance fields; layers stack back to front, each one inked round its own
// edge (hidden behind the layers in front), its colour tucked under the ink, cut in sunset bands; one print shadow
const HEX = { 1: '#F4B53F', 2: '#EF7D2D', 3: '#DE4B3A', 4: '#178A86', shadow: '#6B3323', shine: '#FFF3D9', cream: '#FFF3D9', letter: '#2A160E' }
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
const E = (cx, cy, rx, ry, rot = 0) => P(ell(cx, cy, rx, ry, rot))     // a filled ellipse

export default function render() {
  const T = [6.6, 17.4], H = [20.2, 3.8], L = Math.hypot(H[0] - T[0], H[1] - T[1])
  const ux = (H[0] - T[0]) / L, uy = (H[1] - T[1]) / L, Rw = 7.8
  const vane = Array.from({ length: 96 }, (_, i) => {
    const t = 2 * Math.PI * i / 96, a = L * (1 - Math.cos(t)) / 2, b = Rw * Math.sin(t) * Math.sin(t / 2)
    return [+(T[0] + ux * a - uy * b).toFixed(3), +(T[1] + uy * a + ux * b).toFixed(3)]
  })
  const ex = T[0] + ux * L * 0.667, ey = T[1] + uy * L * 0.667
  return draw([
    { f: P(vane), c: 4 },
    { f: D(ex, ey, 4), c: 1, w: 1.6, cls: 'wm-a' },
    { f: D(ex, ey, 2.4), c: 2, w: 1.2, cls: 'wm-a' },
    { f: D(ex + 0.2, ey + 0.2, 1.1), c: 'letter', w: 0, cls: 'wm-a' },
  ], [
    { f: S('M2.4 21.6 L7.4 16.6', 1.8) },
    { f: S('M7.4 16.6 L10.9 13.1', 1.1), at: 0 },
    { f: S('M4.4 19.6 L2.6 18.6 M4.4 19.6 L5.4 21.4', 1.2) },
  ], [S('M12.2 6.4 Q14 4.6 16.6 4.2', 0.7)])
}
