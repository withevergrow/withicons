// forge/hand/retro/citrus.mjs — a round citrus half seen face-on: ink rind edge, an orange peel ring, a cream pith
// ring and eight mustard wedges split by cream membranes around a cream core; replaces the generated half-moon
// that read as a watermelon slice.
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
  const RIND = circ(12, 12, 9.5)
  const ink = F.strokes(lines(RIND), K.W, 1.2)
  const sil = F.union(F.region(rings(RIND), 1.2), F.copy(ink))
  const under = F.offset(F.copy(ink), K.TUCK)
  const peel = F.subtract(F.region(rings(RIND), 1.2), under)
  const pith = F.region(rings(circ(12, 12, 6.9)), 1.2)
  const R = 6.1, spokes = []
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4
    spokes.push({ pts: mv([[12, 12], [12 + R * Math.cos(a), 12 + R * Math.sin(a)]].map(p => p.map(v => Math.round(v * 100) / 100))), closed: false })
  }
  const flesh = F.region(rings(circ(12, 12, R)), 1.2)
  F.subtract(flesh, F.strokes(spokes, 1.25, 1.2))
  F.subtract(flesh, F.region(rings(circ(12, 12, 1.3)), 1.2))
  return [
    node(shadowOf(sil), paint('shadow'), 'wm-shadow'),
    node(peel, paint(2), 'wm-k'),
    node(pith, paint('cream'), 'wm-k'),
    node(flesh, paint(1), 'wm-k'),
    node(ink, null, 'wm-k', true),
  ].filter(Boolean)
}
