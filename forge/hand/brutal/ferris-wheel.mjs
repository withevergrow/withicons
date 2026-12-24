// forge/hand/brutal/ferris-wheel.mjs — a big wheel with six coloured cabins on an A-frame
import { art, ci, rr, P, T, L } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.3, [
  T('K', 'M12 10.8 L6.8 21.2 M12 10.8 L17.2 21.2', 2.3),
  P('K', rr(3.6, 20, 16.8, 2, 0.9)),
  P('W', ci(12, 10.4, 6.8)),
  L('M12 10.4 V3.4 M12 10.4 V17 M12 10.4 L18 7 M12 10.4 L6 7 M12 10.4 L18 13.8 M12 10.4 L6 13.8', 1),
  ...[['P', 12, 3.6], ['Y', 18, 7], ['B', 18, 13.6], ['G', 12, 17], ['O', 6, 13.6], ['V', 6, 7]].map(([c, x, y]) => P(c, rr(x - 1.9, y - 1.6, 3.8, 3.3, 1), { w: 1.15 })),
  P('Y', ci(12, 10.4, 1.7), { w: 1.15 }),
], 'KYPBG')
