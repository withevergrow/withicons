// forge/hand/retro/shrimp.mjs — a curled shrimp: a fat C-shaped body opening right in bold banded segments (red head,
// orange and mustard shells), a teal tail fan, an ink eye and two antennae sweeping up and back from the head.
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
const pol = (cx, cy, r, a) => [+(cx + r * Math.cos(a * Math.PI / 180)).toFixed(3), +(cy + r * Math.sin(a * Math.PI / 180)).toFixed(3)]
// annular sector from angle a0 to a1 (degrees), inner radius ri0 -> ri1
const sector = (cx, cy, ro, ri0, ri1, a0, a1, n = 24) => {
  const out = [], inn = []
  for (let k = 0; k <= n; k++) {
    const a = a0 + (a1 - a0) * k / n
    out.push(pol(cx, cy, ro, a)); inn.push(pol(cx, cy, ri0 + (ri1 - ri0) * k / n, a))
  }
  return out.concat(inn.reverse())
}
export default function render() {
  F.setClip(null)
  const cx = 10.6, cy = 11.6
  // body runs from the head (top right, -40deg) counter-clockwise round the left to the tail (bottom, 98deg)
  const A = [-40, -108, -166, -220, -262]
  const rIn = a => 3 + (a + 40) / -222 * 1.6
  const seg = (a0, a1) => P(sector(cx, cy, 8.4, rIn(a0), rIn(a1), a0, a1))
  const head = P(sector(cx, cy, 8.4, 3, 3.4, 14, -40).concat([pol(cx, cy, 6, 24)]))
  const s1 = seg(-40, -108), s2 = seg(-108, -166), s3 = seg(-166, -220), s4 = seg(-220, -264)
  const fan = P([[9.2, 16.2], [12.4, 16.6], [17, 17.2], [14.6, 19.8], [16.4, 22.6], [11.6, 21.8], [9.2, 22.8]])
  const body = U(F.copy(head), F.copy(s1), F.copy(s2), F.copy(s3), F.copy(s4))
  const segInk = S(A.slice(1, 4).map(a => `M${pol(cx, cy, rIn(a) - 0.5, a).join(' ')} L${pol(cx, cy, 9, a).join(' ')}`).join(' '), 1.5)
  const ant = S('M17.4 5.2 Q18.4 2 21.6 1.8 M18.8 6.6 Q20.4 5 21.8 5.4', 1.35)
  return draw([
    { f: fan, c: 3 },
    { f: body, c: null },
    { f: head, c: 3, w: 0 },
    { f: s1, c: 2, w: 0 },
    { f: s2, c: 1, w: 0 },
    { f: s3, c: 2, w: 0 },
    { f: s4, c: 1, w: 0 },
  ], [{ f: segInk, at: 1 }, { f: ant }, { f: D(15.8, 7, 0.9) }])
}
