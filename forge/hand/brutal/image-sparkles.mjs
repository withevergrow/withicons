// forge/hand/brutal/image-sparkles.mjs: landscape picture with a bright sparkle over its corner
import { draw, s, i, A, c, r, star } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  s(r(2.4, 3.6, 18.4, 15.4, 2.2), 'T'), A(i(c(8, 7.6, 1.8), 'Y')), i('M2.4 16L6.6 12L9.4 14.6L14.8 8.6L20.8 14.6V17.8L19 19H4.4L2.4 17Z', 'G'), i(r(2.4, 3.6, 18.4, 15.4, 2.2), 'none', 1.45),
], { c: 'TGY', s: [s(star(16.8, 15.8, 5.6, 0.42, 4), 'Y', { w: 1.25 })] })
