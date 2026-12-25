// forge/hand/brutal/clipboard-check.mjs — a yellow clipboard with a steel clip and a green tick on its page
import { P, T, draw, box, poly } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('Y', box(3.8, 4, 16.4, 17.6, 2), { w: 1.55 }), P('W', box(6.2, 7, 11.6, 12, 0.6), { w: 1.1, inner: true, cls: 'wm-a' }),
    P('K', poly([[7.6, 3.6], [10, 3.6], [10.6, 1.9], [13.4, 1.9], [14, 3.6], [16.4, 3.6], [16.4, 7], [7.6, 7]], 0.6), { w: 1.4 }),
    T('G', 'M8.8 13.4L11.2 15.8L15.6 10.8', { t: 2.9, inner: true, cls: 'wm-s' }),
  ], { order: 'YKWG' })
}
