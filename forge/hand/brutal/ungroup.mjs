// forge/hand/brutal/ungroup.mjs — two shapes pulled apart, the broken corners of their old selection frame left behind.
import { P, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('BOK', [
  { t: P('M17.6 4H20.6V7M6.4 20H3.4V17'), w: 3.5, c: 'K', o: 1.05 },
  { s: R(2.2, 2.6, 11.4, 7.7, 1.7), c: 'B' },
  { s: R(10.4, 13.9, 11.4, 7.7, 1.7), c: 'O', g: 'a' },
], { w: 1.35 })
