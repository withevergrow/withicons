// forge/hand/brutal/move.mjs — a four-way arrow cut as one clean solid shape over a yellow pad.
import { P, C, R, spin, draw } from '../../styles/_brutal-hand-3.mjs'

const arm = P('M9.9 9.9V6.7H8.1Q7.4 6.4 7.9 5.8L11.4 2.1Q12 1.6 12.6 2.1L16.1 5.8Q16.6 6.4 15.9 6.7H14.1V9.9')
export default () => draw('BY', [
  { s: R(6.9, 6.9, 10.2, 10.2, 1.4), c: 'Y' },
  { s: [{ p: spin(arm, 4).flatMap(o => o.p), z: true }], c: 'B' },
  { s: C(12, 12, 1.9), c: 'Y', o: 1.1 },
], { w: 1.4 })
