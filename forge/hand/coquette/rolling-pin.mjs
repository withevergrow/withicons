// forge/hand/coquette/rolling-pin.mjs — a rolling pin on the diagonal: fat blush barrel, gold collars, turned rose handles and a heart; the old bow swallowed one handle
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

const R = (x0, y0, x1, y1, r) => k.poly(rotP([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], -45), r)
const T = (x0, x1, w) => k.tube(rotP([[x0, 12], [x1, 12]], -45), w)

export default function render() {
  return paint([
    k.rose(k.union(T(-0.6, 24.6, 2.4), T(-0.5, 0.3, 3.4), T(23.7, 24.5, 3.4)), { plate: 'K', ow: 0.5 }),
    k.gold(k.union(R(3.8, 9.6, 6.6, 14.4, 0.7), R(17.4, 9.6, 20.2, 14.4, 0.7)), { plate: 'K', ow: 0.45 }),
    k.body(R(5.2, 7.7, 18.8, 16.3, 1.5)),
    k.heart(12, 12, 4.6, 0),
  ].flat(Infinity).filter(Boolean))
}
