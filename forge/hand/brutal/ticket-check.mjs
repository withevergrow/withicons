// forge/hand/brutal/ticket-check.mjs — a perforated ticket with a big check on the main half
import { art, P, L, S } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.5, [
  P('O', 'M4.4 5 H19.6 Q21.4 5 21.4 6.8 V9.2 A2.8 2.8 0 0 0 21.4 14.8 V17.2 Q21.4 19 19.6 19 H4.4 Q2.6 19 2.6 17.2 V14.8 A2.8 2.8 0 0 0 2.6 9.2 V6.8 Q2.6 5 4.4 5 Z'),
  P('Y', 'M15.6 0 H24 V24 H15.6 Z', { in: 1 }),
  S(L('M7 12.2 L9.4 14.6 L13 9.8', 1.7)),
], 'OYG')
