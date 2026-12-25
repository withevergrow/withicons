// forge/hand/brutal/flashlight.mjs — a blue torch throwing three yellow rays
import { brutal, p, t, s, l, rr, rot } from '../../styles/_brutal-hand-1.mjs'


const q = d => rot(d, 45, 12, 13)

export default () => brutal('BKY', [
  p(q(rr(8.8, 12, 6.4, 11, 1.4)), 'B'),
  p(q('M6.4 8.6H17.6L15.8 13.2Q15.6 14 14.8 14H9.2Q8.4 14 8.2 13.2Z'), 'K'),
  p(q(rr(5.6, 5.8, 12.8, 3.2, 1.1)), 'Y'),
  p(q(rr(10.6, 15.6, 2.8, 4.2, 1.3)), 'W', 1.05),
  s(t(q('M12 2.8V1M6.6 3L5.6 1.4M17.4 3L18.4 1.4'), 'Y', 1.5, 1.15)),
])
