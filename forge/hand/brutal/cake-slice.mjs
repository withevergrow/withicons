// forge/hand/brutal/cake-slice.mjs — a layered wedge with dripping icing and a strawberry
import { art, pg, P } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  P('C', 'M2.8 12 L21 8.4 V19.4 Q21 20.8 19.6 20.8 H4.2 Q2.8 20.8 2.8 19.4 Z'),
  P('P', 'M0 15.4 H24 V17.6 H0 Z', { in: 1, w: 1.1 }),
  P('P', 'M2.8 11.6 L15.4 5.6 Q21 5.8 21 10 V12.2 Q20 13.8 18.8 12.4 Q17.4 11.4 16.4 12.8 Q15.2 15 13.8 13 Q12.6 11.4 11.4 12.8 Q10.2 14.4 9 12.8 Q7.8 11.6 6.6 13 Q4.4 15 2.8 13 Z'),
  P('R', 'M16.4 8.4 C13.6 7 12.8 4.6 14.2 3.4 C15.4 2.6 17.4 2.6 18.6 3.4 C20 4.6 19.2 7 16.4 8.4 Z', { w: 1.2 }),
  P('G', pg('13.8,3.2 16.4,1.2 19,3.2 16.4,4.4', 0.4), { w: 1.1 }),
], 'PCRG')
