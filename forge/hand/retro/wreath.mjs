// forge/hand/retro/wreath.mjs — a Christmas wreath: a scalloped ring of teal leaf clusters split by short ink veins, two big red berries on the shoulders and a large red bow with a mustard knot at the bottom; replaces the generated bead ring that read as a donut or a gear.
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
  const cx = 12, cy = 9.8, rr = 6.3, n = 8
  const at = (r, a) => [+(cx + r * Math.cos(a)).toFixed(2), +(cy + r * Math.sin(a)).toFixed(2)]
  const ring = U(...Array.from({ length: n }, (_, i) => {
    const [x, y] = at(rr, -Math.PI / 2 + (i + 0.5) * 2 * Math.PI / n)
    return D(x, y, 2.5)
  }))
  const veins = Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / n, [x0, y0] = at(rr - 1.5, a), [x1, y1] = at(rr + 1.6, a)
    return `M${x0} ${y0} L${x1} ${y1}`
  }).join(' ')
  const bowL = R('M12 17.6 C10 13.8 3.6 13.4 3.6 17.6 C3.6 21.8 10 21.4 12 17.6 Z')
  const bowR = R('M12 17.6 C14 13.8 20.4 13.4 20.4 17.6 C20.4 21.8 14 21.4 12 17.6 Z')
  const tails = S('M11 19.2 L9.6 22.2 M13 19.2 L14.4 22.2', 2.2)
  const knot = D(12, 17.6, 2.3)
  const b1 = D(5.4, 6.4, 2.4), b2 = D(18.6, 6.4, 2.4)
  return draw([
    { f: ring, c: 4, w: 1.3 },
    { f: b1, c: 3, cls: 'wm-a', w: 1.3 },
    { f: b2, c: 3, cls: 'wm-a', w: 1.3 },
    { f: bowL, c: 3, cls: 'wm-a', w: 1.3 },
    { f: bowR, c: 3, cls: 'wm-a', w: 1.3 },
    { f: knot, c: 1, cls: 'wm-a', w: 1.3 },
  ], [
    { f: S(veins, 1.0), at: 0 },
    { f: tails, cls: 'wm-a', at: 2 },
    { f: rim(ring, b1, b2, bowL, bowR, knot) },
    { f: S('M6.4 17.6 C7.6 16.8 9 16.9 9.8 17.6 M17.6 17.6 C16.4 16.8 15 16.9 14.2 17.6', 0.9), cls: 'wm-a' },
  ], [D(4.7, 5.7, 0.6), D(17.9, 5.7, 0.6)])
}
