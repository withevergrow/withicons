// forge/hand/retro/hotel.mjs — a tall hotel block: banded façade with two rows of ink windows, a bed (headboard,
// pillow, mattress) across the ground floor and the ground line; replaces the generated drawing whose bed sat in a
// shallow framed window and read as a dresser.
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
  const WALL = 'M4 21.5 V5 A2 2 0 0 1 6 3 H18 A2 2 0 0 1 20 5 V21.5 Z'
  const ink = F.strokes(lines('M4 21.5 V5 A2 2 0 0 1 6 3 H18 A2 2 0 0 1 20 5 V21.5 M2 21.5 H22'), K.W, 1.2)
  for (const y of [7.2, 11.2]) for (const x of [8, 12, 16]) F.union(ink, F.region(rings(`M${x - 1} ${y - 1} H${x + 1} V${y + 1} H${x - 1} Z`), 1.2))
  const bed = F.strokes(lines('M7.25 14.75 V21.5 M7.25 18.4 H16.75 V21.5'), K.W, 1.2)
  F.strokes([dot(10.1, 16.1)], 2.2, 1.2, bed)
  F.strokes(lines('M12.9 18 V17.4 A1.2 1.2 0 0 1 14.1 16.2 H15.6 A1.2 1.2 0 0 1 16.8 17.4 V18'), 1.9, 1.2, bed)
  const sil = F.union(F.region(rings(WALL), 1.2), F.copy(ink))
  const under = F.offset(F.copy(F.union(F.copy(ink), bed)), K.TUCK)
  const wall = F.subtract(F.region(rings(WALL), 1.2), under)
  const B = [[0, 9.0, 1], [9.6, 13.3, 2], [13.9, 24, 3]]
  const out = [node(shadowOf(sil), paint('shadow'), 'wm-shadow')]
  for (const [y0, y1, c] of B) out.push(node(F.clipBand(F.copy(wall), y0, y1), paint(c), 'wm-k'))
  out.push(node(ink, null, 'wm-k', true))
  out.push(node(bed, null, 'wm-a', true))
  return out.filter(Boolean)
}
