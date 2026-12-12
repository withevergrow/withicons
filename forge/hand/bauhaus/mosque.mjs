// forge/hand/bauhaus/mosque.mjs: a mosque: a big yellow dome on a blue hall with a black arched door, one red minaret with a pointed cap, and an ink crescent on a finial over the dome.
import { rr, half, arch, circle, cut, seg2, tri, move } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c1', rr(17.25, 8.5, 21, 21.5, [0.5, 0.5, 0, 0]), tri([19.125, 3.5], [21.25, 8.75], [17, 8.75], 0.9)],
      ['ink', seg2(10, 5.75, 10, 8, 1.25)],
      ['c2', half(10, 14, 6.5, 'n')],
      ['c3', rr(2.5, 13.25, 17.5, 21.5, [1, 1, 0, 0])],
      ['ink', arch(8, 16, 12, 21.5)],
    ]),
    ...tag('wm-s', [
      ['ink', cut(circle(10, 4, 2.25), circle(10, 2.75, 2))],
    ]),
  ]
}
