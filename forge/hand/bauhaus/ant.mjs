// forge/hand/bauhaus/ant.mjs — an ant seen from above and facing up: blue head, yellow thorax and a big red
// abdomen as three separate discs on one diagonal, six bent ink legs and two antennae (wm-a, they twitch).
import { circle, ellipse, bar, rot, scale } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const T = s => scale(s, 0.92, 12, 12)
  const W = 1.6
  const legs = []
  for (const s of [1, -1]) {
    const x = v => 12 + s * v
    legs.push(
      bar([[x(1.5), 10], [x(5), 8.25], [x(6.25), 5.5]], W),
      bar([[x(1.75), 11.25], [x(6.5), 11.5], [x(8), 14]], W),
      bar([[x(1.5), 12.5], [x(5.25), 15.25], [x(6.5), 19]], W),
    )
  }
  const ants = [1, -1].map(s => bar([[12 + s * 1, 3.5], [12 + s * 2, 1.25], [12 + s * 4, 0.5]], W))
  return [
    ...tag('wm-k', [
      ['ink', ...legs.map(T)],
      ['c1', T(ellipse(12, 18.5, 3.9, 5.25))],
      ['c2', T(ellipse(12, 11.25, 2.5, 2.75))],
    ]),
    ...tag('wm-a', [
      ['ink', ...ants.map(T)],
      ['c3', T(circle(12, 5.25, 2.75))],
    ]),
  ]
}
