// forge/hand/brutal/motorcycle.mjs — a naked motorbike in profile: red tank and tail, steel engine and fork, yellow headlight, brown seat.
import { P, C, R, draw } from '../../styles/_brutal-hand-3.mjs'

const wheel = x => [{ s: C(x, 16.6, 4.2), c: 'K' }, { s: C(x, 16.6, 1.7), c: 'W', in: true, o: 0.9 }]
export default () => draw('RKYNW', [
  { t: P('M10 18.2H3.2'), w: 3, c: 'K' },
  ...wheel(5.8), ...wheel(18.4),
  { t: P('M18.4 16.6L15.4 6.4L12.6 5.2'), w: 3, c: 'K' },
  { s: R(8.2, 12.2, 6, 5.6, 1.4), c: 'K' }, { i: P('M9.8 14.4H12.6M9.8 16H12.6'), w: 0.8 },
  { s: P('M2.2 9.2L8.4 10.4L9.6 13.4L6 13.2Z'), c: 'R' },
  { s: P('M4.6 8.2H10V10.9H6.4Z'), c: 'N' },
  { s: P('M9.4 11.4C9 8.4 11 7.2 15 7.8L16.4 11.2L13.4 13H10Z'), c: 'R' },
  { s: C(18, 8.4, 2), c: 'Y' },
], { w: 1.05 })
