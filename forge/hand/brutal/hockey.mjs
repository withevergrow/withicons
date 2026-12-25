// forge/hand/brutal/hockey.mjs — a taped hockey stick and a puck
import { art, el, P } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  P('N', 'M17 2.6 L20 4 L13 18.4 Q11.8 20.8 9.4 20.8 H4 Q2.6 20.8 2.6 19.2 V18.4 Q2.6 16.8 4.2 16.8 H9 Q10 16.8 10.4 16 Z'),
  P('W', 'M4.6 14 H8.8 V24 H4.6 Z', { in: 1, w: 1.1 }),
  P('R', 'M13 1 L22 5.3 L20 9.4 L11 5 Z', { in: 1, w: 1.1 }),
  P('Z', 'M14.4 17 V19 C14.4 21.8 21.8 21.8 21.8 19 V17 Z'),
  P('K', el(18.1, 17, 3.7, 1.75)),
], 'NWRZ')
