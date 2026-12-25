// forge/hand/brutal/roller-coaster.mjs — a coaster car cresting the hill on a timber trestle
import { art, ci, pg, P, L, S } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.35, [
  P('N', 'M2.6 15.4 C5.4 15 5.6 8 9.2 8 C12.8 8 12.4 16.4 15.4 16.4 C17.6 16.4 17.8 12.2 21.4 12 V21.2 H2.6 Z'),
  L('M6 11 V21 M10.4 9 V21 M14.6 16 V21 M18.6 14 V21 M6 21 L10.4 15 M10.4 21 L6 15 M14.6 21 L10.4 15', 0.85, { in: 1 }),
  P('B', [['M2.6 15.4 C5.4 15 5.6 8 9.2 8 C12.8 8 12.4 16.4 15.4 16.4 C17.6 16.4 17.8 12.2 21.4 12', 2.5]], { w: 1.2 }),
  S(P('F', [ci(7.4, 3.5, 1.7), ci(11.2, 3.5, 1.7)], { w: 1.15 }), P('R', pg('4.2,4.6 14.6,4.6 13.4,8.6 5.4,8.6', 1.1))),
], 'RBNF')
