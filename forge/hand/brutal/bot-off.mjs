// forge/hand/brutal/bot-off.mjs — the whole robot head of `bot`, struck out by one clean red bar.
import { P, C, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('KRT', [
  { t: P('M12 8V5M2.2 12.8V16M21.8 12.8V16'), w: 3.9, c: 'R' },
  { s: C(12, 3.7, 1.6), c: 'T' },
  { s: R(4.6, 7.6, 14.8, 13.4, 3.2), c: 'K' },
  { i: P('M8.4 13V15M15.8 11.4V13.2'), w: 1.9 },
  { t: P('M3 3L21 21'), w: 3.5, c: 'R', o: 1.05, g: 's' },
], { w: 1.35, at: [0.9, 0, 0] })
