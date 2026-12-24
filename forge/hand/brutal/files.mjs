// forge/hand/brutal/files.mjs: two pages, the back one peeking out in colour
import { brutal, p, l, po } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('WYT', [p(po('3 2.8 12.6 2.8 15 5 15 17 3 17', [1.8, 0.6, 0.6, 1, 1.8]), 'Y'), p(po('7.4 6.6 15.8 6.6 20.8 11.6 20.8 21.2 7.4 21.2', [1.8, 0.6, 0.6, 1.8, 1.8]), 'W'), p(po('15.6 6.6 20.8 11.8 15.6 11.8', [0, 0, 1]), 'T', 1.4), l('M10.6 14.6H14.4M10.6 17.6H17', 1.3)])
}
