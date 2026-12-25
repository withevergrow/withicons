// forge/hand/brutal/abacus.mjs — a counting frame with bright beads on two rods
import { art, rr, P, L } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.35, [
  P('N', rr(2.4, 3, 19.2, 18, 2)),
  P('W', rr(4.8, 5.4, 14.4, 13.2, 0.7), { w: 1.15 }),
  L('M4.8 9 H19.2 M4.8 15 H19.2', 1),
  P('R', [rr(5.8, 6.7, 3, 4.6, 1.2), rr(8.8, 6.7, 3, 4.6, 1.2)], { w: 1.1 }),
  P('Y', [rr(15.2, 6.7, 3, 4.6, 1.2), rr(5.8, 12.7, 3, 4.6, 1.2)], { w: 1.1 }),
  P('B', [rr(12.2, 12.7, 3, 4.6, 1.2), rr(15.2, 12.7, 3, 4.6, 1.2)], { w: 1.1 }),
], 'NRYBW')
