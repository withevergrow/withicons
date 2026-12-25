// forge/hand/brutal/sim-card.mjs — a SIM with its gold contact pads
import { art, rr, pg, P, L } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.5, [
  P('B', pg('4.8,2.8 14,2.8 19.4,8.2 19.4,21.4 4.8,21.4', 1.6)),
  P('Y', rr(7.4, 10.6, 9.4, 7.8, 1.6), { w: 1.25 }),
  L('M7.4 14.5 H10 M14.2 14.5 H16.8 M12.1 10.6 V12.4 M12.1 16.6 V18.4', 1),
  L(rr(10.1, 12.6, 4, 3.8, 0.9), 1),
], 'BY')
