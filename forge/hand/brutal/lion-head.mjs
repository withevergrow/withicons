// forge/hand/brutal/lion-head.mjs — a lunar lion dance head: gold fur mane, red face, mirror on the brow, round eyes and a toothy grin.
import { P, both, C, E, scallop, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('RYWPT', [
  { s: scallop(12, 12, 9.6, 0.6, 14), c: 'Y' },
  { s: both(C(5.2, 4.4, 2.5)), c: 'P' },
  { s: P('M12 4.6C17 4.6 19 7.6 18.8 11.8C18.6 17 16 20 12 20C8 20 5.4 17 5.2 11.8C5 7.6 7 4.6 12 4.6Z'), c: 'R' },
  { s: P('M6.6 14.4C9.6 15.2 14.4 15.2 17.4 14.4C17.2 17.8 15 19.8 12 19.8C9 19.8 6.8 17.8 6.6 14.4Z'), c: 'P' },
  { s: P('M5 12H19V16.6C15 17.2 9 17.2 5 16.6Z'), c: 'W', in: true, o: 0.9 }, { i: P('M9.6 15V16.8M12 15V16.8M14.4 15V16.8'), w: 0.8 },
  { s: both(C(8.6, 10.6, 2.3)), c: 'W' }, { i: P('M8.9 10.8h.01M15.1 10.8h.01'), dot: 0.95 },
  { s: E(12, 13.4, 2, 1.2), c: 'Y' },
  { s: C(12, 6.2, 1.8), c: 'T' },
], { w: 1.15 })
