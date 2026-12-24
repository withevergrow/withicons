// forge/hand/brutal/shower-head.mjs — a wall arm, a domed head and falling water
import { art, rr, drop, P, T, S } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  T('K', 'M3.2 3.6 H8.6 A4 4 0 0 1 12.6 7.6 V9', 2.7),
  P('K', 'M5.6 13 A7 6.2 0 0 1 19.6 13 Z'),
  P('B', rr(4.4, 11.9, 16.4, 2.4, 1.1)),
  S(P('T', [drop(7.2, 18.6, 1.5), drop(18, 18.6, 1.5), drop(12.6, 20, 1.5)], { w: 1.15 })),
], 'KTB')
