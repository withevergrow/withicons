// forge/hand/retro/helicopter.mjs — a side-view helicopter: teardrop cabin with a teal canopy window at the nose,
// mustard/orange body bands, a tail boom with a small tail rotor, the main rotor on its mast and a landing skid;
// replaces the generated half-disc body that read as a fan.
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
  const BODY = 'M9 6.5 C12.5 6.5 15 8.2 16.8 10.6 V12.9 C15 15.2 12.5 16.5 9 16.5 C5.5 16.5 2.75 14.5 2.75 11.5 C2.75 8.5 5.5 6.5 9 6.5 Z'
  const ink = F.strokes(lines(BODY), K.W, 1.2)
  F.strokes(lines('M16.8 11.75 H20.5 M20.75 8.25 V12.75 M3.5 2.75 H18.5 M10 2.75 V6.5 M7 16.5 V20.5 M12.5 16.5 V20.5 M3 19.5 A1 1 0 0 0 4 20.5 H16'), K.W, 1.2, ink)
  // canopy frame: from the roof down, then forward to the nose
  F.strokes(lines('M10.5 6.7 V11.75 H2.8'), 1.9, 1.2, ink)
  const sil = F.union(F.region(rings(BODY), 1.2), F.copy(ink))
  const under = F.offset(F.copy(ink), K.TUCK)
  const body = F.subtract(F.region(rings(BODY), 1.2), under)
  const win = F.intersect(F.region(rings('M0 0 H10.5 V11.75 H0 Z'), 1.2), F.copy(body))
  const rest = F.subtract(F.copy(body), F.region(rings('M0 0 H10.5 V11.75 H0 Z'), 1.2))
  return [
    node(shadowOf(sil), paint('shadow'), 'wm-shadow'),
    node(F.clipBand(F.copy(rest), 0, 13.5), paint(1), 'wm-k'),
    node(F.clipBand(F.copy(rest), 14.1, 24), paint(2), 'wm-k'),
    node(win, paint(4), 'wm-k'),
    node(ink, null, 'wm-k', true),
  ].filter(Boolean)
}
