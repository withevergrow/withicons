// forge/hand/brutal/tablet-smartphone.mjs — a tablet with a phone standing in front
import { art, rr, P, L, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.45, [
  P('O', rr(2.6, 2.6, 14.8, 18.4, 2)),
  P('T', rr(4.8, 4.8, 10.4, 12.4, 0.6), { w: 1.15 }),
  F('W', [['M6.9 9.4 L9.3 7', 1]]),
  P('V', rr(12, 8.6, 9.6, 13, 1.8)),
  P('W', rr(13.9, 10.6, 5.8, 7.4, 0.5), { w: 1.15 }),
  L('M15.9 19.8 H17.7', 0.9),
], 'BOTG')
