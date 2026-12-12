// forge/hand/retro/broom.mjs — a witch's broom on the diagonal: a long ink handle from the top right, a solid ink
// tie band and a long splayed bristle bundle in mustard and orange strips with a tufted cut end; replaces the
// generated triangle that read as a paint brush.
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

// broom axis: from the tie centre C toward the bottom left (t), across it (s, + toward the bottom right)
const C = [15.5, 8.5], D = [-Math.SQRT1_2, Math.SQRT1_2], P = [Math.SQRT1_2, Math.SQRT1_2]
const at = (t, s) => [C[0] + t * D[0] + s * P[0], C[1] + t * D[1] + s * P[1]].map(v => Math.round(v * 100) / 100)
const poly = pts => 'M' + pts.map(p => p.join(' ')).join(' L') + ' Z'
function fan(t0, t1) {
  const w0 = 2.0 + (t0 - 1) * 0.29, w1 = 2.0 + (t1 - 1) * 0.29
  const pts = [at(t0, -w0), at(t0, w0)]
  // the cut end: a gentle bow with four bristle tufts
  for (let k = 0; k <= 8; k++) {
    const s = 1 - (2 * k) / 8, t = t1 + 0.5 * (1 - s * s) + (k % 2 ? 0.6 : 0)
    pts.push(at(t, s * w1))
  }
  return poly(pts)
}

export default function render() {
  F.setClip(null)
  const FAN = fan(1, 11)
  const ink = F.strokes(lines(FAN), K.W, 1.2)
  F.strokes(lines('M' + at(-0.9, 0).join(' ') + ' L20.75 3.25'), K.W, 1.2, ink)
  F.union(ink, F.region(rings(poly([at(-1.1, -1.7), at(-1.1, 1.7), at(1, 1.9), at(1, -1.9)])), 1.2))
  const sil = F.union(F.region(rings(FAN), 1.2), F.copy(ink))
  const under = F.offset(F.copy(ink), K.TUCK)
  const straw = F.subtract(F.region(rings(FAN), 1.2), under)
  // bristle strips fanning out from the tie: mustard / orange / mustard, split by two thin paper gaps
  const gaps = F.strokes([[at(1, -0.67), at(13, -2.2)], [at(1, 0.67), at(13, 2.2)]].map(p => ({ pts: mv(p), closed: false })), 0.55, 1.2)
  F.subtract(straw, gaps)
  const mid = F.intersect(F.region(rings(poly([at(1, -0.67), at(13, -2.2), at(13, 2.2), at(1, 0.67)])), 1.2), F.copy(straw))
  const side = F.subtract(F.copy(straw), F.offset(F.copy(mid), -0.01))
  return [
    node(shadowOf(sil), paint('shadow'), 'wm-shadow'),
    node(side, paint(1), 'wm-k'),
    node(mid, paint(2), 'wm-k'),
    node(ink, null, 'wm-k', true),
  ].filter(Boolean)
}
