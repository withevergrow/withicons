// forge/hand/brutal/lighthouse.mjs — a striped tower with gallery, lit lamp and two beams on a rock
import { art, rr, pg, P, S } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.35, [
  P('Z', 'M3.4 21.4 C3.4 18.8 6 18 12 18 C18 18 20.6 18.8 20.6 21.4 Z'),
  P('W', pg('9.4,9.6 14.6,9.6 16.6,20 7.4,20', 0.4)),
  P('R', 'M0 9 H24 V12.9 H0 Z M0 15.4 H24 V18.4 H0 Z', { in: 1, w: 1.1 }),
  P('Y', rr(9.8, 5, 4.4, 4, 0.4)),
  P('K', rr(7.8, 8.4, 8.4, 2.2, 0.8)),
  P('R', pg('12,1.4 15.8,5.4 8.2,5.4', 0.6)),
  S(P('Y', [pg('8,5.9 2.2,3.2 2.2,10 8,7.9', 0.4), pg('16,5.9 21.8,3.2 21.8,10 16,7.9', 0.4)])),
], 'RWYKZ')
