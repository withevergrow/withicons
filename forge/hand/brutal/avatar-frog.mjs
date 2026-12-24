// forge/hand/brutal/avatar-frog.mjs: wide green frog face, raised eyes with white and pupils, a broad smile and blush
import { draw, s, i, l, b, c, e } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  s(c(6.9, 7.3, 3.9), 'G'), s(c(17.1, 7.3, 3.9), 'G'), s(e(12, 14.3, 9.4, 6.9), 'G'),
  i(c(6.9, 7, 2.1), 'W'), i(c(17.1, 7, 2.1), 'W'), b(c(7.3, 7.2, 1.05) + c(16.7, 7.2, 1.05)),
  b(e(5.7, 15.3, 1.4, 0.95) + e(18.3, 15.3, 1.4, 0.95), 'P'), b(c(10.9, 11.6, 0.5) + c(13.1, 11.6, 0.5)),
  l('M7.8 14.6C9.4 18 14.6 18 16.2 14.6', 1.35),
], { c: 'GPW' })
