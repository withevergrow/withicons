// forge/hand/brutal/calendar-cog.mjs — a calendar page with a steel cog set on the corner
import { art, ci, rr, dot, gear, P, F, S } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.5, [
  P('W', rr(3, 4.8, 17.6, 16, 2.2)),
  P('R', 'M0 0 H24 V9.6 H0 Z', { in: 1 }),
  P('K', [['M7.8 3.4 V6.2', 2.6], ['M15.8 3.4 V6.2', 2.6]], { w: 1.25 }),
  F('K', [[dot(7.2, 13.2), 1.7], [dot(11, 13.2), 1.7], [dot(7.2, 17), 1.7]], { free: 1 }),
  S(P('K', gear(17.2, 17.2, 5.1, 3.7, 8)), P('W', ci(17.2, 17.2, 1.5), { w: 1.15 })),
], 'WRK')
