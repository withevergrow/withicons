// forge/hand/brutal/stamp.mjs — a wooden rubber stamp with a gold ring, its red rubber and the fresh mark below.
import { P, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('NRY', [
  { s: P('M8.4 6C8.4 3.6 9.8 1.9 12 1.9C14.2 1.9 15.6 3.6 15.6 6C15.6 8.2 14.2 9 14.2 12H9.8C9.8 9 8.4 8.2 8.4 6Z'), c: 'N' },
  { s: R(3, 10.4, 18, 7, 1.6), c: 'N' }, { s: R(0, 14.4, 24, 6), c: 'R', in: true, o: 1.2 },
  { s: R(7.6, 9.2, 8.8, 2.7, 1.1), c: 'Y' },
  { s: R(3.6, 19.8, 16.8, 2.2, 1), c: 'R' },
], { w: 1.3 })
