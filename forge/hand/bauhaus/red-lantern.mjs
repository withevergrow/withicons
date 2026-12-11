// forge/hand/bauhaus/red-lantern.mjs: a round red Chinese lantern with yellow top and bottom caps, three cream ribs, an ink hanging cord and a red and yellow tassel.
import { ellipse, rr, seg2, stroke, poly, circle, clip } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const body = ellipse(12, 11, 8.75, 6.75)
  return [
    ...tag('wm-k', [
      ['ink', seg2(12, 1, 12, 4, 1.5)],
      ['c1', body],
      ['c4', clip(stroke('M12 4V18M8 4.5C5.75 8 5.75 14 8 17.5M16 4.5C18.25 8 18.25 14 16 17.5', 1.25), body)],
      ['c2', rr(8, 3.25, 16, 5.5, 1), rr(8, 16.5, 16, 18.75, 1)],
    ]),
    ...tag('wm-a', [
      ['c2', circle(12, 19.75, 1.25)],
      ['c1', poly([[10.75, 20], [13.25, 20], [14.25, 23], [9.75, 23]], 0.9)],
    ]),
  ]
}
