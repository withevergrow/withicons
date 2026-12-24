// forge/hand/brutal/ring-box.mjs — an open jewel box with a gold ring and a big sky diamond on a cream cushion.
import { P, C, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('RYTCP', [
  { s: P('M5 1.9H19C20 1.9 20.6 2.6 20.6 3.6L21 14H3L3.4 3.6C3.4 2.6 4 1.9 5 1.9Z'), c: 'R' },
  { s: P('M5.6 4H18.4L18.8 16H5.2Z'), c: 'C', in: true, o: 1 },
  { t: C(12, 13, 4), w: 3.4, c: 'Y' },
  { s: P('M9.6 3.8H14.4L16.8 6.6L12 11.2L7.2 6.6Z'), c: 'T' }, { i: P('M7.8 6.6H16.2'), w: 0.9 },
  { s: R(2, 13.6, 20, 7.9, 1.6), c: 'R' }, { s: P('M0 0H24V15.8H0Z'), c: 'P', in: true, o: 1.1 },
  { s: R(10.4, 15, 3.2, 3, 0.8), c: 'Y' },
], { w: 1.25 })
