// forge/hand/brutal/gingerbread-man.mjs — a gingerbread man in one piece, iced cuffs, red and green buttons, a small smile.
import { P, both, C, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('NRGW', [
  { s: C(12, 6.5, 5), t: P('M4.6 12.6H19.4M12 11V15.4L7.4 20M12 15.4L16.6 20'), w: 5.8, c: 'N' },
  { t: both(P('M5 11.2V14M6 18.4L8.8 21.2')), w: 1, c: 'W', bare: true },
  { i: P('M10.2 5.8h.01M13.8 5.8h.01'), dot: 0.7 }, { i: P('M9.8 8C11 9.3 13 9.3 14.2 8'), w: 0.95 },
  { s: C(12, 12.4, 1), c: 'R', bare: true }, { s: C(12, 15.4, 1), c: 'G', bare: true },
], { w: 1.35 })
