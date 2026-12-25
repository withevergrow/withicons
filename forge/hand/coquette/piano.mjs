// forge/hand/coquette/piano.mjs — a keyboard in a blush case: five cream keys, sharps grouped two and one, lace over the keys
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.rr(2, 3.4, 22, 20.8, 2.6)),
    k.lace('M4.2 8.6 H19.8', 0.8, { eyelets: false }),
    k.cream(k.rr(3.9, 9.2, 20.1, 18.8, 0.9), { ow: 0.5 }),
    k.ink('M7.15 9.6 V18.5 M10.4 9.6 V18.5 M13.6 9.6 V18.5 M16.85 9.6 V18.5', 0.55),
    k.satin(k.union([7.15, 10.4, 16.85].map(x => k.rr(x - 1.05, 9.2, x + 1.05, 15.2, [0, 0, 0.7, 0.7]))), { plate: 'A', ow: 0.42 }),
    k.heart(12, 6, 3, 0),
  ].flat(Infinity).filter(Boolean))
}
