// forge/hand/glass/cctv.mjs — a security camera: a rounded glass cylinder body tilted about 20 degrees with a deeper hood
// at the front, a clear dark lens with an accent glint on the front face, and a short arm down to a wall bracket on the
// right (plate A glass), so it reads as CCTV and not an angled box.
import { softLayers, softPaint, V } from '../../styles/_glass-soft.mjs'
import { G } from '../../styles/_glass-core.mjs'
import { transform } from '../../kernel/geom.mjs'
import { setOf, unionSets, roundStrokeSet } from '../../kernel/bool.mjs'

const f2 = v => +v.toFixed(2)
const X = v => f2(12 + (v - 12) * G.SCALE - 0.5)
const S = r => setOf([r])
const rr = (x0, y0, x1, y1, r) => {
  const pts = []
  for (const [cx, cy, a0] of [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]])
    for (let i = 0; i <= 8; i++) { const a = (a0 + i * 11.25) * Math.PI / 180; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]) }
  return pts
}
const C = [10.8, 9.4], TILT = -20 * Math.PI / 180
const tilt = ring => transform(ring, { rotate: TILT, about: C })
const at = (x, y) => tilt([[x, y]])[0]
const LENS = at(C[0] - 7.6, C[1] + 0.1)

export default function render() {
  const body = S(tilt(rr(C[0] - 6.6, C[1] - 3.5, C[0] + 7.4, C[1] + 3.5, 3.2)))
  const hood = S(tilt(rr(C[0] - 8.6, C[1] - 4.3, C[0] - 5.2, C[1] + 4.3, 1.6)))
  const arm = roundStrokeSet([at(C[0] + 3.4, C[1] + 2.6), [15.4, 16.6], [19.4, 16.6]], 2.3)
  const wall = S(rr(18.8, 12.2, 22.2, 21.8, 1.5))
  const L = softLayers({ name: 'hand-cctv', paths: [], lines: [], fills: [{ set: unionSets([body, hood, arm, wall]) }], cutouts: [], fillSet: [] })
  if (!L) return null
  const { defs, out } = softPaint(L, 'cctv')
  const cx = X(LENS[0]), cy = X(LENS[1])
  const lens = [
    ['circle', { cx, cy, r: 2.9, fill: V.etch, 'fill-opacity': 0.9, stroke: 'currentColor', 'stroke-opacity': 0.25, 'stroke-width': 0.45, class: 'wm-k' }],
    ['circle', { cx, cy, r: 1.4, fill: V.accent, class: 'wm-k' }],
    ['circle', { cx: f2(cx - 0.75), cy: f2(cy - 0.8), r: 0.55, fill: V.shine, 'fill-opacity': 0.9, class: 'wm-shine' }],
    ['circle', { cx: X(at(C[0] + 4.8, C[1] - 1.2)[0]), cy: X(at(C[0] + 4.8, C[1] - 1.2)[1]), r: 0.6, fill: V.accent, class: 'wm-deco' }],
  ]
  return [['defs', {}, defs], ...out.map(([t, a]) => [t, a.class ? a : { ...a, class: 'wm-k' }]), ...lens]
}
