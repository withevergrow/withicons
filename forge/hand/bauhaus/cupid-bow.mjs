// forge/hand/bauhaus/cupid-bow.mjs — Cupid's bow: a blue bow arc drawn back on a thin ink string, a straight ink arrow
// with yellow fletching and a red heart point, all on one diagonal; replaces an overlapping tangle of bow and heart.
import { arc, seg2, bar, rot, lens, join, move } from '../../styles/_bauhaus-prim.mjs'
import { heart } from '../../styles/_bauhaus-kit.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const R = s => rot(s, 0, 12, 12)
  // built pointing east on y = 12, then turned to point up-right
  const bow = arc(3.75, 12, 9.75, -58, 58, 2.25)
  const string = bar([[8.92, 3.73], [4.5, 12], [8.92, 20.27]], 1)
  const shaft = seg2(3.5, 12, 16.5, 12, 1.5)
  const flet = join(lens(3, 12, 6.5, 9.75, 0.75), lens(3, 12, 6.5, 14.25, 0.75))
  const tip = rot(heart(0, 0, 0.5).all, -90, 0, 0)
  return [
    ...tag('wm-k', [
      ['ink', R(string)],
      ['c3', R(bow)],
    ]),
    ...tag('wm-a', [
      ['ink', R(shaft)],
      ['c2', R(flet)],
      ['c1', R(move(tip, 18, 12))],
    ]),
  ]
}
