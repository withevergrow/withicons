// forge/hand/brutal/tickets-plane.mjs — two boarding passes, a plane on the front one
import { brutal, p, l, map, rot, rr } from '../../styles/_brutal-hand-1.mjs'


const pass = (x, y, w, h, n) => `M${x + 1.4} ${y}H${x + w - 1.4}Q${x + w} ${y} ${x + w} ${y + 1.4}V${y + h / 2 - n}A${n} ${n} 0 0 0 ${x + w} ${y + h / 2 + n}V${y + h - 1.4}Q${x + w} ${y + h} ${x + w - 1.4} ${y + h}H${x + 1.4}Q${x} ${y + h} ${x} ${y + h - 1.4}V${y + h / 2 + n}A${n} ${n} 0 0 0 ${x} ${y + h / 2 - n}V${y + 1.4}Q${x} ${y} ${x + 1.4} ${y}Z`
const plane = 'M5 0C5 -0.8 3.9 -1.1 2.8 -1.1H1.5L-0.9 -4.4H-2.4L-1.2 -1.1H-3L-4.1 -2.4H-5.2L-4.6 0L-5.2 2.4H-4.1L-3 1.1H-1.2L-2.4 4.4H-0.9L1.5 1.1H2.8C3.9 1.1 5 0.8 5 0Z'

export default () => brutal('TYW', [
  p(rot(rr(3, 4.6, 18, 10.6, 1.4), -13), 'Y', 1.4),
  p(pass(2, 8.6, 20, 12, 1.7), 'T', 1.4),
  { ...p(map(plane, (x, y) => [10.3 + x * 0.94, 14.6 + y * 0.94]), 'W', 1), cls: 'wm-s' },
  l('M17.6 11.4V11.41M17.6 14.6V14.61M17.6 17.8V17.81', 1.5),
])
