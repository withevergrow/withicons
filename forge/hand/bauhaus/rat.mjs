// forge/hand/bauhaus/rat.mjs — a rat in side profile facing right: a low blue body hump that tapers into a pointed
// snout, a round red ear with a cream inner, an ink eye and nose, ink feet and a long curved ink tail.
import { ellipse, poly, circle, dot, stroke, unite, seg2 } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const body = unite(ellipse(10.25, 15, 6.75, 4.75), poly([[12.5, 10.5], [21.75, 15.75], [20.75, 17], [12.5, 19.75]], [0, 1, 1, 0]))
  return [
    ...tag('wm-k', [
      ['ink', stroke('M4.5 16C1.25 16.5 1 20.75 4.5 20.75H10', 1.6), seg2(8.5, 18.5, 8.5, 20.75, 2), seg2(14, 18.5, 14, 20.75, 2)],
      ['c3', body],
      ['c1', circle(14.5, 10.5, 2.75)],
      ['tint', circle(14.5, 10.5, 1.25)],
      ['ink', dot(17.5, 13.75, 0.85)],
      ['c1', dot(21.25, 16.1, 0.9)],
    ]),
  ]
}
