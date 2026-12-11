// forge/hand/bauhaus/cable-car.mjs — a cable car: a rounded red gondola with two yellow windows and a blue roof cap,
// hanging by an ink hanger from a bold ink cable running across the top.
import { rr, seg2, circle, poly } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return tag('wm-k', [
    ['ink', seg2(1.5, 5, 22.5, 2, 2), seg2(12, 3.5, 12, 8.5, 2)],
    ['c3', poly([[8, 7.5], [16, 7.5], [17.5, 9.5], [6.5, 9.5]], [0.9, 0.9, 0, 0])],
    ['c1', rr(4.5, 9.5, 19.5, 21.5, [2, 2, 3.5, 3.5])],
    ['c2', rr(6.75, 11.75, 11.25, 16.25, 1), rr(12.75, 11.75, 17.25, 16.25, 1)],
  ])
}
