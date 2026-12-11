// forge/hand/retro/lasso.mjs — a cowboy lasso: a wide coiled rope loop in sunset bands with rope hatching, an orange
// honda knot at its lower left and a rope tail trailing down; replaces the generated loop-with-arrow that read as a
// mouse selection tool.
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
  const cx = 12, cy = 8, rx = 8.2, ry = 4.7
  const loop = F.strokes([{ pts: mv(ell(cx, cy, rx, ry)), closed: true }], 3.8, 1.6)
  const at = t => [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]
  const hatch = [-2.5, -1.6, -0.75, 0.1, 0.9].map(t => {
    const [x, y] = at(t), nx = Math.cos(t) / rx, ny = Math.sin(t) / ry, n = Math.hypot(nx, ny)
    const ux = nx / n, uy = ny / n, tx = -uy, ty = ux
    return `M${(x - ux * 1 + tx * 0.5).toFixed(2)} ${(y - uy * 1 + ty * 0.5).toFixed(2)} L${(x + ux * 1 - tx * 0.5).toFixed(2)} ${(y + uy * 1 - ty * 0.5).toFixed(2)}`
  }).join(' ')
  const tail = S('M7.6 12.6 C6.8 15.4 9.4 16.6 11 18.2 C12.2 19.4 12 20.8 11 21.8', 3.4)
  return draw([
    { f: tail, c: 1, w: 1.7 },
    { f: loop, c: [1, 2], cut: [7.4], w: 1.7 },
    { f: E(7.4, 12.2, 2.3, 1.7, -0.5), c: 2, w: 1.7 },
  ], [
    { f: S(hatch, 0.8), at: 1 },
    { f: S('M9.8 18.4 L11.6 17.4', 0.8), at: 0 },
  ], [S('M8.2 4.8 Q10 4.1 12 4', 0.7)])
}
