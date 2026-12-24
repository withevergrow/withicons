// forge/hand/brutal/surprised.mjs: round yellow face, brows up, mouth wide open
import { draw, s, i, l, b, A, c, e } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  s(c(12, 12, 9.4), 'Y'), b(e(8.4, 10.6, 1.15, 1.6) + e(15.6, 10.6, 1.15, 1.6)), l('M6.8 7.2C7.4 6.4 8.4 6 9.4 6.2M17.2 7.2C16.6 6.4 15.6 6 14.6 6.2', 1.2),
  A(i(e(12, 16.4, 2.3, 2.7), 'R', 1.3)), b(e(6.2, 14, 1.2, 0.8) + e(17.8, 14, 1.2, 0.8), 'O'),
])
