// forge/hand/coquette/hammer.mjs — a gold claw hammer with a square face and a real curved claw, bow on the grip
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'
import { parsePath } from '../../kernel/geom.mjs'

const T = (d, dx = -0.7, dy = 0.5, s = 0.95) => k.poly(rotP(parsePath(d)[0].pts.map(([x, y]) => [12 + (x - 12) * s, 12 + (y - 12) * s]), 45).map(([x, y]) => [x + dx, y + dy]), 0.35)

export default function render() {
  return paint([
    k.body(T('M10.4 6 H13.6 L14 22.4 A2 2 0 0 1 10 22.4 Z')),
    k.gold(k.union(T('M9.6 3.6 H16.2 V8.2 H9.6 Z'), T('M15.8 2.6 H19.6 V9.2 H15.8 Z'), T('M10.4 3.6 C6.6 3 3.6 4.8 2.4 8.8 C5 7.2 7.6 7.4 10.4 8.2 Z'))),
    k.bow(7.6, 16.7, 0.55, 45),
  ].flat(Infinity).filter(Boolean))
}
