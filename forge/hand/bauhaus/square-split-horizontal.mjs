// forge/hand/bauhaus/square-split-horizontal.mjs: a square cut in two by a vertical ink line, a red left half and a blue right half each standing clear of the line by a small gap; replaces two yellow tabs that read as brackets.
import { rr, seg2 } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-a', [
      ['c1', rr(3, 3, 10.25, 21, [3, 0.9, 0.9, 3])],
      ['c3', rr(13.75, 3, 21, 21, [0.9, 3, 3, 0.9])],
    ]),
    ...tag('wm-k', [
      ['ink', seg2(12, 1.75, 12, 22.25, 1.75)],
    ]),
  ]
}
