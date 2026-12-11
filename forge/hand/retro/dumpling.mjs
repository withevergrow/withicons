// forge/hand/retro/dumpling.mjs — a crescent dumpling (gyoza): a plump half-moon whose curved top edge is scalloped by
// five pinched pleats with four neat ink folds, a smooth inner curve below, mustard over an orange seared band;
// replaces the generated dome whose bold black pleat marks read as a bread loaf or clam.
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
  const d = Math.PI / 180, a0 = 195 * d, a1 = 345 * d, n = 120
  const oc = [12, 19], R0 = 10, ic = [12, 40], R1 = 22
  const out = [], inn = [], folds = []
  for (let i = 0; i <= n; i++) {
    const s = i / n, t = a0 + (a1 - a0) * s, r = R0 + 0.7 * Math.abs(Math.sin(5 * Math.PI * s)) ** 0.7
    out.push([oc[0] + r * Math.cos(t), oc[1] + r * Math.sin(t)])
  }
  // inner (lower) edge: a shallower arc between the two tips
  const b0 = 245 * d, b1 = 295 * d
  for (let i = n; i >= 0; i--) { const t = b0 + (b1 - b0) * i / n; inn.push([ic[0] + R1 * Math.cos(t), ic[1] + R1 * Math.sin(t)]) }
  for (let k = 1; k < 5; k++) {
    const t = a0 + (a1 - a0) * k / 5, c = Math.cos(t), sn = Math.sin(t)
    folds.push(`M${(oc[0] + (R0 + 0.1) * c).toFixed(2)} ${(oc[1] + (R0 + 0.1) * sn).toFixed(2)} L${(oc[0] + (R0 - 2.6) * c).toFixed(2)} ${(oc[1] + (R0 - 2.6) * sn).toFixed(2)}`)
  }
  return draw([
    { f: P([...out, ...inn]), c: [1, 2], cut: [15.4] },
  ], [
    { f: S(folds.join(' '), 1.25) },
  ], [S('M4.6 14.6 C5 13.4 5.6 12.6 6.4 12', 0.9)])
}
