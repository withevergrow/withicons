// forge/hand/bauhaus/squirrel.mjs — a sitting squirrel facing right: a big curled orange tail standing apart behind
// a red body (page gap between them), a round head with a pointed ear and ink eye, and paws holding a yellow acorn.
import { circle, ellipse, poly, pill, arc, dot, rr, unite, half } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const body = unite(ellipse(13, 15.75, 4.25, 5.25), circle(15.5, 8.25, 3.5), poly([[13.25, 6.5], [14.5, 1.75], [17, 5.5]], [0, 1, 0]),
    pill(9.5, 19, 17.75, 21.5))
  return [
    ...tag('wm-k', [
      ['c4', arc(7.75, 8.5, 4, 150, 380, 4), pill(2.25, 9.5, 6.75, 20.25)],
      ['cut', unite(ellipse(13, 15.75, 5.25, 6.25), circle(15.5, 8.25, 4.5), pill(8.5, 18, 18.75, 22.5))],
      ['c1', body],
      ['ink', dot(16.5, 7.75, 0.9)],
    ]),
    ...tag('wm-a', [
      ['cut', circle(18.75, 14.25, 3)],
      ['c2', circle(18.75, 14.75, 2)],
      ['ink', half(18.75, 13.25, 2.1, 'n')],
    ]),
  ]
}
