// forge/hand/bauhaus/trumpet.mjs: a trumpet side-on: an ink mouthpiece, a yellow lead pipe with a coiled loop below it, three bold blue valve caps on top and a wide red flared bell at the right; replaces dot-like valves on a thin pipe.
import { rr, path, cut } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const loop = cut(rr(5, 9, 15, 18, 4), rr(7.25, 12.25, 12.75, 15.75, 1.75))
  return [
    ...tag('wm-k', [
      ['c2', rr(3, 9, 15, 12.25, 0), loop],
      ['c1', path('M14 9C17.25 9 19.5 7 21.5 4V17.25C19.5 14.25 17.25 12.25 14 12.25Z')],
      ['ink', rr(1.5, 8.5, 3.5, 12.75, 0.9)],
    ]),
    ...tag('wm-a', [
      ['c3', rr(5.25, 3.5, 8, 9, [1, 1, 0, 0]), rr(8.75, 3.5, 11.5, 9, [1, 1, 0, 0]), rr(12.25, 3.5, 15, 9, [1, 1, 0, 0])],
    ]),
  ]
}
