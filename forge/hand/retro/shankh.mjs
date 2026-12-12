// forge/hand/retro/shankh.mjs — a shankh seen like a horn: a cone of sunset-banded whorls from a pointed spiral tip,
// opening into a big coral mouth with a curled lip; replaces the generated blob with a dark lump on its right.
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

export default function render() {
  const BODY = 'M1.8 13.2 C3.6 11.4 5 10.2 6.2 9.4 L6.6 7.4 L8.2 8.4 C9 7.8 10.2 7.2 11.2 6.8 L11.8 4.6 L13.2 6.2 C14.2 5.9 15.2 5.7 16.2 5.6 L18.6 18 C11.8 18.6 5.2 16.2 1.8 13.2 Z'
  const body = R(BODY)
  const left = d => F.intersect(F.copy(body), R(d))
  const RIB1 = 'C7.4 10.4 7.6 13.4 6.6 16.4', RIB2 = 'C12.6 8.6 12.8 13 11.6 17.6'
  return draw([
    { f: body, c: 1, cls: 'wm-a' },
    { f: left(`M0 0 H6 V8.6 ${RIB1} V24 H0 Z`), c: 3, w: 0, cls: 'wm-a' },
    { f: F.subtract(left(`M0 0 H11.2 V6.4 ${RIB2} V24 H0 Z`), left(`M0 0 H6 V8.6 ${RIB1} V24 H0 Z`)), c: 2, w: 0, cls: 'wm-a' },
    { f: P(ell(18.4, 11.8, 3.6, 6.4, -0.12)), c: 3 },
  ], [
    { f: S(`M6 8.6 ${RIB1} M11.2 6.4 ${RIB2}`, 1.4), at: 2, cls: 'wm-a' },
    { f: S('M19.6 8.2 C17.6 9.4 17.2 12.4 18.4 14.6 C19.2 15.8 20.4 15.4 20.2 14.2', 1.3) },
  ], [S('M13.8 8 C14.6 7.7 15.4 7.5 16.2 7.4', 0.9)])
}
