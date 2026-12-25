// forge/hand/brutal/clipboard-list.mjs — a yellow clipboard with a steel clip and a three-line list
import { P, I, draw, box, ell, poly } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('Y', box(3.8, 4, 16.4, 17.6, 2), { w: 1.55 }), P('W', box(6.2, 7, 11.6, 12, 0.6), { w: 1.1, inner: true }),
    P('K', poly([[7.6, 3.6], [10, 3.6], [10.6, 1.9], [13.4, 1.9], [14, 3.6], [16.4, 3.6], [16.4, 7], [7.6, 7]], 0.6), { w: 1.4 }),
    [10.2, 13, 15.8].map((y, i) => [P('PBG'[i], ell(8.9, y + 0.1, 0.85), { w: 0.01, inner: true }), I(`M11.4 ${y + 0.1}H15.6`, { w: 1.2, cls: 'wm-a' })]),
  ], { order: 'YKW' })
}
