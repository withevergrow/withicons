// forge/hand/coquette/citrus.mjs — a half slice of pink grapefruit: gold rind, cream pith and four plump rose segments
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const segs = [0, 1, 2, 3].map(i => {
    const a0 = i * 45, a1 = a0 + 45, m = (a0 + 22.5) * Math.PI / 180, cx = 12 + 1.55 * Math.cos(m), cy = 8.7 + 1.55 * Math.sin(m)
    return k.poly([[cx, cy], ...k.circlePts(cx, cy, 5.4, a0, a1, 8)], 0.55)
  })
  return paint([
    k.gold(k.poly([[1.6, 7.6], ...k.circlePts(12, 7.6, 10.4, 180, 0, 40)], 0.7), { plate: 'K' }),
    k.cream(k.poly([[3.4, 8], ...k.circlePts(12, 8, 8.6, 180, 0, 40)], 0.6), { ow: 0.45 }),
    k.rose(k.union(segs), { plate: 'K', ow: 0.45 }),
  ].flat(Infinity).filter(Boolean))
}
