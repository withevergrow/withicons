// forge/hand/brutal/martini.mjs — a martini glass, one olive on a pick
import { art, ci, rr, pg, P, T, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  T('K', 'M12 12 V19.6', 2.6),
  P('K', rr(6.6, 18.8, 10.8, 2.7, 1.2)),
  P('W', pg('2.6,4.2 21.4,4.2 12,14.4', 0.7)),
  P('T', 'M0 7.1 H24 V16 H0 Z', { in: 1, w: 1.1 }),
  T('N', 'M9.4 10 L18.2 2', 2.1, { w: 1.1 }),
  P('G', ci(11.3, 8.4, 2.5), { w: 1.25 }),
  F('R', ci(10.6, 9, 0.85)),
], 'TGNRK')
