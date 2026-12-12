// forge/hand/bauhaus/candy-bucket.mjs: an orange pumpkin pail with a black jack-o-lantern face and an ink handle arc, two wrapped candies (red, blue) peeking over the rim.
import { rr, arc, tri, circle, segment, rot, join, cut, pill } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })
// wrapped candy: a round sweet with a twist of wrapper on each side, rotated by deg
const candy = (cx, cy, deg) => rot(join(circle(cx, cy, 2.25), tri([cx - 1.5, cy], [cx - 4, cy - 1.75], [cx - 4, cy + 1.75], 0.9), tri([cx + 1.5, cy], [cx + 4, cy + 1.75], [cx + 4, cy - 1.75], 0.9)), deg, cx, cy)

export default function render() {
  return [
    ...tag('wm-k', [
      ['ink', arc(12, 10.5, 8, 180, 360, 1.75)],
      ['c1', candy(8.5, 7.75, -28)],
      ['c3', candy(15.5, 7.5, 22)],
      ['cut', rr(2.5, 9.25, 21.5, 22.5, [2.5, 2.5, 7, 7])],
      ['c4', rr(3.25, 10, 20.75, 21.75, [2, 2, 6.5, 6.5])],
      ['ink', tri([6.75, 15.5], [8.5, 12.75], [10.25, 15.5], 0.9), tri([13.75, 15.5], [15.5, 12.75], [17.25, 15.5], 0.9),
        segment(12, 16, 4.5, 15, 165)],
    ]),
  ]
}
