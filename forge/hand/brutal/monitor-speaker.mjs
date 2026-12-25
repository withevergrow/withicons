// forge/hand/brutal/monitor-speaker.mjs — a computer screen with a two-cone speaker in front
import { art, ci, rr, P, I, F, S } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  P('K', 'M6.6 14 H10.6 L11.2 20 H6 Z'),
  P('K', rr(3.6, 18.8, 10, 2.6, 1.2)),
  P('K', rr(2.2, 3, 16.6, 13.2, 2)),
  P('T', rr(4.4, 5.2, 12.2, 8.8, 0.6), { w: 1.15 }),
  F('W', [['M6.4 9.4 L8.8 7', 1]]),
  S(P('P', rr(12.6, 7.4, 9.2, 14.2, 1.8)), P('Y', ci(17.2, 11, 1.5), { w: 1.1 }), P('Y', ci(17.2, 16.7, 2.7), { w: 1.15 }), I(ci(17.2, 16.7, 0.75))),
], 'KTPY')
