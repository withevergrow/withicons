// forge/hand/brutal/bike.mjs — a city bike: red diamond frame of fat tubes, steel wheels, blue saddle and bars. Replaces the old heavy hand drawing.
import { P, C, draw } from '../../styles/_brutal-hand-3.mjs'

const wheel = x => [{ s: C(x, 15.8, 4.5), c: 'K' }, { s: C(x, 15.8, 1.9), c: 'W', in: true, o: 0.9 }]
export default () => draw('RKBW', [
  ...wheel(6), ...wheel(18),
  { t: P('M6 15.8H11.4L9.2 8.7L6 15.8M11.4 15.8L15.9 8.9H9.4M18 15.8L15.5 6.2'), w: 2.9, c: 'R' },
  { t: P('M7.4 6.6H11'), w: 3.1, c: 'B' },
  { t: P('M15.3 5.2H18.2'), w: 3.1, c: 'B' },
], { w: 1 })
