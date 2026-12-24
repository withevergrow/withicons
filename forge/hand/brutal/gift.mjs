// forge/hand/brutal/gift.mjs: a wrapped present with ribbon and a real bow
import { brutal, p, l, c, map, rr } from '../../styles/_brutal-hand-1.mjs'

const loop = 'M12 7.4C9.4 7.8 5.8 7.4 5.8 5C5.8 3.4 7.2 2.6 8.6 2.9C10.6 3.3 11.6 5.4 12 7.4Z'

export default function render() {
  return brutal('RY', [p(loop, 'Y', 1.4), p(map(loop, (x, y) => [24 - x, y]), 'Y', 1.4), p(rr(4.2, 11, 15.6, 10.2, 1.6), 'R'), p(rr(2.8, 7.4, 18.4, 4.8, 1.2), 'R'), c(rr(10.4, 8.15, 3.2, 12.3, 0), 'Y'), l('M10 8V20.6M14 8V20.6', 1.15), l('M9.6 12.2H14.4', 1.4)])
}
