// forge/hand/retro/mistletoe.mjs — a mistletoe sprig: a red ribbon bow on top, two symmetric pairs of long teal leaves
// fanning out below with a thin midrib each, and three separate golden berries with a glint at their heart; replaces the generated
// drawing whose berries, leaves and a black bow tangled into a bug-like knot.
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
const D = (x, y, r) => F.strokes([{ pts: mv([[x, y]]) }], 2 * r, 1.6)   // a disc
const S = (d, w) => F.strokes(lines(d), w, 1.6)                          // a stroked path (as a shape, or as ink)
const P = pts => F.region([mv(pts)], 1.6)                               // a filled polygon
const ell = (cx, cy, rx, ry, rot = 0, n = 72) => Array.from({ length: n }, (_, i) => {
  const t = 2 * Math.PI * i / n, x = rx * Math.cos(t), y = ry * Math.sin(t), c = Math.cos(rot), s = Math.sin(rot)
  return [+(cx + x * c - y * s).toFixed(3), +(cy + x * s + y * c).toFixed(3)]
})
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
// marks: extra ink { f, cls, at (hidden by the layers after this index) }; shine: cream highlight fields;
// over: colour painted on top of the ink { f, c, cls }
function draw(layers, marks = [], shine = [], over = []) {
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
  for (const o of over) out.push(node(o.f, paint(o.c), o.cls))
  return out.filter(Boolean)
}

function leaf(bx, by, a, len, wd) {
  const c = Math.cos(a), s = Math.sin(a), n = 24, pts = []
  for (let i = 0; i <= n; i++) { const t = i / n; pts.push([t * len, wd / 2 * Math.sin(Math.PI * t) ** 0.75]) }
  for (let i = n - 1; i > 0; i--) { const t = i / n; pts.push([t * len, -wd / 2 * Math.sin(Math.PI * t) ** 0.75]) }
  return pts.map(([t, w]) => [bx + c * t - s * w, by + s * t + c * w])
}
export default function render() {
  const d = Math.PI / 180, bx = 12, by = 12
  const spec = [[196, 10], [114, 9.4], [-16, 10], [66, 9.4]]
  const LV = spec.map(([a, l]) => P(leaf(bx, by, a * d, l, 5.4)))
  const BOW = U(R('M12 4.6 C9.6 1.4 4.8 1.2 4.8 3.8 C4.8 6.4 9.4 6.6 12 4.6 Z'), R('M12 4.6 C14.4 1.4 19.2 1.2 19.2 3.8 C19.2 6.4 14.6 6.6 12 4.6 Z'))
  return draw([
    { f: S('M12 5 V10', 0.01), w: 1.8 },
    ...LV.map(f => ({ f, c: 4, w: 2.0 })),
    { f: BOW, c: 3, w: 2.0, cls: 'wm-deco' },
    { f: D(12, 4.7, 1.3), c: 3, w: 1.8, cls: 'wm-deco' },
    { f: D(10.1, 11.8, 1.85), c: 1, w: 1.9, cls: 'wm-s' },
    { f: D(13.9, 11.8, 1.85), c: 1, w: 1.9, cls: 'wm-s' },
    { f: D(12, 15, 1.85), c: 1, w: 1.9, cls: 'wm-s' },
  ], [], [D(9.5, 11.2, 0.5), D(13.3, 11.2, 0.5), D(11.4, 14.4, 0.5)])
}
