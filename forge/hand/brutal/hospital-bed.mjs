// forge/hand/brutal/hospital-bed.mjs — a hospital bed: raised back, pillow, blanket, wheels, red cross
import { art, ci, pg, P, S } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.35, [
  P('K', [['M3.2 7 V17.6', 2.4], ['M20.8 11.4 V17.6', 2.4], ['M3.2 16.8 H20.8', 2.4]]),
  P('W', pg('4.4,14.8 6.6,9.4 10.8,11.2 10.8,14.8', 0.8), { w: 1.25 }),
  P('T', 'M9.4 15.6 V13.4 Q9.4 11.4 11.4 11.4 H17.8 Q19.6 11.4 19.6 13.2 V15.6 Z'),
  P('B', [ci(5.8, 20.4, 1.7), ci(18.2, 20.4, 1.7)], { w: 1.2 }),
  S(P('R', 'M14 2 H16.6 V4.2 H18.8 V6.8 H16.6 V9 H14 V6.8 H11.8 V4.2 H14 Z', { w: 1.2 })),
], 'TKWRB')
