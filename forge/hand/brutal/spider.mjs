// forge/hand/brutal/spider.mjs — a violet spider with banded legs, two bright eyes and a red mark on its back.
import { P, both, C, E, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('VRW', [
  { t: both(P('M10 10L6.6 7.4L6 2.8M9.6 11.6L4.8 10.6L1.9 7.4M9.4 13.4L4.8 14.6L2.2 18.4M10 15L7 18L6.6 21.8')), w: 2.7, c: 'V' },
  { s: E(12, 15.4, 5, 5.6), c: 'V' }, { s: P('M10.2 13.4H13.8L12.7 15.6L13.8 17.8H10.2L11.3 15.6Z'), c: 'R', bare: true },
  { s: E(12, 8.4, 4, 3.4), c: 'V' }, { s: both(C(10.2, 8.2, 1.25)), c: 'W', bare: true }, { i: P('M10.4 8.4h.01M13.6 8.4h.01'), dot: 0.55 },
], { w: 1, at: [0.95, 0, -0.1] })
