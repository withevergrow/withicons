// forge/hand/brutal/chart-network.mjs: a small network of coloured nodes on chart axes
import { draw, s, t, l, A, c } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  A(t('M3 3V18.6A2.2 2.2 0 0 0 5.2 20.8H21', 'K', 3.4)), l('M8.6 13.8L12.2 6L20 5M12.2 6L16.4 14L20 5M8.6 13.8L16.4 14', 1.5, { inner: 0 }),
  s(c(8.6, 13.8, 2.3), 'B'), s(c(12.2, 6, 2.5), 'P'), s(c(16.4, 14, 2.3), 'Y'), s(c(19.8, 5, 2.1), 'B'),
], { w: 1.3, c: 'BPYK' })
