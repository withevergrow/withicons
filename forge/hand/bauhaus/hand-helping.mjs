// forge/hand/bauhaus/hand-helping.mjs: a blue open hand held out palm-up from a yellow cuff at the right, flat fingers reaching left and the thumb raised, offering a red heart that floats above it; replaces an unreadable blue blob with a curl.
import { rr, pill, seg2, circle, tri, unite } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const heart = unite(circle(7, 6.75, 2.75), circle(12, 6.75, 2.75), tri([4.45, 7.75], [14.55, 7.75], [9.5, 12.75], 0.9))
  return [
    ...tag('wm-k', [
      ['c3', pill(2, 15, 15, 19), rr(9, 14.5, 18.5, 20, [0, 1, 1, 3]), seg2(15.5, 15.25, 17.25, 11.25, 2.75)],
      ['cut', seg2(3.75, 17, 10.5, 17, 0.8)],
      ['c2', rr(19.5, 13, 22.5, 21, 1)],
      ['c1', heart],
    ]),
  ]
}
