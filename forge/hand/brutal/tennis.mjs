// forge/hand/brutal/tennis.mjs — a racket with real strings, a wrapped grip and a yellow ball with its seam.
import { P, rot, C, E, R, draw } from '../../styles/_brutal-hand-3.mjs'

const a = 45, o = s => rot(s, a, 12, 12)
export default () => draw('RWNY', [
  { t: o(P('M12 13V17')), w: 3.4, c: 'R' },
  { s: o(E(12, 6.8, 6.1, 7.2)), c: 'R' },
  { s: o(E(12, 6.8, 4.2, 5.3)), c: 'W', in: true, o: 0.9 },
  { i: o(P('M9.4 3.4V10.6M12 2V12M14.6 3.4V10.6M8 4.4H16M8 7H16M8 9.6H16')), w: 0.6 },
  { s: o(R(10.2, 16.2, 3.6, 8.2, 1.4)), c: 'N' },
  { i: o(P('M10.4 19.4L13.6 18.4M10.4 21.8L13.6 20.8')), w: 0.8 },
  { s: C(18.4, 18.2, 3), c: 'Y', g: 'a' },
  { i: P('M16.2 16.6C18 17 19.2 18.4 19.4 20.6'), w: 0.8, g: 'a' },
], { w: 1.2 })
