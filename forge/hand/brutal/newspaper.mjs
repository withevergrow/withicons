// forge/hand/brutal/newspaper.mjs — a folded newspaper: bold headline, colour photo and columns of text
import { P, I, draw, box } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('K', 'M2.2 9.4A1.2 1.2 0 0 1 3.4 8.2H7V20.6H4.6A2.4 2.4 0 0 1 2.2 18.2Z', { w: 1.4 }),
    P('W', 'M7.8 3.4H20.4A1.4 1.4 0 0 1 21.8 4.8V18.2A2.4 2.4 0 0 1 19.4 20.6H4.6C5.8 20.4 6.4 19.6 6.4 18.4V4.8A1.4 1.4 0 0 1 7.8 3.4Z', { w: 1.5 }),
    P('R', box(9, 6, 10.2, 2.6, 0.4), { w: 1, inner: true }), P('T', box(9, 11, 4.6, 4, 0.4), { w: 1.1, inner: true, cls: 'wm-a' }),
    I('M16 11.4H19.2M16 14.6H19.2M9 17.7H19.2', { w: 1.2 }),
  ], { order: 'WRTK' })
}
