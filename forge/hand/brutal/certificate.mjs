// forge/hand/brutal/certificate.mjs: cream award sheet with a gold rosette and red ribbon tails
import { draw, s, i, l, A, c, r, cog } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([s(r(2.4, 3.4, 19.2, 13.8, 1.6), 'C'), l('M8 7.2H16M5.8 10.2H12.4M5.8 13.2H10.2', 1.25),
  A(s('M13.2 15.4V21.8L16.4 19.8L19.6 21.8V15.4Z', 'R')), A(s(cog(16.4, 13.4, 4.4, 3.6, 10), 'Y')), A(i(c(16.4, 13.4, 1.6), 'R', 1.1))], { c: 'CRY' })
