// forge/hand/bauhaus/crystal-ball.mjs — crystal ball: a blue sphere with a cream shine arc and a yellow four-point
// spark inside, set in a yellow cradle on three short legs; replaces a red ring with a flower that read as a gear.
import { circle, arc, poly, star, pill, seg2 } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c3', circle(12, 9.5, 7.5)],
      ['tint', arc(12, 9.5, 5.25, 195, 255, 1.5)],
    ]),
    ...tag('wm-s', [['c2', poly(star(13.25, 10.75, 3, 0.9, 4), 0.35)]]),
    ...tag('wm-k', [
      ['c2', poly([[7, 16], [17, 16], [18.25, 19.25], [5.75, 19.25]], [0.9, 0.9, 0.9, 0.9]),
        seg2(7.5, 19, 6.5, 21.5, 2), seg2(12, 19, 12, 21.5, 2), seg2(16.5, 19, 17.5, 21.5, 2)],
    ]),
  ]
}
