// forge/hand/bauhaus/ladybug.mjs — a ladybug from above: a round red shell split by a black seam with six black spots,
// a black head with two short antennae, replacing a blue beetle whose ringed dots read as a shell grid.
import { circle, half, seg2, bar } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return tag('wm-k', [
    ['ink', bar([[10.25, 6], [8.75, 3.25], [7.25, 2.75]], 1.5), bar([[13.75, 6], [15.25, 3.25], [16.75, 2.75]], 1.5), half(12, 8.5, 3.75, 'n')],
    ['ink', seg2(4.5, 12, 2.5, 10.75, 1.5), seg2(4, 15.75, 2, 15.75, 1.5), seg2(4.75, 19, 2.75, 20.5, 1.5),
      seg2(19.5, 12, 21.5, 10.75, 1.5), seg2(20, 15.75, 22, 15.75, 1.5), seg2(19.25, 19, 21.25, 20.5, 1.5)],
    ['c1', circle(12, 14.75, 7.75)],
    ['shadow', seg2(12, 7.5, 12, 22.25, 1.25),
      circle(8.5, 11.5, 1.5), circle(15.5, 11.5, 1.5), circle(7.75, 16, 1.4), circle(16.25, 16, 1.4), circle(9.5, 19.5, 1.2), circle(14.5, 19.5, 1.2)],
  ])
}
