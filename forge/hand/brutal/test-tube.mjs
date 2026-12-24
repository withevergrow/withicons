// forge/hand/brutal/test-tube.mjs — a tilted glass tube, half full of green with bubbles, its liquid level flat.
import { P, rot, C, R, draw } from '../../styles/_brutal-hand-3.mjs'

const o = s => rot(s, 40, 12, 12)
export default () => draw('GKW', [
  { s: o(P('M8.2 3.4H15.8V18.4C15.8 23.4 8.2 23.4 8.2 18.4Z')), c: 'W' },
  { s: P('M0 11.6H24V24H0Z'), c: 'G', in: true, o: 1.2 },
  { s: C(9.8, 14.8, 1), c: 'W', bare: true }, { s: C(8, 17.8, 0.7), c: 'W', bare: true },
  { s: o(R(6.8, 1.4, 10.4, 3.2, 1.3)), c: 'K' },
], { w: 1.35, at: [1, -0.3, 0.7] })
