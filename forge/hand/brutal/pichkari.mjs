// forge/hand/brutal/pichkari.mjs — a Holi water squirter: banded blue barrel, red plunger, orange nozzle and a spray of colours.
import { P, R, rot, mv, sc, draw } from '../../styles/_brutal-hand-3.mjs'

const q = s => rot(s, -38)
const drop = (x, y, k) => mv(sc(P('M2.4 -2.4C2.6 -.6 2.2 1 1 1.7A1.75 1.75 0 0 1 -1.5 -.9C-.8 -2 .8 -2.4 2.4 -2.4Z'), k, k, 0, 0), x, y)
export default () => draw('BYORPG', [
  { t: q(P('M1 12H6')), w: 3.5, c: 'K' },
  { t: q(P('M-.4 8.6V15.4')), w: 3.9, c: 'R' },
  { s: q(P('M16 9L21.4 10.9V13.1L16 15Z')), c: 'O' },
  { s: q(R(3.8, 7.4, 13.2, 9.2, 1.5)), c: 'B' },
  { s: q(P('M8.2 5H12.6V19H8.2Z')), c: 'Y', in: true, o: 1.1 },
  { s: drop(17.2, 3.2, 0.95), c: 'P', o: 1.05, g: 's' }, { s: drop(21.9, 3.6, 1), c: 'Y', o: 1.05, g: 's' }, { s: drop(22.2, 8.8, 0.95), c: 'G', o: 1.05, g: 's' },
], { w: 1.15, at: [0.83, 0.2, 0.1] })
