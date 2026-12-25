// forge/hand/brutal/salad.mjs — a blue bowl heaped with leaves, tomato, cucumber and half an egg
import { P, C, I, draw, ell } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('G', 'M4 12.6C1.8 9 3.4 5 6.8 3.4C10 4.6 11 8.6 9.4 12.6Z', { in: [I('M6.6 6.6L6.8 12', { w: 1 })] }),
    P('G', 'M14.6 12.6C13 9 14 4.8 17.4 3C21 4.6 22 9 20 12.6Z', { in: [I('M17.4 6.2V12', { w: 1 })] }),
    P('W', 'M8.4 12.6C7.6 8 9.4 3.6 12 3.6C14.6 3.6 16.4 8 15.6 12.6Z', { in: [P('Y', ell(12, 9.4, 1.9), { w: 1, inner: true, cls: 'wm-a' })] }),
    P('R', ell(7.4, 11.6, 2.9), { cls: 'wm-a' }), P('R', ell(16.8, 11.8, 2.8), { cls: 'wm-a' }),
    C('W', ell(6.6, 10.2, 0.7, 0.55)), C('W', ell(16, 10.4, 0.7, 0.55)),
    P('B', 'M2 12.4H22C22 16.4 19.8 19.2 16.4 20.4V21.4H7.6V20.4C4.2 19.2 2 16.4 2 12.4Z', { in: [C('T', 'M3 14.6H21L20.2 16.6H3.8Z')] }),
  ], { w: 1.3, order: 'GRBYT' })
}
