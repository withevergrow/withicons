// forge/hand/bauhaus/chart-histogram.mjs: a histogram, five touching solid bars rising and falling like a bell curve in yellow, red, blue, red, yellow on one ink baseline; replaces thin outlined bars and a dotted base.
import { rr } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const x = [3, 6.6, 10.2, 13.8, 17.4, 21], top = [13.5, 8, 3.5, 9, 14]
  const col = ['c2', 'c1', 'c3', 'c1', 'c2']
  const bars = top.map((t, i) => [col[i], rr(x[i], t, x[i + 1], 19, [1, 1, 0, 0])])
  return [
    ...tag('wm-k', [
      ...bars,
      ['ink', rr(1.75, 19.75, 22.25, 21.75, 1)],
    ]),
  ]
}
