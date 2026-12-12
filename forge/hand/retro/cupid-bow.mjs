// forge/hand/retro/cupid-bow.mjs — Cupid's bow and arrow: a mustard recurve bow with a thin string, crossed by one
// straight arrow with red fletching and a red heart tip; replaces the generated drawing that tangled into a rake.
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

function heart(tx, ty, a, s) {
  // a heart whose point is at (tx, ty), pointing along angle a
  const n = 72, raw = []
  for (let i = 0; i < n; i++) {
    const t = 2 * Math.PI * i / n
    raw.push([16 * Math.sin(t) ** 3, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))])
  }
  // local point is (0, 17) pointing +y; rotate +y onto a
  const r = a - Math.PI / 2, c = Math.cos(r), sn = Math.sin(r)
  return raw.map(([x, y]) => { y -= 17; return [+(tx + s * (x * c - y * sn)).toFixed(3), +(ty + s * (x * sn + y * c)).toFixed(3)] })
}
export default function render() {
  const BOW = 'M4.6 8.4 C9.4 5 15 5.4 16 7.2 C17.8 8.4 18.8 14.6 15.6 19.4 C16.2 14.8 14.8 10.6 13 9.6 C11.4 8.4 7.8 8 4.6 8.4 Z'
  // the fletching: one vane each side of the shaft near its tail, swept back
  const u = [Math.SQRT1_2, -Math.SQRT1_2], n = [Math.SQRT1_2, Math.SQRT1_2], o = [4.4, 19.6]
  const at = (s, t) => [+(o[0] + u[0] * s + n[0] * t).toFixed(3), +(o[1] + u[1] * s + n[1] * t).toFixed(3)]
  const vane = k => P([at(0.6, 0), at(3.8, 0), at(2.2, 2.6 * k), at(-0.6, 2.6 * k)])
  return draw([
    { f: S('M4.8 8.4 L15.6 19.2', 0.01), w: 1.2 },
    { f: R(BOW), c: 1, w: 2.1 },
    { f: S('M4.4 19.6 L15.2 8.8', 0.01), w: 2.1, cls: 'wm-a' },
    { f: vane(1), c: 3, w: 1.7, cls: 'wm-a' },
    { f: vane(-1), c: 3, w: 1.7, cls: 'wm-a' },
    { f: P(heart(21.6, 2.4, -Math.PI / 4, 0.24)), c: 3, w: 2.1, cls: 'wm-a' },
  ])
}
