// forge/hand/brutal/nutcracker.mjs — a toy soldier: blue shako with a gold visor and badge, moustache, square teeth and a red coat.
import { P, both, C, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('RFBYWD', [
  { s: P('M2.6 22V20.4C2.6 17.8 4.6 16.8 7 16.8H17C19.4 16.8 21.4 17.8 21.4 20.4V22Z'), c: 'R' },
  { s: both(R(2.2, 16.4, 5.2, 2.8, 1.2)), c: 'Y' },
  { s: R(6.4, 7.4, 11.2, 11.6, 2), c: 'F' },
  { i: P('M9.4 10.9h.01M14.6 10.9h.01'), dot: 0.85 },
  { s: R(9, 14, 6, 4.4, 0.8), c: 'W' }, { i: P('M12 14.4V18.2'), w: 1 },
  { s: P('M12 12.8C10 11.8 7.8 13 6 12.4C6.4 15 9.8 16 12 14.4C14.2 16 17.6 15 18 12.4C16.2 13 14 11.8 12 12.8Z'), c: 'D' },
  { s: P('M6.4 1.6H17.6L16.8 7.6H7.2Z'), c: 'B' }, { s: C(12, 4.3, 1.2), c: 'Y', bare: true },
  { s: R(5, 6.4, 14, 2.8, 1.3), c: 'Y' },
], { w: 1.2 })
