// forge/hand/brutal/crayon.mjs — a chunky red crayon in its yellow paper sleeve, drawing a squiggle.
import { P, R, E, rot, draw } from '../../styles/_brutal-hand-3.mjs'

const q = s => rot(s, -45)
export default () => draw('RY', [
  { t: P('M7 20.4C10 17.6 11.4 21.8 14 19.8C15.8 18.4 17 21.4 19.8 19.6'), w: 2.9, c: 'R', o: 1 },
  { s: q(P('M7 8.4L0.6 10.8Q-.6 12 .6 13.2L7 15.6Z')), c: 'R' },
  { s: q(R(20.6, 8.4, 4.4, 7.2, 1.2)), c: 'R' },
  { s: q(R(5.4, 7.6, 16.6, 8.8, 0.7)), c: 'Y' },
  { i: q(P('M8 7.6V16.4M19.4 7.6V16.4')), w: 1.05 },
  { s: q(E(13.7, 12, 3.4, 2.2)), c: 'R', o: 1.05 },
], { w: 1.3, at: [0.89, -0.4, -0.3] })
