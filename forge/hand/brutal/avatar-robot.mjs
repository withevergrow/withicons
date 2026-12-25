// forge/hand/brutal/avatar-robot.mjs — a friendly robot: sky-blue head, screen face, bolt ears and a red antenna
import { P, both, C, R, join, draw } from '../../styles/_brutal-hand-3.mjs'


export default () => draw('TWYR', [
  { t: P('M12 3.4V7'), w: 2.2, c: 'Y' }, { s: C(12, 3.2, 1.9), c: 'R' },
  { s: join(R(1.6, 10.4, 5, 6.4, 1.4), R(17.4, 10.4, 5, 6.4, 1.4)), c: 'Y' },
  { s: R(4, 6.2, 16, 15.2, 3.8), c: 'T' },
  { s: R(6.4, 9, 11.2, 9.4, 2.4), c: 'W', o: 1.2 },
  { i: P('M9.3 12.6h.01M14.7 12.6h.01'), dot: 1.2, out: true, flat: true, g: 'a' }, { s: join(C(9.65, 12.2, 0.36), C(15.05, 12.2, 0.36)), c: 'W', bare: true, g: 'a' },
  { i: P('M9.8 15.4C10.8 16.6 13.2 16.6 14.2 15.4'), w: 1.1 },
], { w: 1.4, at: [0.94, -0.1, 0.1] })
