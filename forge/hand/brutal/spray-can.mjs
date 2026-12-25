// forge/hand/brutal/spray-can.mjs — a paint can with a label, nozzle and a burst of dots
import { art, rr, dot, heart, P, T, F, S } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  P('R', rr(6.6, 3, 4.4, 4.4, 0.9)),
  P('K', 'M3.6 10.6 C3.6 7.8 5.4 6.4 7 6.4 H10.6 C12.2 6.4 14 7.8 14 10.6 Z'),
  P('P', rr(3.2, 9.6, 11.2, 11.8, 1.5)),
  P('W', 'M0 13 H20 V17.6 H0 Z', { in: 1, w: 1.15 }),
  F('P', heart(8.8, 15.2, 1.25)),
  S(T('R', dot(14.6, 5.2), 2.7, { w: 1.1 }), T('Y', dot(18.8, 3), 2.9, { w: 1.1 }), T('B', dot(19.2, 7.6), 2.9, { w: 1.1 })),
], 'PKWR')
