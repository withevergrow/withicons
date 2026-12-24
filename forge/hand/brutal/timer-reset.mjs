// forge/hand/brutal/timer-reset.mjs: stopwatch with an anticlockwise reset badge
import { draw, s, t, l, A, c, reset } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([t('M11.2 4V6.4M17 6.8L18 5.8', 'K', 3.2), t('M9 3H13.4', 'R', 3.6), s(c(11.2, 13.2, 7.8), 'W'), A(l('M11.2 13.2V9.2M11.2 13.2L8.6 14.8', 1.4)), l('M4.9 13.2H5.8', 1.1)],
  { c: 'WRKG', s: reset(17.2, 17, 'G') })
