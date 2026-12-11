// forge/hand/bauhaus/keyboard-off.mjs — the blue keyboard of the family with a clear 2x3 grid of cream keys and a
// yellow space bar, struck by one red "-off" slash that opens a 1u page moat through body and keys.
import { rr, seg2 } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const S = [3.25, 3.25, 20.75, 20.75]
  const key = (x, y) => rr(x - 1.4, y - 1.4, x + 1.4, y + 1.4, 0.9)
  return [
    ...tag('wm-k', [
      ['c3', rr(2, 5, 22, 19.5, 2.75)],
      ['tint', key(6.5, 9.5), key(12, 9.5), key(17.5, 9.5), key(6.5, 13.75), key(12, 13.75), key(17.5, 13.75)],
      ['c2', rr(8.5, 16, 15.5, 17.75, 0.9)],
      ['cut', seg2(...S, 4.75)],
    ]),
    ...tag('wm-s', [['c1', seg2(...S, 2.75)]]),
  ]
}
