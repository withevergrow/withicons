// forge/hand/brutal/holly.mjs — two spiky holly leaves under three red berries.
import { P, mv, rot, sc, flip, C, join, draw } from '../../styles/_brutal-hand-3.mjs'

const l = mv(P('M0 0Q1.4 -1.4 1.8 -4.2Q4.4 -2.6 6.4 -4.8Q7.8 -2.6 10.6 -3.6Q11 -1.2 14 0Q11 1.2 10.6 3.6Q7.8 2.6 6.4 4.8Q4.4 2.6 1.8 4.2Q1.4 1.4 0 0Z'), 12, 11)
const o = s => sc(rot(s, 142, 12, 11), 0.93, 0.93, 12, 11), leaf = o(l), rib = o(P('M15 11H22.4'))
export default () => draw('GR', [
  { s: leaf, c: 'G' }, { i: rib, w: 1.1 }, { s: flip(leaf), c: 'G' }, { i: flip(rib), w: 1.1 },
  { s: C(12, 5.2, 3.2), c: 'R', g: 'a' }, { s: C(8.8, 9.8, 3.2), c: 'R', g: 'a' }, { s: C(15.2, 9.8, 3.2), c: 'R', g: 'a' },
  { s: join(C(11.1, 4.4, 0.55), C(7.9, 9, 0.55), C(14.3, 9, 0.55)), c: 'W', bare: true, g: 'a' },
], { w: 1.35 })
