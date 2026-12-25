// forge/hand/brutal/spy.mjs: a banded fedora over round tinted glasses
import { draw, s, i, l, A, c, r } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  s('M6.8 9.8L8.2 4.6C8.7 2.9 10.4 2.6 12 3.7C13.6 2.6 15.3 2.9 15.8 4.6L17.2 9.8Z', 'K'), i('M7.3 7.4H16.7L17.4 10H6.6Z', 'R', 1.2), s(r(2.2, 9.4, 19.6, 2.8, 1.4), 'K'),
  A(l('M9.6 16.6C10.8 15.4 13.2 15.4 14.4 16.6', 1.6, { inner: 0 })), A(s(c(7, 17.2, 3.7), 'B')), A(s(c(17, 17.2, 3.7), 'B')), A(l('M5.2 17A1.9 1.9 0 0 1 6.8 15.4M15.2 17A1.9 1.9 0 0 1 16.8 15.4', 1, { fill: 'W' })),
])
