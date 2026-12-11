// forge/hand/retro/bauble.mjs — a round Christmas ornament: red glass ball with one mustard zigzag band, a cream
// gloss highlight at the upper left, a solid ink cap and a hanging loop; replaces the generated ball whose stacked
// stripes read as a ball of yarn.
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
  const BALL = circ(12, 14.25, 7.5)
  const ink = F.strokes(lines(BALL), K.W, 1.2)
  F.union(ink, F.region(rings('M10.4 4.4 H13.6 A1 1 0 0 1 14.6 5.4 V7.6 H9.4 V5.4 A1 1 0 0 1 10.4 4.4 Z'), 1.2))
  F.union(ink, F.strokes(lines('M10.75 4.6 A1.75 1.75 0 1 1 13.25 4.6'), 1.6, 1.2))
  const sil = F.union(F.region(rings(BALL), 1.2), F.copy(ink))
  const under = F.offset(F.copy(ink), K.TUCK)
  const glass = F.subtract(F.region(rings(BALL), 1.2), under)
  // zigzag band: 6 teeth across the ball
  const top = [], bot = []
  for (let i = 0; i <= 8; i++) {
    const x = 3 + i * 2.25, up = i % 2 === 0
    top.push([x, up ? 12.6 : 14.1]); bot.push([x, up ? 15.4 : 16.9])
  }
  const zz = 'M' + top.map(p => p.join(' ')).join(' L') + ' L' + bot.reverse().map(p => p.join(' ')).join(' L') + ' Z'
  const band = F.intersect(F.region(rings(zz), 1.2), F.copy(glass))
  const shine = F.intersect(F.strokes(lines('M7.6 13.2 A4.6 4.6 0 0 1 10.2 9.6'), 1.5, 1.2), F.copy(glass))
  return [
    node(shadowOf(sil), paint('shadow'), 'wm-shadow'),
    node(glass, paint(3), 'wm-k'),
    node(band, paint(1), 'wm-k'),
    node(shine, paint('cream'), 'wm-shine'),
    node(ink, null, 'wm-k', true),
  ].filter(Boolean)
}
