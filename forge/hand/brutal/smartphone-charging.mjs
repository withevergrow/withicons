// forge/hand/brutal/smartphone-charging.mjs: phone with a yellow lightning bolt filling its screen
import { draw, s, i, l, r } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([s(r(5.4, 2.4, 13.2, 19.2, 2.8), 'B'), i(r(7.5, 5, 9, 12.8, 0.8), 'T', 1.15), l('M11 19.8H13', 1.2)],
  { c: 'BTY', s: [s('M13.4 5L7.6 12.4H11.2L10.2 17.8L16.6 10.2H12.8Z', 'Y', { w: 1.1 })] })
