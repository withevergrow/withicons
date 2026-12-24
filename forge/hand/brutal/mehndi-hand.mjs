// forge/hand/brutal/mehndi-hand.mjs — a hennaed palm: mandala on the palm, stained fingertips, vine dots and a gold bangle.
import { P, C, R, join, spin, draw } from '../../styles/_brutal-hand-3.mjs'

const fingers = P('M5.7 12.4L5 7.6M9.1 12L8.7 4.6M12.5 12L12.7 3.9M15.8 12.4L16.7 6M14.6 17L20.2 12.2')
const palm = P('M4.05 11.6H17.45L18 15C17.6 17.4 16.2 19.4 14.6 20.4H7.4C5.4 19.4 4.4 17 4.2 14.6Z')

export default () => draw('FRY', [
  { s: palm, t: fingers, w: 4.55, c: 'F' },
  { s: C(4.95, 6.4, 1.9).concat(C(8.65, 3.5, 1.9), C(12.7, 2.8, 1.9), C(16.85, 4.9, 1.9)), c: 'R', in: true, o: 0.7 },
  { i: P('M5.45 10.4h.01M8.9 7.8h.01M12.6 7.2h.01M16.2 9.3h.01M18.6 13.5h.01M8.95 10h.01M12.55 9.4h.01'), dot: 0.5 },
  { s: join(spin(C(10.9, 12.3, 1.25), 7, 10.9, 14.6), C(10.9, 14.6, 2.4)), c: 'R', o: 0.9, g: 'a', flat: true },
  { s: C(10.9, 14.6, 1.2), c: 'Y', o: 0.8, g: 'a' },
  { s: R(5, 18.7, 12, 3.3, 1.3), c: 'Y' }, { i: P('M8 20.35h.01M11 20.35h.01M14 20.35h.01'), dot: 0.5 },
], { w: 1.2, hex: { R: '#C4472F' } })
