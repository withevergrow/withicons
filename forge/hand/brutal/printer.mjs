// forge/hand/brutal/printer.mjs: paper in the top, printed sheet out of the front
import { brutal, a, p, l, ci, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('KWGB', [p(rr(6.6, 2.8, 10.8, 7, 0.8), 'T', 1.4), p(rr(2.6, 7.6, 18.8, 10, 2), 'K'), p(ci(18, 10.8, 0.8), 'G', 0.9), a(p(rr(6.4, 13.2, 11.2, 8, 0.6), 'W', 1.4), l('M9.4 16.2H14.6M9.4 18.6H12.6', 1.1))])
}
