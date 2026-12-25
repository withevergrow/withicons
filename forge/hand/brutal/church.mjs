// forge/hand/brutal/church.mjs — a chapel with a blue spire, gold cross and arched door
import { art, ci, P, F, T, pg, rr } from '../../styles/_brutal-hand-5.mjs'


const arch = (x, y, w, h) => `M${x} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V${y + h} Z`
export default () => art(1.35, [
  T('Y', 'M12 0.6 V6 M9.9 2.6 H14.1', 2.3, { w: 1.1 }),
  P('C', rr(3, 13, 18, 8.4, 0.4)),
  P('B', pg('7,10.4 17,10.4 22.2,15.2 1.8,15.2', 0.5)),
  P('C', rr(7.6, 10, 8.8, 11.4, 0.4)),
  P('B', pg('12,4.8 17.6,11 6.4,11', 0.5)),
  P('T', ci(12, 13.4, 1.4), { w: 1.1 }),
  P('R', arch(9.9, 16.6, 4.2, 4.8), { w: 1.2 }),
  F('T', [arch(4.6, 17, 1.8, 2.6), arch(17.6, 17, 1.8, 2.6)], { free: 1 }),
], 'BCYRT')
