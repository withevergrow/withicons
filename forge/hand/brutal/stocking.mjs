// forge/hand/brutal/stocking.mjs — a hung red stocking with a fur cuff and green heel and toe.
import { P, C, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('RWG', [
  { s: P('M6 5.6H14.8V12.8C17.4 13.6 21.4 14.2 21.6 17.6C21.8 20.4 19.6 21.8 17 21.8H10.4C7.4 21.8 6 20 6 17.2Z'), c: 'R' },
  { s: C(21.6, 19, 4.6), c: 'G', in: true, o: 1.2 }, { s: C(5.6, 21, 5), c: 'G', in: true, o: 1.2 },
  { s: R(3.8, 2.2, 13.2, 6, 2), c: 'W' },
], { w: 1.5 })
