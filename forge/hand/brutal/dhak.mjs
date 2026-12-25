// forge/hand/brutal/dhak.mjs — a festival dhak: red barrel laced with cream cord, gold hoops, a cream skin and two cane sticks.
import { P, E, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('RYCN', [
  { t: P('M9.6 8.4L4 2.8M14.4 8.4L20 2.8'), w: 3, c: 'N' },
  { s: P('M4 9.4C3 13 3 16.6 4.2 19.6C8 22.3 16 22.3 19.8 19.6C21 16.6 21 13 20 9.4Z'), c: 'R' },
  { i: P('M4.6 12.6L7.4 19.6L9.8 13L12 20L14.2 13L16.6 19.6L19.4 12.6'), w: 1.1 },
  { s: P('M0 17.4C6 20.4 18 20.4 24 17.4V26H0Z'), c: 'Y', in: true, o: 1.1 },
  { s: E(12, 9.2, 8.6, 3.9), c: 'Y' }, { s: E(12, 8.8, 6.8, 2.6), c: 'C', in: true, o: 1.1 },
], { w: 1.25 })
