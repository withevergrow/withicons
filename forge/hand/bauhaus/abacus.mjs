// forge/hand/bauhaus/abacus.mjs — an abacus: a thin ink frame on two feet with three ink rods, each threading clear
// yellow, blue and yellow beads with visible gaps, counted ones slid to the left.
import { rr, seg2, ellipse, cut, join } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const frame = cut(rr(2.5, 3, 21.5, 19.5, 2.5), rr(4.25, 4.75, 19.75, 17.75, 1))
  const bead = x => y => ellipse(x, y, 1.45, 1.9)
  const row = (y, xs) => xs.map(x => bead(x)(y))
  return tag('wm-k', [
    ['ink', frame, seg2(5, 19.5, 4.25, 21.5, 1.75), seg2(19, 19.5, 19.75, 21.5, 1.75)],
    ['ink', seg2(4, 7.5, 20, 7.5, 1), seg2(4, 11.25, 20, 11.25, 1), seg2(4, 15, 20, 15, 1)],
    ['c2', ...row(7.5, [6.5, 9.75, 13, 17.75])],
    ['c3', ...row(11.25, [6.5, 9.75, 14.5, 17.75])],
    ['c2', ...row(15, [6.5, 11.25, 14.5, 17.75])],
  ])
}
