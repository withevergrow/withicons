// forge/hand/coquette/rotate-ccw.mjs: an open satin ring ending in a full arrowhead, a bow tied on its tail
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.union(k.tube(k.circlePts(12, 13, 8.1, 160, -108), 3.3), k.poly([[11.4, -0.4], [11.4, 10], [3.2, 4.8]], 0.9))),
    k.bow(4.2, 15.2, 0.62, 0),
  ].flat(Infinity).filter(Boolean))
}
