// forge/hand/brutal/avatar-koala.mjs: grey koala with big pink-lined round ears and its large oval nose
import { draw, s, l, b, A, c, e } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  s(c(5.5, 7.8, 3.7), 'K'), s(c(18.3, 7.8, 3.7), 'K'), b(c(5.3, 7.7, 1.8) + c(18.5, 7.7, 1.8), 'P'),
  s(e(12, 13.2, 7.5, 7.7), 'K'), b(e(7.2, 16, 1.3, 0.9) + e(16.8, 16, 1.3, 0.9), 'P'),
  A(b(c(8, 12.4, 1.05) + c(16, 12.4, 1.05))), l('M10 18.2C11.2 19.2 12.8 19.2 14 18.2', 1.1),
  b(e(12, 13.9, 1.75, 2.6)), b(e(11.5, 12.6, 0.45, 0.75), 'W'),
])
