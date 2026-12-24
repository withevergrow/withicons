// forge/hand/brutal/rolling-pin.mjs — a wooden rolling pin with turned red handles and a floury shine.
import { P, R, rot, draw } from '../../styles/_brutal-hand-3.mjs'

const q = s => rot(s, -45)
export default () => draw('NRC', [
  { s: q(R(-2, 9.8, 7.6, 4.4, 2).concat(R(18.4, 9.8, 7.6, 4.4, 2))), c: 'R' },
  { s: q(R(4.4, 7, 15.2, 10, 1.7)), c: 'N' },
  { t: q(P('M7.2 9.5H13.4M15.8 9.5H16.2')), w: 1.3, c: 'C', bare: true },
  { i: q(P('M7.4 14.4H11.6M14.2 14.4H16.4')), w: 1 },
], { w: 1.35, at: [0.94, 0, 0] })
