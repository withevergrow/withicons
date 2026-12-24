// forge/hand/brutal/broom.mjs — a witch's broom: brown stick, red binding and flared straw.
import { P, rot, sc, R, draw } from '../../styles/_brutal-hand-3.mjs'

const o = s => sc(rot(s, 45, 12, 12), 0.9, 0.9, 12.6, 11.2)
export default () => draw('NRY', [
  { t: o(P('M12 -1V13')), w: 3.8, c: 'N' },
  { s: o(P('M9.6 11.4H14.4C15 14.6 17.6 18.4 18 23.6L15.6 22.6L13.8 24.4L12 22.6L10.2 24.4L8.4 22.6L6 23.6C6.4 18.4 9 14.6 9.6 11.4Z')), c: 'Y' },
  { i: o(P('M10.8 16.4L10 20.4M13.2 16.4L14 20.4')), w: 1.1 },
  { s: o(R(8.4, 10, 7.2, 3.2, 1.1)), c: 'R' },
], { w: 1.4, at: [0.95, 0.7, -0.9] })
