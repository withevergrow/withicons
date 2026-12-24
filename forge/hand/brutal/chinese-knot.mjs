// forge/hand/brutal/chinese-knot.mjs — a lucky knot: a woven red diamond with side loops, a gold centre and bead, and a long tassel.
import { P, rot, C, R, join, draw } from '../../styles/_brutal-hand-3.mjs'

const o = s => rot(s, 45, 12, 9.4)
export default () => draw('RYO', [
  { t: P('M12 2.4V5'), w: 3, c: 'Y' },
  { t: join(C(4.7, 9.4, 1.8), C(19.3, 9.4, 1.8), C(7.6, 5.4, 1.4), C(16.4, 5.4, 1.4), C(7.6, 13.4, 1.4), C(16.4, 13.4, 1.4)), w: 3, c: 'R' },
  { s: P('M9.4 17.6H14.6L15.6 22.2H8.4Z'), c: 'R' }, { i: P('M12 18.6V22'), w: 0.95 },
  { s: o(R(7.6, 5, 8.8, 8.8, 0.8)), c: 'R' },
  { s: o(R(10.2, 0, 3.6, 24)), c: 'O', in: true, o: 1 }, { s: o(R(0, 7.6, 24, 3.6)), c: 'O', in: true, o: 1 },
  { s: o(R(10.2, 7.6, 3.6, 3.6)), c: 'Y', in: true, o: 1 },
  { s: C(12, 16.8, 1.8), c: 'Y' },
], { w: 1.15 })
