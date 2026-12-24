// forge/hand/brutal/sleigh.mjs — Santa's sleigh: a curled red body with a gold rail, gifts in the back, gold runners.
import { P, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('RYGB', [
  { t: P('M7.4 15.6V19.6M14.6 15.6V19.6'), w: 3, c: 'Y' },
  { t: P('M2.6 19.8H18C21 19.8 22 17.6 20.6 15.8'), w: 3.2, c: 'Y' },
  { s: R(8.4, 4.8, 5.8, 8, 0.8), c: 'G' }, { s: R(10.5, 0, 1.6, 20), c: 'Y', in: true, o: 0.9 },
  { s: P('M1.8 4.2C5 3.8 6.8 5.6 7 9.2H13.4C16.6 9.2 17 5.4 21.8 5.4C22.2 11.6 19.8 16.8 14.6 16.8H7.4C3.6 16.8 2.2 12.6 1.8 4.2Z'), c: 'R' },
  { i: P('M5.4 12.8H15.8'), w: 1.1 },
], { w: 1.3 })
