// forge/hand/bauhaus/scan-qr-code.mjs — four blue scan corners around a bold, simple matrix code: three ink finder
// squares with red, blue and yellow eyes and one red module, all printed on the page so the ink flips on dark.
import { rr, bar, dot } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const corner = pts => bar(pts, 2.5)
  const sq = (x, y) => rr(x, y, x + 4, y + 4, 1.25)
  return [
    ...tag('wm-k', [
      ['c3', corner([[3, 7.25], [3, 3], [7.25, 3]]), corner([[16.75, 3], [21, 3], [21, 7.25]]),
        corner([[21, 16.75], [21, 21], [16.75, 21]]), corner([[7.25, 21], [3, 21], [3, 16.75]])],
    ]),
    ...tag('wm-a', [
      ['ink', sq(7.5, 7.5), sq(12.5, 7.5), sq(7.5, 12.5)],
      ['c1', dot(9.5, 9.5, 1), rr(12.75, 12.75, 16.25, 16.25, 1.1)],
      ['c3', dot(14.5, 9.5, 1)],
      ['c2', dot(9.5, 14.5, 1)],
    ]),
  ]
}
