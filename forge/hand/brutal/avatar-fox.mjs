// forge/hand/brutal/avatar-fox.mjs — a red fox: dark-lined ears, white cheeks running to a pointed snout
import { P, both, C, E, join, draw } from '../../styles/_brutal-hand-3.mjs'


export default () => draw('OWD', [
  { s: P('M3.4 2.4L9.2 6C11 5.5 13 5.5 14.8 6L20.6 2.4C21 5.4 21 8.4 20.8 10.6L22 14.4C19.6 18 16 19.6 13.4 21.2Q12 22 10.6 21.2C8 19.6 4.4 18 2 14.4L3.2 10.6C3 8.4 3 5.4 3.4 2.4Z'), c: 'O' },
  { s: both(P('M5 5L8.4 7.1L5 10.2Z')), c: 'D', bare: true },
  { s: both(P('M1.6 14.6C5 13 8.4 13.2 10.2 15.4L12 17.4V23H6Z')), c: 'W', bare: true, in: true },
  { i: P('M8.1 11.8h.01M15.9 11.8h.01'), dot: 1.05, out: true, flat: true, g: 'a' }, { s: join(C(8.45, 11.4, 0.36), C(16.25, 11.4, 0.36)), c: 'W', bare: true, g: 'a' },
  { i: P('M10.6 16.6H13.4L12 18.4Z'), fill: true }, { i: P('M10.6 16.6H13.4L12 18.2Z'), w: 0.9 },
], { w: 1.35 })
