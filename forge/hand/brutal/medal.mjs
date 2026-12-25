// forge/hand/brutal/medal.mjs — a gold star medal on a crossed red and blue ribbon.
import { P, C, star, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('YRBO', [
  { s: P('M14.4 2H20L13.8 11.4L9.6 9.6Z'), c: 'B' },
  { s: P('M9.6 2H4L10.2 11.4L14.6 9.8Z'), c: 'R' },
  { s: C(12, 15.4, 6.4), c: 'Y' },
  { i: C(12, 15.4, 4.5), w: 0.01 },
  { s: star(12, 15.6, 3.4, 1.6), c: 'O', in: true, o: 1 },
], { w: 1.4 })
