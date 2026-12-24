// forge/hand/brutal/lamp-ceiling.mjs — a pendant lamp hanging from its rose, bulb lit, rays below
import { art, ci, rr, P, T, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  T('K', 'M12 2.4 V8', 2.1, { w: 1.15 }),
  P('K', rr(7.8, 1.6, 8.4, 2.6, 1.1)),
  P('O', ci(12, 15, 2.7), { w: 1.25 }),
  P('Y', 'M3.2 14.4 C3.2 9.6 7 6.6 12 6.6 C17 6.6 20.8 9.6 20.8 14.4 Q20.8 15 20 15 H4 Q3.2 15 3.2 14.4 Z'),
  F('W', [['M6.2 12.2 C6.8 10.6 8 9.6 9.6 9.1', 1.15]]),
  P('Y', [['M12 20.2 V21.2', 2.1], ['M6.8 18.6 L6 20.2', 2.1], ['M17.2 18.6 L18 20.2', 2.1]], { w: 1.15 }),
], 'YKO')
