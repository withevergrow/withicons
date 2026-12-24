// forge/hand/coquette/rotate-cw.mjs: an open satin ring ending in a full arrowhead, a bow tied on its tail
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.union(k.tube(k.circlePts(12, 13, 8.1, 20, 288), 3.3), k.poly([[12.6, -0.4], [12.6, 10], [20.8, 4.8]], 0.9))),
    k.bow(19.8, 15.2, 0.62, 0),
  ].flat(Infinity).filter(Boolean))
}
