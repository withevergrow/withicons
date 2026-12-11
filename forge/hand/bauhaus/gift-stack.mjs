// forge/hand/bauhaus/gift-stack.mjs — two stacked gifts with a clear gap: a wide blue box below and a smaller red box on top, each with its own yellow ribbon, and a yellow bow on top; replaces boxes that merged into one block.
import { rr, rect, lens, circle } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c3', rr(3, 14, 21, 21.5, 1.75)],
      ['c2', rect(10.75, 14, 13.25, 21.5)],
    ]),
    ...tag('wm-a', [
      ['c1', rr(6, 7, 18, 12.75, 1.5)],
      ['c2', rect(10.75, 7, 13.25, 12.75), lens(12, 6, 6.75, 3, 1.6), lens(12, 6, 17.25, 3, 1.6), circle(12, 5.75, 1.5)],
    ]),
  ]
}
