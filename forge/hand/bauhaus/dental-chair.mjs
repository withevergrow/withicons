// forge/hand/bauhaus/dental-chair.mjs — dental chair: one blue reclined seat (back, seat, leg rest) with a red
// headrest, on an ink pedestal, under a yellow dome lamp on an ink arm; three big shapes, read at a glance.
import { bar, seg2, pill, half } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['ink', seg2(12, 13, 12, 20, 2.25), pill(6.5, 19.5, 17.5, 21.75)],
      ['c3', bar([[5.5, 7.5], [8.75, 13], [15.25, 13], [19.5, 18]], 3.5)],
      ['c1', seg2(4.6, 4.4, 5.6, 6.2, 4.25)],
    ]),
    ...tag('wm-a', [
      ['ink', bar([[15.5, 5], [15.5, 2.5], [21, 2.5], [21, 9]], 1.75)],
      ['c2', half(15.5, 7.75, 3.25, 'n')],
    ]),
  ]
}
