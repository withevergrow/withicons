// forge/hand/retro/circle-dashed.mjs — the circle's ring broken into eight even ink dashes (same 9.5 radius and ink
// weight as circle, clear gaps of about 2u) with the style's orange line echo under each dash; replaces the generated ring
// of heavy uneven blobs.
import * as F from '../../styles/_retro-field.mjs'
import { loopsD, K } from '../../styles/_retro-core.mjs'

const HEX = { 1: '#F4B53F', 2: '#EF7D2D', 3: '#DE4B3A', 4: '#178A86', shadow: '#6B3323', cream: '#FFF3D9' }
const paint = k => `var(--with-retro-${k}, ${HEX[k]})`
const mv = pts => pts.map(([x, y]) => [x + K.SHIFT, y + K.SHIFT])
const node = (Fd, fill, cls, ink = false) => {
  const d = loopsD(F.trace(Fd, ink ? K.TOL : K.TOL_C, ink ? 0.15 : 0.3), ink ? 2 : 1)
  if (!d) return null
  const a = { d, 'fill-rule': 'evenodd' }
  if (fill) a.fill = fill
  if (cls) a.class = cls
  return ['path', a]
}

export default function render() {
  F.setClip(null)
  const R = 9.5, N = 8, GAP = 2 + K.W // clear gap between round caps
  const half = (2 * Math.PI * R / N - GAP) / 2 / R
  const polys = []
  for (let i = 0; i < N; i++) {
    const a0 = (i + 0.5) * 2 * Math.PI / N
    const pts = []
    for (let k = 0; k <= 8; k++) {
      const a = a0 - half + (2 * half * k) / 8
      pts.push([Math.round((12 + R * Math.cos(a)) * 100) / 100, Math.round((12 + R * Math.sin(a)) * 100) / 100])
    }
    polys.push({ pts: mv(pts), closed: false })
  }
  const ink = F.strokes(polys, K.W, 1.2)
  const echo = F.subtract(F.shift(ink, K.ECHO, K.ECHO, 1.2), F.offset(F.copy(ink), K.TUCK))
  return [node(echo, paint(2)), node(ink, null, 'wm-k', true)].filter(Boolean)
}
