// forge/hand/brutal/blinds.mjs — a window blind: headrail, slats, bottom bar and pull cord
import { art, ci, rr, P, L } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.35, [
  L('M19 4 V15', 1.1),
  P('C', rr(4, 4, 12.4, 14.6, 0.4)),
  L('M4 8.4 H16.4 M4 11.4 H16.4 M4 14.4 H16.4', 1.1),
  P('N', rr(3.2, 17.4, 14, 3, 1)),
  P('N', rr(2.4, 2.8, 19.2, 3.4, 1.1)),
  P('R', ci(19, 16.4, 1.8), { w: 1.2 }),
], 'CNR')
