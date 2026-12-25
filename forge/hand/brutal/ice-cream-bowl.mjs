// forge/hand/brutal/ice-cream-bowl.mjs — a sundae: three scoops, cherry, wafer and a footed glass bowl
import { art, ci, rr, pg, P, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  P('N', pg('15.4,4 18.4,1.8 20.4,4.4 16.6,12 13,10', 0.4)),
  P('P', ci(7, 9.4, 3.9)),
  P('C', ci(17, 9.4, 3.9)),
  P('T', ci(12, 7.8, 4.4)),
  P('R', ci(11.4, 2.9, 1.6), { w: 1.2 }),
  P('Y', rr(7.4, 19.4, 9.2, 2.4, 1.1)),
  P('B', 'M2.6 11.4 H21.4 C21.4 16.8 17.4 20 12 20 C6.6 20 2.6 16.8 2.6 11.4 Z'),
  F('T', [['M5.6 13.6 C6.2 15.4 7.2 16.6 8.8 17.4', 1.1]]),
], 'PTCNR')
