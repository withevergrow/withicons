// forge/hand/brutal/file-scan.mjs — a document held between scanner corners
import { art, pg, P, L } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.35, [
  P('B', [['M3.4 7.2 V5 Q3.4 3.4 5 3.4 H7', 2.6], ['M17 3.4 H19 Q20.6 3.4 20.6 5 V7.2', 2.6], ['M20.6 16.8 V19 Q20.6 20.6 19 20.6 H17', 2.6], ['M7 20.6 H5 Q3.4 20.6 3.4 19 V16.8', 2.6]]),
  P('W', pg('7.2,4.6 13.2,4.6 16.8,8.2 16.8,19.4 7.2,19.4', 1.1)),
  P('Y', pg('12.8,4.6 16.8,8.6 12.8,8.6', 0.3), { in: 1, w: 1.15 }),
  L('M9.7 12 H14.3 M9.7 15.2 H12.8', 1.1),
], 'WBY')
