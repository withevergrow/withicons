// forge/hand/retro/avatar-person-wheelchair.mjs — the retro person avatar (skin face, brown hair with its sheen
// stripe, blue shoulders, dark eyes and smile) wearing a teal wheelchair badge bottom-right, set apart by a moat;
// replaces the earlier pictogram that read as an accessibility sign, not an avatar like its siblings.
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

import { personPalette } from '../../styles/_retro-people.mjs'
export default function render(icon) {
  F.setClip(null)
  const PP = personPalette(icon || { name: 'avatar-person-wheelchair' })
  const pp = k => `var(--with-retro-${k}, ${k === 'shadow' ? HEX.shadow : k === 'letter' ? HEX.letter : k === 'shine' ? HEX.shine : PP[k]})`
  const face = R('M17 10.6 A5.2 5.8 0 1 1 6.6 10.6 A5.2 5.8 0 1 1 17 10.6 Z')
  const hair = R('M6.4 10.6 C5.6 6 8.2 3 11.8 3 C15.4 3 18 6 17.2 10.6 C16.9 8.8 16.2 7.4 14.8 6.6 C13.6 7.8 11.4 8.3 9.4 8.3 C7.9 8.3 6.9 9.1 6.4 10.6 Z')
  const body = R('M3.6 21.6 C3.6 19.3 5.4 17.9 7.8 17.9 C9.1 17.9 10.3 18.7 11.8 18.7 C13.3 18.7 14.5 17.9 15.8 17.9 C17.2 17.9 18.4 18.4 19.2 19.2 L19.2 21.6 Z')
  const bx = 18.2, by = 17.4, br = 4.3
  const badge = D(bx, by, br), moat = D(bx, by, br + 0.9)
  // person: rim round the silhouette, lighter ink between the parts, features in the fixed dark letter brown
  const sil = U(F.copy(face), F.copy(hair), F.copy(body))
  const ink = sil.map(v => Math.abs(v + 0.35) - 1)
  const vHair = F.copy(hair), vFace = F.subtract(F.copy(face), hair), vBody = F.subtract(F.subtract(F.copy(body), face), hair)
  F.union(ink, F.intersect(vHair.map(v => Math.abs(v) - 0.58), F.copy(face)))
  F.union(ink, F.intersect(vFace.map(v => Math.abs(v) - 0.58), F.copy(body)))
  const feat = U(D(9.6, 11, 0.8), D(14, 11, 0.8), S('M9.9 13.9 C11 14.9 12.6 14.9 13.7 13.9', 1.15))
  // the wheelchair badge: a teal disc in a moat, a cream wheel, seat and the rider's head
  for (const f of [ink, vHair, vFace, vBody, sil]) F.subtract(f, moat)
  const glyph = U(S(`M${bx - 0.2} ${by - 2.2} L${bx - 0.2} ${by + 0.2} L${bx + 2.2} ${by + 0.2} L${bx + 2.4} ${by + 2.4}`, 0.95),
    D(bx - 0.3, by - 3.1 + 0.2, 0.75), F.subtract(D(bx - 0.8, by + 1, 2.1), D(bx - 0.8, by + 1, 1.25)))
  const under = F.offset(F.copy(ink), K.TUCK)
  const sheenBand = F.clipBand(F.copy(vHair), 4.6 + K.SHIFT, 5.6 + K.SHIFT)
  F.subtract(vHair, F.clipBand(F.field(-1), 4.6 + K.SHIFT, 5.6 + K.SHIFT))
  const all = U(F.copy(sil), F.copy(ink), F.copy(badge))
  F.fillHoles(all, K.HOLE)
  const shadow = F.subtract(F.shift(all, K.OFF, K.OFF, 1.2), F.offset(F.copy(all), 0.25))
  return [
    node(shadow, pp('shadow'), 'wm-shadow'),
    node(F.subtract(vFace, under), pp(1)),
    node(F.subtract(vHair, under), pp(2)),
    node(F.subtract(sheenBand, under), pp(3)),
    node(F.subtract(vBody, under), pp(4)),
    node(ink, null, null, true),
    node(feat, pp('letter'), null, true),
    node(U(D(9.85, 10.7, 0.3), D(14.25, 10.7, 0.3)), pp('shine'), 'wm-shine', true),
    node(F.subtract(badge, glyph), pp(4), 'wm-s'),
    node(glyph, pp('shine'), 'wm-s', true),
  ].filter(Boolean)
}
