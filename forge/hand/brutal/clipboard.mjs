// forge/hand/brutal/clipboard.mjs: board, sheet of paper with lines, steel clip on top
import { brutal, a, p, l, po, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('NWK', [p(rr(4.4, 4, 15.2, 17.4, 2), 'N'), p(rr(7.2, 7, 9.6, 11.6, 0.6), 'W', 1.2), l('M9.4 11.6H14.6M9.4 14.8H12.8', 1.2), a(p(po('8.4 2.8 15.6 2.8 15.6 6.6 8.4 6.6', [1.2, 1.2, 0.8, 0.8]), 'K', 1.4))])
}
