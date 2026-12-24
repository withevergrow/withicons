// forge/hand/brutal/contact-round.mjs — an address card: a person on a ringed page
import { art, ci, rr, P } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  P('K', [['M8 2.8 V6', 2.6], ['M16 2.8 V6', 2.6]]),
  P('Y', rr(3, 4.6, 18, 16.8, 2.4)),
  P('B', 'M6.4 24 V20 C6.4 16.8 8.6 15 12 15 C15.4 15 17.6 16.8 17.6 20 V24 Z', { in: 1, w: 1.25 }),
  P('F', ci(12, 11.2, 3.1), { w: 1.25 }),
  P('K', [['M8 2.8 V5.6', 2.6], ['M16 2.8 V5.6', 2.6]]),
], 'YFBK')
