// forge/hand/brutal/golf.mjs — the flag in the cup on a green mound, ball beside it
import { art, ci, el, pg, P, T, I } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  P('G', 'M2.4 19.6 C2.4 16.6 7 15 12 15 C17 15 21.6 16.6 21.6 19.6 C21.6 21 20.6 21.4 19.4 21.4 H4.6 C3.4 21.4 2.4 21 2.4 19.6 Z'),
  I(el(8.6, 18.1, 2.6, 0.95)),
  P('R', pg('8.6,2.6 19.4,6.2 8.6,10', 0.6)),
  T('K', 'M8.6 3 V17.6', 2.3),
  P('W', ci(16.6, 16.4, 2.5)),
  I([ci(15.9, 16, 0.42), ci(17.4, 15.8, 0.42), ci(16.8, 17.3, 0.42)]),
], 'GRKW')
