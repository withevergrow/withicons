// forge/hand/brutal/monitor-play.mjs — a screen on its stand playing a video
import { art, rr, pg, P, S } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.45, [
  P('K', 'M9.6 15 H14.4 L15 20.4 H9 Z'),
  P('K', rr(6.4, 19.4, 11.2, 2.5, 1.2)),
  P('K', rr(2.4, 2.8, 19.2, 13.8, 2.2)),
  P('T', rr(4.7, 5, 14.6, 9.4, 0.8), { w: 1.15 }),
  S(P('G', pg('9.8,6.7 15.6,10 9.8,13.3', 0.7), { w: 1.15 })),
], 'KTG')
