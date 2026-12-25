// forge/hand/brutal/bomb.mjs: round bomb with a short fuse and a big orange spark
import { draw, s, t, l, b, c, rot, star } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([t('M13.6 8.2C15 5.6 16.4 5 18.2 5', 'N', 3), s(c(9.8, 14, 7.6), 'V'), s(rot(13.2, 6.4, 45, 0, 0, 4, 0, 4, 2.8, 0, 2.8), 'K', { w: 1.3 }), l('M5.6 13.4A4.6 4.6 0 0 1 8.4 10', 1.4, { fill: 'W' })],
  { c: 'VNK', s: [s(star(18.2, 5.7, 4, 0.55, 7), 'O', { w: 1.25 }), b(c(18.2, 5.7, 1.1), 'Y')] })
