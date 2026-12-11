// forge/hand/bauhaus/shrimp.mjs — a shrimp curled into a C: a thick orange crescent body cut into segments, a red head
// with a black eye at the top end, a red tail fan at the bottom end and two long ink antennae sweeping out.
import { circle, poly, seg2, stroke, sector, drop, rot, cut } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const cx = 10.25, cy = 12.5
  const body = cut(circle(cx, cy, 8), circle(cx + 1.75, cy + 0.75, 3.75), sector(cx + 1.5, cy, 13, -30, 62))
  const cuts = [145, 190, 235].map(a => rot(seg2(cx + 2.5, cy, cx + 10, cy, 0.7), a, cx, cy))
  return tag('wm-k', [
    ['ink', stroke('M17.5 5.75C19 3.75 20.75 2.75 22.75 2.75', 1.5), stroke('M18.75 7.75C19.75 6.75 21.25 6.5 22.75 7', 1.5)],
    ['c4', body],
    ['cut', ...cuts],
    ['c1', drop(15.5, 7.25, 3.25, 21.25, 8.5, 0.6)],
    ['c1', poly([[12.75, 17.25], [18.75, 15.5], [19.5, 21.75]], [0.9, 1.2, 1.2])],
    ['shadow', circle(15.75, 6.5, 1)],
  ])
}
