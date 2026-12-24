// forge/hand/brutal/drone.mjs: quadcopter from the front: spinning rotors, red body, slung camera and landing legs
import { draw, s, t, i, l, A, c, r } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  t('M8 14L5.4 20.4M16 14L18.6 20.4', 'K', 3), t('M5 9.4L9 11M19 9.4L15 11', 'K', 3.3),
  s(r(3.6, 5.6, 2.8, 4.6, 0.8), 'K'), s(r(17.6, 5.6, 2.8, 4.6, 0.8), 'K'), A(s(r(1.6, 3.6, 7.2, 2.6, 1.3), 'T', { w: 1.2 })), A(s(r(15, 3.6, 7.2, 2.6, 1.3), 'T', { w: 1.2 })),
  s(r(6.6, 8.6, 10.8, 6.6, 3), 'R'), s(c(12, 15.6, 3), 'W'), i(c(12, 15.6, 1.2), 'B', 1), l('M9.6 11H10.6M13.4 11H14.4', 1.4, { fill: 'Y' }),
], { w: 1.35, c: 'RTKW' })
