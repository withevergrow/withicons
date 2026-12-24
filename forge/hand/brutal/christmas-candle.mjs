// forge/hand/brutal/christmas-candle.mjs — a red pillar candle with dripping wax and a warm flame, set in holly.
import { P, flip, C, R, draw } from '../../styles/_brutal-hand-3.mjs'

const leaf = P('M12 19.6Q10.6 17.4 9.2 17.6Q8.6 15.4 6.4 16.2Q4.8 14.6 1.6 16Q3 17.8 2.6 19.4Q4.8 19.4 5.4 21.4Q7.8 20.2 9 21.8Q10.4 20.2 12 19.6Z')
export default () => draw('RGYOW', [
  { s: P('M12 1.4C13.8 3.6 14.6 4.8 14.6 6.4C14.6 8.2 13.5 9.2 12 9.2C10.5 9.2 9.4 8.2 9.4 6.4C9.4 4.8 10.2 3.6 12 1.4Z'), c: 'Y' },
  { s: P('M12 5C12.8 6 13 6.4 13 7C13 7.7 12.6 8.2 12 8.2C11.4 8.2 11 7.7 11 7C11 6.4 11.2 6 12 5Z'), c: 'O', bare: true },
  { s: R(7.8, 9, 8.4, 12, 1.2), c: 'R' },
  { s: P('M0 0H24V12.2H16.2C15.6 14.4 14.2 14.4 13.8 12.6C13.4 11.8 12.4 11.8 12 13.6C11.6 16 9.8 16 9.6 13.4C9.4 12.2 8.4 12 7.8 12.4H0Z'), c: 'W', in: true },
  { s: leaf, c: 'G' }, { s: flip(leaf), c: 'G' },
  { s: C(12, 19.4, 2.1), c: 'R' },
], { w: 1.25, at: [0.98, 0, 0.2] })
