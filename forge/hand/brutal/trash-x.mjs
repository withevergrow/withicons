// forge/hand/brutal/trash-x.mjs — a steel-lidded bin with a clear cross
import { art, rr, pg, P, T, L, S } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.5, [
  P('T', pg('4.8,7 19.2,7 17.9,21.4 6.1,21.4', 1.3)),
  T('K', 'M8.6 6 V4.4 Q8.6 2.4 10.6 2.4 H13.4 Q15.4 2.4 15.4 4.4 V6', 2.4, { w: 1.2 }),
  P('K', rr(3, 4.9, 18, 3.2, 1.3)),
  S(L('M9.5 11.8 L14.5 17.2 M14.5 11.8 L9.5 17.2', 1.6)),
], 'TK')
