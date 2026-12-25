// forge/hand/brutal/users-plus.mjs: two people, one behind the other, with an add badge
import { draw, s, l, A, c } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  A(s('M10 19C10 14.4 12 12.4 14.8 12.4C17.8 12.4 20 14.4 20 19Z', 'V')), A(s(c(14.8, 7, 2.9), 'F')),
  s('M2.4 20.4C2.4 16 4.6 13.8 8 13.8C11.4 13.8 13.6 16 13.6 20.4Z', 'B'), s(c(8, 8.4, 3.3), 'F'),
], { c: 'BFVG', s: [s(c(18, 17.4, 4.1), 'G'), l('M18 15.4V19.4M16 17.4H20', 1.4)] })
