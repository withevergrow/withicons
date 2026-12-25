// forge/hand/brutal/door-lock.mjs — a panelled door secured with a padlock
import { art, ci, rr, pg, dot, P, L, I, F, S } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.45, [
  P('N', pg('4.2,2.8 16.6,2.8 16.6,20 4.2,20', 0.9)),
  L(rr(6.9, 5.6, 7, 4.6, 0.6), 1),
  F('Y', [[dot(7, 13.6), 2]], { free: 1 }),
  S(P('K', [['M13 14.4 V12.8 A3.1 3.1 0 0 1 19.2 12.8 V14.4', 2.3]], { w: 1.15 }), P('Y', rr(11, 13.8, 10.2, 7.8, 1.6)), I([ci(16.1, 17, 1), ['M16.1 17 V19.2', 1]])),
], 'NYK')
