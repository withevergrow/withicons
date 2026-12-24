// forge/hand/brutal/battery-low.mjs — an empty battery with one red cell left
import { P, draw, box } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('K', box(18.6, 9.4, 3.2, 5.2, 1.2), { w: 1.55 }),
    P('W', box(2, 6.4, 17, 11.2, 2.6), { w: 1.55 }),
    P('R', box(4.4, 8.8, 3.8, 6.4, 0.9), { w: 1.2, inner: true, cls: 'wm-a' }),
  ], { order: 'KR' })
}
