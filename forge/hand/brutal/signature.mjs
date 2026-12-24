// forge/hand/brutal/signature.mjs — a paper slip with a flowing blue signature on its line and the pen just finishing.
import { P, R, rot, mv, draw } from '../../styles/_brutal-hand-3.mjs'

const pen = s => mv(rot(P(s), 36, 0, 0), 13.4, 14.6)
export default () => draw('YBWK', [
  { s: R(2, 7, 18.4, 14.6, 1.5), c: 'W' },
  { t: P('M4.6 15.4C7.6 14 9.2 11 8 10.2C6.6 9.4 5.8 15.6 7.4 16C8.8 16.2 9.2 13.2 10.2 13.4C11.2 13.6 10.4 16 11.8 15.8'), w: 1.5, c: 'B', bare: true },
  { i: P('M5 18.9H16.6'), w: 1.05, out: true, flat: true, g: 'a' },
  { s: pen('M-1.9 -11.4Q-1.9 -13 0 -13Q1.9 -13 1.9 -11.4V-4.4L0 0L-1.9 -4.4Z'), c: 'Y' },
  { s: pen('M-4 -4.6H4V1H-4Z'), c: 'K', in: true, o: 1 },
  { s: pen('M-4 -15H4V-10H-4Z'), c: 'B', in: true, o: 1 },
], { w: 1.25 })
