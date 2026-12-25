// forge/hand/brutal/fan.mjs — a desk fan: round cage, three blades, hub and a weighted foot
import { art, ci, el, rr, P, T } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.4, [
  T('K', 'M12 16 V20', 3),
  P('K', rr(6.5, 19, 11, 2.6, 1.2)),
  P('W', ci(12, 9.8, 7.9)),
  P('T', el(12, 5.9, 2.1, 2.9), { r: [20, 12, 9.8] }),
  P('T', el(12, 5.9, 2.1, 2.9), { r: [140, 12, 9.8] }),
  P('T', el(12, 5.9, 2.1, 2.9), { r: [260, 12, 9.8] }),
  P('Y', ci(12, 9.8, 1.7)),
], 'BTYK')
