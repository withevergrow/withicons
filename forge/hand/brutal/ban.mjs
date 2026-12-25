// forge/hand/brutal/ban.mjs: a no-entry ring with its bar joined on
import { brutal, p, l, c, rot, ci, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('RW', [p(ci(12, 12, 9.4), 'R'), p(ci(12, 12, 5.8), 'W', 1.3), c(rot(rr(10.4, 4.9, 3.2, 14.2, 0), -45), 'R'), l(rot('M10.1 6.65V17.35M13.9 6.65V17.35', -45), 1.2)])
}
