// forge/hand/brutal/video-off.mjs — a whole camcorder under a red slash
import { P, C, draw, box, poly, slash } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('T', poly([[15.6, 10.8], [21.6, 7], [21.6, 17], [15.6, 13.2]], 0.9), { w: 1.55 }),
    P('B', box(2.2, 5.8, 14, 12.4, 2.6), { w: 1.55, in: [C('W', box(5, 8.4, 3.2, 1.8, 0.9))] }),
    slash(),
  ], { order: 'BT' })
}
