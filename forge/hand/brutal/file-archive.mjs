// forge/hand/brutal/file-archive.mjs: a page with a zip running down to its puller
import { brutal, p, l, c, po, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('WOYK', [p(po('4.8 2.8 14.4 2.8 19.4 7.8 19.4 21.2 4.8 21.2', [2, 0.6, 0.6, 2, 2]), 'W'), p(po('14.2 2.8 19.4 8 14.2 8', [0, 0, 1]), 'O', 1.4), ...[4.8, 9.2].map(y => c(rr(8.6, y, 2, 1.7, 0.3), 'I')), ...[7, 11.4].map(y => c(rr(10.6, y, 2, 1.7, 0.3), 'I')), p(rr(8.4, 14, 4.4, 5, 1.2), 'Y', 1.3), l('M10.6 16V17.2', 1.2)])
}
