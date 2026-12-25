// forge/hand/brutal/microscope.mjs — a blue microscope: tilted eyepiece tube, curved arm, stage and heavy base
import { P, T, C, draw, box, turn } from '../../styles/_brutal-hand-2.mjs'
const t = d => turn(d, -28, 9.6, 8.4)
export default function render() {
  return draw([
    T('B', 'M13.4 6.6C17.6 7.6 19.4 10.4 19 13.4C18.6 16 17.2 17.8 15 19', { t: 4.4, p: 1.05 }),
    P('K', t(box(8, 1.6, 3.2, 3, 0.7)), { w: 1.3, cls: 'wm-a' }), P('Y', t(box(8.2, 11.4, 2.8, 2.6, 0.5)), { w: 1.3, cls: 'wm-a' }),
    P('B', t(box(6.9, 4.2, 5.4, 7.8, 0.9)), { w: 1.4, cls: 'wm-a', in: [C('W', t(box(8.1, 5.6, 1.2, 4.8, 0.6)))] }),
    P('K', box(4.6, 15, 10, 2.4, 0.8), { w: 1.3 }), P('B', box(3, 19, 18, 2.6, 1.1), { w: 1.4 }),
  ], { order: 'BKY' })
}
