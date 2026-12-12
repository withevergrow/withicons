// forge/hand/bauhaus/champagne-toast.mjs — champagne toast: two yellow flutes on ink stems leaning in until their
// rims all but touch, two blue bubbles and a single red spark above the clink; replaces a tangle of bars, dots and
// splatter.
import { rr, seg2, pill, circle, rot, join, poly, star, flipX } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const A = 12, px = 6.25, py = 21
  const L = s => rot(s, A, px, py)
  const R = s => flipX(rot(s, A, px, py), 12)
  const bowl = rr(4, 6.25, 8.5, 15, [0.75, 0.75, 2.25, 2.25])
  const stem = join(seg2(6.25, 14.5, 6.25, 19.5, 1.75), pill(3.75, 19.25, 8.75, 21))
  return [
    ...tag('wm-k', [
      ['ink', L(stem), R(stem)],
      ['c2', L(bowl), R(bowl)],
    ]),
    ...tag('wm-deco', [['c3', circle(6.5, 3.75, 0.9), circle(17.5, 4.5, 1.1)]]),
    ...tag('wm-s', [['c1', poly(star(12, 3, 2.6, 0.8, 4), 0.3)]]),
  ]
}
