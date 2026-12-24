// forge/hand/brutal/boxing-glove.mjs — a red boxing glove, thumb tucked, white laced cuff
import { art, rr, P, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.5, [
  P('W', rr(7.2, 16, 10.4, 5.4, 1.2)),
  F('Y', 'M0 18.2 H24 V19.6 H0 Z'),
  P('R', 'M6.6 17 C6.6 14.6 5.4 13 5.4 9.6 C5.4 5.2 8.6 2.6 12.8 2.6 C17.4 2.6 20.4 5.4 20.4 9.6 C20.4 13 18.4 14.6 18.2 17 Z'),
  P('R', 'M4.6 8 C6.4 6.6 8.4 7.2 9.6 8.8 C10.8 10.2 13 9.6 13.2 11.6 C13.4 13.8 10.6 14.6 8.4 14 C5.4 13.4 2.4 10.2 4.6 8 Z'),
  F('W', [['M12.4 5.2 C14.4 5 16 5.6 17 6.9', 1.2]], { free: 1 }),
], 'RWY')
