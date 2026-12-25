// forge/hand/brutal/library.mjs — three books on a wooden shelf, the last one leaning
import { P, C, I, draw, box, turn } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('B', turn(box(14.2, 4.4, 4.6, 14.2, 0.6), -14, 14.2, 18.6), { cls: 'wm-a', in: [C('W', turn('M14.2 7.4H18.8V9.4H14.2Z', -14, 14.2, 18.6)), I(turn('M14.2 7.4H18.8M14.2 9.4H18.8', -14, 14.2, 18.6), { w: 1 })] }),
    P('R', box(3.4, 3, 4.8, 15.8, 0.6), { in: [C('Y', box(3.4, 6, 4.8, 2.6, 0)), I('M3.4 6H8.2M3.4 8.6H8.2', { w: 1 })] }),
    P('G', box(8.2, 6, 4.6, 12.8, 0.6), { in: [I('M8.2 9H12.8M8.2 15.6H12.8', { w: 1 })] }),
    P('N', box(2, 18.6, 20, 2.8, 0.7), { w: 1.3 }),
  ], { order: 'RGBNY' })
}
