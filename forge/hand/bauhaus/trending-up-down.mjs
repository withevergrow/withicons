// forge/hand/bauhaus/trending-up-down.mjs: two clean crossing trend lines, a red one rising to a solid red arrowhead at the top right and a blue one falling to a solid blue arrowhead at the bottom right, the red line clearing the blue with a page gap at the crossing; replaces glitchy striped heads.
import { seg2, tri } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c3', seg2(3, 5, 17.5, 17.5, 2.5), tri([21.5, 21.5], [13.75, 21.5], [21.5, 13.75], 1)],
      ['cut', seg2(3, 19, 17.5, 6.5, 5)],
    ]),
    ...tag('wm-a', [
      ['c1', seg2(3, 19, 17.5, 6.5, 2.5), tri([21.5, 2.5], [13.75, 2.5], [21.5, 10.25], 1)],
    ]),
  ]
}
