// forge/hand/brutal/hand-grab.mjs — a grabbing hand seen from the back of the fingers: four curled, thumb tucked, cuff
import { art, rr, P } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  P('B', rr(7.6, 18.4, 10.6, 3.4, 1.1)),
  P('F', 'M5.6 11 H20.8 V13.4 C20.8 17 18.4 19.2 15.4 19.2 H11.4 C8.4 19.2 5.6 16.6 5.6 13.4 Z'),
  P('F', rr(16.9, 6.8, 3.9, 6.8, 1.9)),
  P('F', rr(6, 5.6, 3.8, 7.6, 1.9)),
  P('F', rr(9.6, 4.4, 3.8, 9, 1.9)),
  P('F', rr(13.3, 4.9, 3.8, 8.6, 1.9)),
  P('F', [['M4.4 12.6 C6 14.2 7.6 15.2 11.4 15.2', 3.4]]),
], 'FB')
