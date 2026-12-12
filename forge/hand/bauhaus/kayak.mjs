// forge/hand/bauhaus/kayak.mjs — a kayak in side view: a long red hull with a paddler (blue body, yellow head) in the
// cockpit, holding a double-bladed ink paddle across the boat (wm-a, it strokes); a blue wave line beneath.
import { circle, rr, seg2, lens, path, stroke } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c3', rr(9.75, 10, 14.25, 16, [2.25, 2.25, 0, 0])],
      ['c2', circle(12, 7, 2.25)],
      ['c1', path('M1.25 14.5H22.75C21 17.5 18.75 19 15.5 19H8.5C5.25 19 3 17.5 1.25 14.5Z')],
      ['c3', stroke('M3 21.75C5 20.75 7 20.75 9 21.75C11 22.75 13 22.75 15 21.75C17 20.75 19 20.75 21 21.75', 1.25)],
    ]),
    ...tag('wm-a', [
      ['cut', seg2(5.5, 8.5, 18.5, 13, 3)],
      ['ink', seg2(5.5, 8.5, 18.5, 13, 1.5), lens(1.5, 7.1, 6.5, 8.85, 1.5), lens(17.5, 12.65, 22.5, 14.4, 1.5)],
    ]),
  ]
}
