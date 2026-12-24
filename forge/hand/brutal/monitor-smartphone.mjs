// forge/hand/brutal/monitor-smartphone.mjs — a desktop screen with a whole phone standing in front of it.
import { P, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('BTKPW', [
  { t: P('M9.2 15V19.4'), w: 4.4, c: 'K' }, { s: R(4.6, 18.2, 9.4, 3, 1.3), c: 'K' },
  { s: R(1.7, 2.8, 17.6, 13.2, 1.9), c: 'T' }, { s: R(0, 13, 24, 6), c: 'B', in: true, o: 1.2 },
  { s: R(13.9, 7.4, 8.3, 14.2, 1.9), c: 'P' }, { s: R(15.4, 9.2, 5.3, 8.4, 0.4), c: 'W', in: true, o: 1 },
  { i: P('M18.05 19.5h.01'), w: 1.3 },
], { w: 1.35 })
