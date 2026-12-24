// forge/hand/brutal/hand-metal.mjs — the horns: index and little finger up, thumb over the curled two
import { art, rr, P } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.45, [
  P('B', rr(7, 18.8, 10, 3, 1.1)),
  P('F', [['M6.8 4 V12', 3.5], ['M17.2 4 V12', 3.5], 'M5.05 9 H18.95 V14.4 C18.95 17.6 16.6 19.6 13.8 19.6 H10.2 C7.2 19.6 5.05 17.4 5.05 14.4 Z']),
  P('F', [['M10.3 9 V12.4', 3.4]], { w: 1.25 }),
  P('F', [['M13.7 9 V12.4', 3.4]], { w: 1.25 }),
  P('F', [['M8 14.7 C9.6 15.1 11.2 14.8 13.6 13.9', 3.3]], { w: 1.25 }),
], 'FB')
