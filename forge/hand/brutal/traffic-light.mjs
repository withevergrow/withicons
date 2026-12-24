// forge/hand/brutal/traffic-light.mjs: grey signal head with red, amber and green lamps in their real order
import { draw, s, i, A, c, r } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([s(r(5.8, 2.2, 12.4, 19.4, 3.2), 'K'), A(i(c(12, 6.4, 2.3), 'R', 1.05)), A(i(c(12, 11.9, 2.3), 'Y', 1.05)), A(i(c(12, 17.4, 2.3), 'G', 1.05))], { c: 'KRYG' })
