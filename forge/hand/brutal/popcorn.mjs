// forge/hand/brutal/popcorn.mjs — a red and white striped bucket heaped with buttery popcorn.
import { P, C, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('YRWC', [
  { s: C(7, 7.4, 2.7), c: 'C' }, { s: C(17, 7.4, 2.7), c: 'C' }, { s: C(9.8, 4.9, 2.7), c: 'Y' }, { s: C(14.4, 5, 2.7), c: 'C' }, { s: C(12, 7.6, 2.7), c: 'Y' },
  { s: P('M4 9.4H20L17.8 21.8H6.2Z'), c: 'W' },
  { s: P('M4 9H7.6L9 22H4Z'), c: 'R', in: true, o: 1.1 }, { s: P('M20 9H16.4L15 22H20Z'), c: 'R', in: true, o: 1.1 }, { s: P('M10.7 9H13.3V22H10.7Z'), c: 'R', in: true, o: 1.1 },
], { w: 1.3 })
