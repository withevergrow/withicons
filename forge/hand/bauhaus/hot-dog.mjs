// forge/hand/bauhaus/hot-dog.mjs — a hot dog side on: an orange back bun, a red sausage (wm-a) sticking out at both
// ends with a yellow mustard zigzag, and a yellow front bun cupping it from below behind a page moat.
import { pill, rr, bar, cut } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const gap = rr(2.5, 12.25, 21.5, 19.25, [1, 1, 5, 5])
  return [
    ...tag('wm-k', [['c4', cut(pill(4, 6, 20, 13), gap)]]),
    ...tag('wm-a', [
      ['c1', cut(pill(1.75, 8.25, 22.25, 13.25), gap)],
      ['c2', bar([[5.5, 11.25], [7.5, 9.75], [9.5, 11.25], [11.5, 9.75], [13.5, 11.25], [15.5, 9.75], [17.5, 11.25], [18.75, 10.35]], 1.1)],
    ]),
    ...tag('wm-k', [['c2', rr(3.5, 13.25, 20.5, 19.25, [1, 1, 4.5, 4.5])]]),
  ]
}
