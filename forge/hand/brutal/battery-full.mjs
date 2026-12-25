// forge/hand/brutal/battery-full.mjs — a steel battery with three full green cells.
import { R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('KGW', [
  { s: R(18.4, 9.4, 3.8, 5.2, 1.3), c: 'K' },
  { s: R(1.8, 5.8, 17.8, 12.4, 2.6), c: 'W' },
  ...[4, 8.6, 13.2].map(x => ({ s: R(x, 8, 3.8, 8, 0.7), c: 'G', in: true, o: 1.1 })),
], { w: 1.45 })
