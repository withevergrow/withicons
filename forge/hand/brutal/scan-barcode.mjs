// forge/hand/brutal/scan-barcode.mjs: a printed barcode label framed by scanner corners with a red scan line
import { draw, s, t, b, A, r } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  t('M2.8 7.4V5A2.2 2.2 0 0 1 5 2.8H7.4M16.6 2.8H19A2.2 2.2 0 0 1 21.2 5V7.4M21.2 16.6V19A2.2 2.2 0 0 1 19 21.2H16.6M7.4 21.2H5A2.2 2.2 0 0 1 2.8 19V16.6', 'B', 3.4),
  s(r(4.8, 6.8, 14.4, 10.4, 1), 'W'), A(b(r(6.8, 8.6, 1.4, 6.8, 0.1) + r(9.1, 8.6, 0.8, 6.8, 0.1) + r(10.9, 8.6, 1.8, 6.8, 0.1) + r(13.7, 8.6, 0.8, 6.8, 0.1) + r(15.5, 8.6, 1.6, 6.8, 0.1))),
  t('M3.8 12H20.2', 'R', 2.7, { w: 0.85 }),
], { c: 'BWR' })
