// forge/hand/brutal/piano.mjs: a run of piano keys under a red fallboard
import { draw, s, i, l, b, A, r } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  s(r(2.4, 3.6, 19.2, 16.8, 2), 'W'), i('M2.4 8V5.6A2 2 0 0 1 4.4 3.6H19.6A2 2 0 0 1 21.6 5.6V8Z', 'R', 1.45), l('M7.2 8V20.2M12 8V20.2M16.8 8V20.2', 1.2),
  A(b(r(5.7, 8, 3, 6.6, 0.6) + r(10.5, 8, 3, 6.6, 0.6) + r(15.3, 8, 3, 6.6, 0.6))),
], { c: 'RW' })
