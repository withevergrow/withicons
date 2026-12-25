// forge/hand/brutal/firecracker.mjs — a tilted red cracker with gold bands, a curling fuse and a bright spark.
import { P, rot, C, R, star, draw } from '../../styles/_brutal-hand-3.mjs'

const o = s => rot(s, 14, 10, 15)
export default () => draw('RYKO', [
  { t: P('M10.8 8.6C11.4 4.8 13.4 3.8 16.4 5'), w: 3, c: 'K' },
  { s: o(R(5.4, 7.6, 8.8, 14, 1.4)), c: 'R' },
  { s: o(R(0, 0, 24, 10.4)), c: 'Y', in: true, o: 1.2 }, { s: o(R(0, 18.8, 24, 9)), c: 'Y', in: true, o: 1.2 },
  { s: star(17.8, 5.9, 4.9, 2.3, 7), c: 'Y' }, { s: C(17.8, 5.9, 1.2), c: 'O', bare: true },
], { w: 1.35, at: [0.98, -0.4, 0.3] })
