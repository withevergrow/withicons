// forge/hand/brutal/wand.mjs — a magic wand with a gold star tip, a white cap and sparkles
import { P, C, I, draw, box, star, spark, turn } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('V', turn(box(2.6, 12.2, 13.6, 3.7, 0.9), -45, 9.4, 14), { in: [C('W', turn(box(2.6, 12, 3, 4, 0), -45, 9.4, 14)), I(turn('M5.6 12.4V15.7', -45, 9.4, 14), { w: 1.1 })] }),
    P('Y', star(14.6, 8.8, 6.4, 0.52, 5, 0.9, -80), { w: 1.5, cls: 'wm-a' }),
    P('P', spark(4.6, 7, 3, 0.36), { w: 1.1, cls: 'wm-s' }), P('T', spark(20, 18.8, 2.7, 0.36), { w: 1.1, cls: 'wm-s' }),
  ], { order: 'YVPT', x: -0.2 })
}
