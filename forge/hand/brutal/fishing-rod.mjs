// forge/hand/brutal/fishing-rod.mjs — a bent rod with reel and line, a fish on the hook
import { art, ci, pg, P, T, L, I } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.35, [
  L('M19.6 3.4 V12', 0.95),
  T('N', 'M3.4 20.6 L12 10 C14.4 7 16.6 4.6 19.4 3.2', 2.3),
  T('R', 'M3.4 20.6 L6.4 16.9', 3.2),
  P('K', ci(11.6, 14.4, 2.2), { w: 1.2 }),
  P('T', pg('17.6,18.4 16.6,22 19.6,20.6 22.6,22 21.6,18.4', 0.5), { w: 1.2 }),
  P('T', 'M19.6 10.6 C22.2 12.6 22.4 16.6 19.6 19.8 C16.8 16.6 17 12.6 19.6 10.6 Z', { w: 1.25 }),
  I(ci(19.2, 13.6, 0.7)),
], 'NTKR')
