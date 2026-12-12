// forge/hand/retro/circle.mjs — a plain round disc in the circle-* family voice: ink rim, four sunset bands inside and
// the hard print shadow; replaces the generated empty ring whose white centre and ragged banded rim broke the family.
import * as F from '../../styles/_retro-field.mjs'
import { loopsD, K } from '../../styles/_retro-core.mjs'
import { parsePath } from '../../kernel/geom.mjs'

const HEX = { 1: '#F4B53F', 2: '#EF7D2D', 3: '#DE4B3A', 4: '#178A86', shadow: '#6B3323', cream: '#FFF3D9' }
const paint = k => `var(--with-retro-${k}, ${HEX[k]})`
const mv = pts => pts.map(([x, y]) => [x + K.SHIFT, y + K.SHIFT])
const lines = d => parsePath(d).map(s => ({ pts: mv(s.pts), closed: s.closed }))
const dot = (x, y) => ({ pts: mv([[x, y], [x, y + 0.01]]), closed: false })
const rings = d => parsePath(d).map(s => mv(s.pts))
const node = (Fd, fill, cls, ink = false) => {
  const d = loopsD(F.trace(Fd, ink ? K.TOL : K.TOL_C, ink ? 0.15 : 0.3), ink ? 2 : 1)
  if (!d) return null
  const a = { d, 'fill-rule': 'evenodd' }
  if (fill) a.fill = fill
  if (cls) a.class = cls
  return ['path', a]
}
const circ = (x, y, r) => `M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} Z`
const shadowOf = sil => F.subtract(F.shift(sil, K.OFF, K.OFF, 1.2), F.offset(F.copy(sil), 0.25))

export default function render() {
  F.setClip(null)
  const DISC = circ(12, 12, 9.5)
  const ink = F.strokes(lines(DISC), K.W, 1.2)
  const sil = F.union(F.region(rings(DISC), 1.2), F.copy(ink))
  const under = F.offset(F.copy(ink), K.TUCK)
  const body = F.subtract(F.region(rings(DISC), 1.2), under)
  const B = [[0, 7.0, 1], [7.6, 11.9, 2], [12.5, 16.3, 3], [16.9, 24, 4]]
  const out = [node(shadowOf(sil), paint('shadow'), 'wm-shadow')]
  for (const [y0, y1, c] of B) out.push(node(F.clipBand(F.copy(body), y0, y1), paint(c), 'wm-k'))
  out.push(node(ink, null, 'wm-k', true))
  return out.filter(Boolean)
}
