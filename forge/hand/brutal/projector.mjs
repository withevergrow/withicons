// forge/hand/brutal/projector.mjs: a projector throwing a yellow beam from its blue lens
import { draw, s, t, i, l, A, c, r } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  A(t('M10.4 5.4L11.6 7M15.4 3.2V5.4M20.4 5.4L19.2 7', 'Y', 3.2, { w: 0.95 })), s(r(4.4, 16.6, 3, 4, 0.9), 'V'), s(r(16.6, 16.6, 3, 4, 0.9), 'V'),
  s(r(2.2, 9.2, 19.6, 9, 2.2), 'K'), l('M5 12.2H8.4M5 15.2H8.4', 1.35), A(s(c(15.2, 13.6, 4.3), 'V', { inner: 1 })), A(i(c(15.2, 13.6, 2.4), 'T')), A(l('M13.9 13.4A1.4 1.4 0 0 1 15 12.3', 0.9, { fill: 'W' })),
], { c: 'KTYV' })
