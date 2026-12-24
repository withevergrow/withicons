// forge/hand/brutal/monitor.mjs: a desktop screen on a stand
import { brutal, p, l, c, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('KB', [p(rr(6.4, 18.4, 11.2, 3, 1.1), 'K', 1.4), p(rr(9.6, 14, 4.8, 5.4, 0), 'K', 1.4), c(rr(10.3, 18, 3.4, 1.9, 0), 'K'), p(rr(2.4, 2.8, 19.2, 13.2, 2), 'K'), p(rr(4.9, 5.3, 14.2, 8.2, 0.6), 'B', 1.2), l('M7.6 9.6L9.8 7.4', 1.1, 'W')])
}
