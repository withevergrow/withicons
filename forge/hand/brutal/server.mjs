// forge/hand/brutal/server.mjs: two rack units with status lights and vents
import { brutal, a, p, l, ci, rr } from '../../styles/_brutal-hand-1.mjs'

const U = y => [p(rr(2.8, y, 18.4, 8, 1.6), 'B'), a(p(ci(6.6, y + 4, 1.2), 'G', 1), p(ci(10.2, y + 4, 1.2), 'Y', 1), l(`M13.6 ${y + 4}H18`, 1.4))]

export default function render() {
  return brutal('BGY', [...U(3), ...U(12.8)])
}
