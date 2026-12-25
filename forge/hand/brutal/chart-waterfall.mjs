// forge/hand/brutal/chart-waterfall.mjs — floating steps from the first total to the last
import { art, rr, P, T, L } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  L('M6 12 H11 M11 5 H16 M15 9.6 H20', 0.9),
  P('B', rr(3, 11.6, 4.2, 7.8, 0.7)),
  P('G', rr(7.8, 3.2, 4.2, 9, 0.7)),
  P('R', rr(12.6, 3.2, 4.2, 6.8, 0.7)),
  P('B', rr(17.4, 9.4, 4.2, 10, 0.7)),
  T('K', 'M3.2 20.4 H20.8', 2.5),
], 'BGRK')
