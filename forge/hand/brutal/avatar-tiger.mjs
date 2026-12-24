// forge/hand/brutal/avatar-tiger.mjs — a tiger: round ears, tapered stripes, white cheeks and a pink nose
import { P, both, C, E, join, draw } from '../../styles/_brutal-hand-3.mjs'


export default () => draw('OWP', [
  { s: join(C(5.4, 5.9, 3.2), C(18.6, 5.9, 3.2)), c: 'O' }, { s: both(C(5.5, 6, 1.5)), c: 'W', bare: true },
  { s: P('M12 3.6C17.8 3.6 21 7.4 21 12.6C21 18 17.4 21.2 12 21.2C6.6 21.2 3 18 3 12.6C3 7.4 6.2 3.6 12 3.6Z'), c: 'O' },
  { s: join(E(9.4, 16.2, 3.3, 2.6), E(14.6, 16.2, 3.3, 2.6), E(12, 18, 2.6, 1.9)), c: 'W', bare: true, in: true },
  { s: both(E(8, 8.9, 1.5, 0.8, -12)), c: 'W', bare: true },
  { i: P('M10.9 3H13.1L12 8.6Z'), fill: true }, { i: both(P('M8 3.4L9.9 3L9.8 6.6Z')), fill: true },
  { i: both(P('M2 10.2V12.4L6.2 12.2ZM2.2 14.6L2.8 16.8L6 15.2Z')), fill: true },
  { i: P('M8.1 11.7h.01M15.9 11.7h.01'), dot: 1.05, out: true, flat: true, g: 'a' }, { s: join(C(8.45, 11.3, 0.36), C(16.25, 11.3, 0.36)), c: 'W', bare: true, g: 'a' },
  { s: P('M10.3 13.8H13.7L12 15.8Z'), c: 'P', o: 0.9 }, { i: P('M9.6 16.8C10.2 18.2 11.6 18.2 12 16.6C12.4 18.2 13.8 18.2 14.4 16.8'), w: 0.9 },
], { w: 1.4 })
