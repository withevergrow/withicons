// forge/hand/brutal/rangoli-pattern.mjs — a round floor rangoli: scalloped pink rim, yellow field, eight sky petals and a red heart flower.
import { P, spin, C, scallop, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('PYBR', [
  { s: scallop(12, 12, 9.7, 0.55, 16), c: 'P' },
  { s: C(12, 12, 7.8), c: 'Y', in: true, o: 1.1 },
  { s: spin(P('M12 11C10 8.9 9.9 6.8 12 4.4C14.1 6.8 14 8.9 12 11Z'), 8).map(o => ({ ...o, u: true })), c: 'B', in: true, o: 1 },
  { s: C(12, 12, 2.4), c: 'R', in: true, o: 1 },
  { s: C(12, 12, 0.7), c: 'W', bare: true },
], { w: 1.2 })
