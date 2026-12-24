// forge/hand/brutal/person-standing.mjs: standing figure in a blue shirt and purple trousers
import { draw, s, t, A, c } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  t('M7.4 10.4L5.2 15.4M16.6 10.4L18.8 15.4', 'F', 3.8, { w: 1.05 }), t('M9.6 14.6V20.4M14.4 14.6V20.4', 'V', 4.4, { w: 1.1 }), s('M9 8.4H15C17 8.4 18 9.4 18.4 11L16 12.4V16H8V12.4L5.6 11C6 9.4 7 8.4 9 8.4Z', 'B'), A(s(c(12, 4.9, 3.1), 'F')),
], { c: 'BVF', w: 1.35 })
