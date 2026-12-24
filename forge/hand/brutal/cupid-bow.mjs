// forge/hand/brutal/cupid-bow.mjs — cupid's drawn bow: a brown bow, an arrow tipped with a red heart, pink fletching.
import { P, rot, sc, heart, draw } from '../../styles/_brutal-hand-3.mjs'

const o = s => sc(rot(s, -45, 12, 12), 0.88, 0.88, 11.6, 11.6)
export default () => draw('RNPK', [
  { t: o(P('M7 1.6C9 4.4 15.6 6 15.6 12C15.6 18 9 19.6 7 22.4')), w: 3.3, c: 'N' },
  { i: o(P('M7 1.6L4 12L7 22.4')), w: 1.05, out: true },
  { t: o(P('M2 12H19')), w: 2.9, c: 'K', g: 'a' },
  { s: o(P('M5.6 12L2.6 8.8H-1.4L1.2 12L-1.4 15.2H2.6Z')), c: 'P', g: 'a' },
  { s: o(rot(heart(20.8, 12, 7.6), -90, 20.8, 12)), c: 'R', g: 'a' },
], { w: 1.15, at: [1, 1.2, -1.2] })
