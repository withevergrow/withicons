// forge/hand/brutal/walkie-talkie.mjs — a two-way radio: antenna, knob, screen, grille, talk key
import { art, rr, P, T, L } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  T('K', 'M8.4 9 V3', 2.6),
  P('K', rr(13, 4.6, 3.6, 4, 0.9)),
  P('R', rr(2.8, 10.4, 4.4, 5.6, 1.1)),
  P('Y', rr(5.2, 7.4, 13.6, 14.4, 2.2)),
  P('T', rr(7.8, 9.8, 8.4, 4, 0.8), { w: 1.15 }),
  L('M8.6 16.2 H15.4 M8.6 18.8 H15.4', 1.1),
], 'YKTR')
