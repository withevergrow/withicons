// forge/hand/brutal/snowman.mjs — a two-ball snowman with a top hat, carrot nose, red scarf, twig arms and a button.
import { P, both, C, E, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('WROGN', [
  { t: both(P('M7 14.6L2.6 11.4M4.4 12.6L3.8 9.8')), w: 2.7, o: 1, c: 'N' },
  { s: E(12, 17.4, 6.9, 4.7), c: 'W' }, { i: P('M11.4 18.8h.01'), dot: 0.75 },
  { s: C(12, 9.6, 4.9), c: 'W' },
  { s: P('M13.8 13.6H17L17.8 18.6H14.8Z'), c: 'R' }, { s: R(6.8, 12.6, 10.4, 2.8, 1.4), c: 'R' },
  { i: P('M9.8 8.6h.01M14 8.6h.01'), dot: 0.75 }, { s: P('M11.4 9.5C12.6 9.3 14.4 9.9 15.8 11C14.2 11.2 12.6 11.4 11.4 11.1Z'), c: 'O', o: 0.6 },
  { s: R(8.4, 1.7, 7.2, 4.4, 0.8), c: 'G' }, { s: R(6, 4.6, 12, 2.3, 1.1), c: 'G' },
], { w: 1.15 })
