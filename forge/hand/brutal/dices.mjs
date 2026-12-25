// forge/hand/brutal/dices.mjs — a white die in front of a tilted red one, both with clear pips.
import { P, rot, R, draw } from '../../styles/_brutal-hand-3.mjs'

const o = s => rot(s, 14, 15.8, 8.2)
export default () => draw('RW', [
  { s: o(R(10.2, 2.6, 11.2, 11.2, 2.2)), c: 'R' }, { i: o(P('M13.4 5.8h.01M18.2 5.8h.01M18.2 10.6h.01')), dot: 1 },
  { s: R(2, 9.2, 12.2, 12.2, 2.4), c: 'W' }, { i: P('M5.3 12.5h.01M10.9 12.5h.01M8.1 15.3h.01M5.3 18.1h.01M10.9 18.1h.01'), dot: 1.05 },
], { w: 1.4 })
