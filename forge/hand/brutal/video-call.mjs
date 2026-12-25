// forge/hand/brutal/video-call.mjs: a camera whose screen shows the caller
import { brutal, p, po, rr, person } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('BLKF', [p(po('15 10.6 21.4 6.8 21.4 17.2 15 13.4', 0.8), 'K'), p(rr(2.6, 4.4, 14, 15.2, 2.2), 'B'), ...person(9.6, 19, 0.72, 'L', 'F', 1.3)])
}
