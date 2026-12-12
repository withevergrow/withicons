// forge/hand/retro/christmas-candle.mjs — a tall red Christmas candle with a cream drip and a big mustard flame, standing in a holly base of two teal leaves and two red berries; replaces the generated tiny column lost in a messy holly ring.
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

function leaf(bx, by, a, k) {
  const c = Math.cos(a), s = Math.sin(a), at = ([t, w]) => [bx + k * (c * t - s * w), by + k * (s * t + c * w)]
  const q = (p0, p1, p2, n = 8) => Array.from({ length: n }, (_, j) => {
    const u = j / n
    return [0, 1].map(i => (1 - u) ** 2 * p0[i] + 2 * u * (1 - u) * p1[i] + u * u * p2[i])
  })
  const sp = [[0, 0], [2.5, 3.3], [5.3, 3.75], [8, 2.9], [10.6, 0]]
  const side = sg => {
    const pts = q(sp[0], [0.5, sg * 2.6], [sp[1][0], sg * sp[1][1]])
    for (let i = 1; i < 4; i++) {
      const a0 = sp[i], a1 = sp[i + 1], m = [(a0[0] + a1[0]) / 2 - 0.2, sg * ((a0[1] + a1[1]) / 2 - 1.05)]
      pts.push(...q([a0[0], sg * a0[1]], m, [a1[0], sg * a1[1]]))
    }
    return pts.map(at)
  }
  return [...side(1), at([10.6, 0]), ...side(-1).reverse().slice(0, -1)]
}
export default function render() {
  const candle = R('M8.4 9.2 H15.6 V18.6 H8.4 Z')
  const drip = R('M8.4 9.2 H15.6 V11.2 C15.6 12 14.6 12 14.6 11.2 V10.8 C14.6 10.2 13.4 10.2 13.4 10.8 V12.6 C13.4 13.4 12.2 13.4 12.2 12.6 V10.8 C12.2 10.2 8.4 10.6 8.4 10.6 Z')
  const flame = R('M12 0.9 C14.2 3.2 15 4.6 15 5.8 A3 3 0 0 1 9 5.8 C9 4.6 9.8 3.2 12 0.9 Z')
  const core = R('M12 4.4 C12.9 5.3 13.2 5.9 13.2 6.4 A1.2 1.2 0 0 1 10.8 6.4 C10.8 5.9 11.1 5.3 12 4.4 Z')
  const L1 = P(leaf(11, 18.6, Math.PI * 0.94, 0.8)), L2 = P(leaf(13, 18.6, Math.PI * 0.06, 0.8))
  const B1 = D(10.3, 19.4, 2.1), B2 = D(13.7, 19.4, 2.1)
  return draw([
    { f: candle, c: 3, w: 1.3 },
    { f: drip, c: 'shine', w: 0 },
    { f: flame, c: 1, cls: 'wm-a', w: 1.3 },
    { f: core, c: 2, cls: 'wm-a', w: 0 },
    { f: L1, c: 4, w: 1.3 },
    { f: L2, c: 4, w: 1.3 },
    { f: B1, c: 3, w: 1.3 },
    { f: B2, c: 3, w: 1.3 },
  ], [
    { f: S('M12 7.4 V9.2', 1.3), at: 0 },
    { f: rim(flame), cls: 'wm-a' },
    { f: rim(candle, L1, L2, B1, B2) },
  ], [D(9.6, 18.7, 0.55), D(13, 18.7, 0.55)])
}
