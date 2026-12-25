// forge/hand/brutal/lunar-drum.mjs — a squat red festival drum with gold studs, a gold medallion and two red-tipped sticks.
import { P, C, E, join, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('RYCN', [
  { s: P('M3.2 10C1.8 13.2 2 17 3.8 19.6C8 22.4 16 22.4 20.2 19.6C22 17 22.2 13.2 20.8 10Z'), c: 'R' },
  { s: join(C(4.9, 14.6, 0.75), C(7.4, 16, 0.75), C(16.6, 16, 0.75), C(19.1, 14.6, 0.75)), c: 'Y', bare: true },
  { s: C(12, 17.2, 2.4), c: 'Y' },
  { s: E(12, 10, 9.4, 4.1), c: 'Y' }, { s: E(12, 9.7, 7.6, 2.7), c: 'C', in: true, o: 1.1 },
  { t: P('M10.4 9L4.2 2.8M13.6 9L19.8 2.8'), w: 3, c: 'N' },
  { s: C(10.4, 9, 1.8), c: 'R' }, { s: C(13.9, 9, 1.8), c: 'R' },
], { w: 1.2 })
