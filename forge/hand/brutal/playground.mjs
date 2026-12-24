// forge/hand/brutal/playground.mjs: play tower with a pitched roof, ladder rungs and a sweeping red slide
import { draw, s, t, r } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  t('M5.6 6.4V21M12.2 6.4V21M5.6 15.8H12.2M5.6 19.2H12.2', 'K', 3.1, { w: 1 }),
  t('M12.4 11.4C17 11.4 15.6 19.8 21 19.8', 'R', 4.6), s(r(3.6, 10, 10.6, 3, 1), 'B'),
  s('M8.9 2.4L15 7.4H2.8Z', 'Y'),
], { w: 1.4, c: 'RYBK' })
