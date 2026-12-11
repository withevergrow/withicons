// forge/hand/gothic/link-2.mjs — two rounded chain links side by side, truly interlocked (the left one passes over the
// right at the top crossing and under it at the bottom), gilt bands inlaid with sapphire enamel like link.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'
import { cut as minus } from '../../styles/_gothic-prim.mjs'

const W = 2.5, E = 1.0, GAP = 0.55
const pill = (x0, x1, r = 3.7) => `M${x0} ${12 - r} H${x1} A${r} ${r} 0 0 1 ${x1} ${12 + r} H${x0} A${r} ${r} 0 0 1 ${x0} ${12 - r} Z`

export default function render() {
  const La = pill(5.45, 9.35), Lb = pill(14.65, 18.55)
  const A = g.stroke(La, W), B = g.stroke(Lb, W)
  const Ae = g.stroke(La, E), Be = g.stroke(Lb, E)
  // crossings of the two round ends: (12, 12 -/+ 2.6)
  const top = g.circle(12, 9.4, 2.6), bot = g.circle(12, 14.6, 2.6)
  const overB = g.inter(g.grow(A, GAP), top), overA = g.inter(g.grow(B, GAP), bot)
  const parts = [
    g.gilt(minus(A, overA)), g.glass(minus(Ae, overA), 'c2', { outline: 0.2, glint: false, glow: 0.3 }),
    g.gilt(minus(B, overB), { plate: 'A' }), g.glass(minus(Be, overB), 'c2', { outline: 0.2, glint: false, glow: 0.3, plate: 'A' }),
  ]
  return paint(parts.flat(Infinity).filter(Boolean))
}
