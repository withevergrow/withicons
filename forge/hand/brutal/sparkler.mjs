// forge/hand/brutal/sparkler.mjs — a hand sparkler: a steel wire, a yellow starburst with an orange heart and two loose sparks.
import { P, C, star, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('YOK', [
  { t: P('M3 21L12 12'), w: 3.5, c: 'K' },
  { s: star(14, 10, 8.4, 4.9, 8, -78), c: 'Y' },
  { s: star(14, 10, 4.1, 2.2, 8, -78), c: 'O', in: true, o: 1.1 },
  { s: C(4.6, 5.4, 1.5), c: 'O', g: 's' }, { s: C(19.6, 19.6, 1.5), c: 'O', g: 's' },
], { w: 1.2 })
