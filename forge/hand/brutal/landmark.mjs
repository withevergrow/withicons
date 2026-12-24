// forge/hand/brutal/landmark.mjs: a bank with pediment, three wide columns and steps
import { brutal, p, map, ci, po, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('WYK', [...[4.6, 10.1, 15.6].map(x => p(rr(x, 9, 3.8, 8.4, 0.2), 'W', 1.3)), p(rr(2.8, 17, 18.4, 4.2, 0.9), 'K'), p(po('12 2.6 21.2 7 21.2 10 2.8 10 2.8 7', [0.6, 0.8, 0.6, 0.6, 0.8]), 'Y'), p(ci(12, 6.6, 1.3), 'W', 1.1)])
}
