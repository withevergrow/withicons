// forge/hand/brutal/battery-medium.mjs: white battery with two of three yellow cells full
import { draw, s, i, A, r } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([s(r(18.6, 9.4, 3.2, 5.2, 1.2), 'K'), s(r(2.2, 6.4, 17, 11.2, 2.4), 'W'), A(i(r(4.6, 8.8, 3.4, 6.4, 0.6), 'Y', 1.1)), A(i(r(9, 8.8, 3.4, 6.4, 0.6), 'Y', 1.1))], { c: 'YWK' })
