// forge/hand/brutal/chart-column-stacked.mjs — three stacked columns, each cut into coloured shares, on one steel baseline.
import { R, draw } from '../../styles/_brutal-hand-3.mjs'

const col = (x, y, a, b) => [
  { s: R(x, y, 4.4, 19 - y, 0.9), c: 'B' },
  { s: R(0, 0, 24, a), c: 'P', in: true, o: 1.1 }, { s: R(0, 0, 24, b), c: 'Y', in: true, o: 1.1 }]
export default () => draw('BPYK', [
  ...col(3.2, 8.6, 13.6, 0), ...col(9.8, 2.4, 12.8, 7.6), ...col(16.4, 5.6, 14.4, 10),
  { s: R(1.8, 18.6, 20.4, 2.9, 1.2), c: 'K' },
], { w: 1.4 })
