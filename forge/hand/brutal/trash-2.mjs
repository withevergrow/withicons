// forge/hand/brutal/trash-2.mjs — the ribbed bin of `trash` with a domed lid and a loop handle.
import { P, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('TK', [
  { s: P('M5.2 8H18.8L17.8 20.2Q17.6 21.9 15.9 21.9H8.1Q6.4 21.9 6.2 20.2Z'), c: 'T' },
  { i: P('M9.2 12.4L9.5 18.4M12 12.4V18.4M14.8 12.4L14.5 18.4'), w: 1.3 },
  { t: P('M9.4 5.2V4.4Q9.4 2.8 11 2.8H13Q14.6 2.8 14.6 4.4V5.2'), w: 2.9, c: 'K', o: 1.1, g: 'a', flat: true },
  { s: P('M3 8.6Q3.4 4.9 7.2 4.9H16.8Q20.6 4.9 21 8.6Q21 9.6 20 9.6H4Q3 9.6 3 8.6Z'), c: 'K', g: 'a' },
], { w: 1.4 })
