// forge/hand/brutal/key-round.mjs — one gold key in a single piece: round bow with a hole, straight blade, two square teeth.
import { rot, C, R, join, draw } from '../../styles/_brutal-hand-3.mjs'

const o = s => rot(s, 45, 12, 12)
export default () => draw('YO', [
  { s: [...o(C(12, 5, 5.6)), ...o(C(12, 4, 2)), ...join(o(R(10.2, 9.6, 3.6, 13.6, 0.8)), o(R(12, 19.4, 5.4, 3.4, 0.6)), o(R(12, 14.6, 4.4, 3.2, 0.6)))], c: 'Y' },
], { w: 1.45, at: [0.94, 0.4, -0.5] })
