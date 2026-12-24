// forge/hand/brutal/thermometer-sun.mjs: hot thermometer with its red bulb full, and a sun
import { draw, s, t, l, b, A, c, r } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  A(t('M8.4 3V5.2M3.4 5.2L5 6.8M2.4 11.2H4.4M3.4 17.2L5 15.6M8.4 19.4V17.4', 'O', 3.1, { w: 0.9 })), A(s(c(9, 11.2, 3.3), 'Y')),
  s('M13.6 5.4A3 3 0 0 1 19.6 5.4V12.6A5 5 0 1 1 13.6 12.6Z', 'W'), b(r(15.5, 6, 2.2, 10, 1.1) + c(16.6, 16.6, 2.7), 'R'), l('M18 7.6H19.4M18 10.4H19.4', 1),
], { c: 'WRYO' })
