// forge/hand/brutal/scissors.mjs: steel blades crossing at a screw, red finger loops
import { brutal, a, p, t, ci } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('RKY', [p('M8 15.4L18.8 4.4Q21.4 3.2 21 6L11.4 17.2Z', 'K', 1.4), p('M8 8.6L18.8 19.6Q21.4 20.8 21 18L11.4 6.8Z', 'K', 1.4), a(t(ci(6, 6, 2.6), 'R', 1.9, 1.15), t(ci(6, 18, 2.6), 'R', 1.9, 1.15)), p(ci(11.8, 12, 0.9), 'Y', 1)])
}
