// forge/hand/brutal/cassette-tape.mjs — a mixtape: striped label, two reels, the tape foot
import { art, ci, rr, pg, P, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  P('O', rr(2.2, 4.4, 19.6, 15.4, 2.2)),
  P('K', pg('7.2,19.8 8.6,15.6 15.4,15.6 16.8,19.8', 0.4)),
  P('W', rr(4.6, 6.6, 14.8, 7.6, 1.1), { w: 1.15 }),
  F('P', 'M0 6 H24 V8.6 H0 Z'),
  P('K', ci(8.6, 11.1, 1.75), { w: 1.15 }),
  P('K', ci(15.4, 11.1, 1.75), { w: 1.15 }),
], 'OWKP')
