// forge/hand/bauhaus/christmas-tree.mjs — Christmas tree: three stacked green tiers with clear gaps, a yellow star on
// top, red bauble dots and an ink trunk; replaces a yellow triangle with a face-like swirl and no star.
import { poly, star, pill, circle } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const top = poly([[12, 5], [16.75, 10.25], [7.25, 10.25]], [1.5, 1.1, 1.1])
  const mid = poly([[9.75, 11.25], [14.25, 11.25], [19, 15.75], [5, 15.75]], 1.1)
  const bot = poly([[8.5, 16.75], [15.5, 16.75], [20.75, 20.5], [3.25, 20.5]], 1.1)
  return [
    ...tag('wm-k', [
      ['ink', pill(10.75, 19, 13.25, 22.75)],
      ['accent', top, mid, bot],
      ['c1', circle(13, 8.5, 1.1), circle(9.5, 14, 1.1), circle(14.75, 13.75, 1.1), circle(11.5, 18.75, 1.1), circle(16.5, 19, 1.1)],
    ]),
    ...tag('wm-a', [['c2', poly(star(12, 3.6, 2.9, 1.25, 5), 0.35)]]),
  ]
}
