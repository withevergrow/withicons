// forge/hand/brutal/edit.mjs: a note with a pencil writing across its corner
import { brutal, a, p, l, c, rot, po, rr } from '../../styles/_brutal-hand-1.mjs'

const r = d => rot(d, 45, 14.4, 10.4)

export default function render() {
  return brutal('WYPC', [p(rr(3, 5, 15.4, 16, 2), 'W'), l('M6.2 10H9.6M6.2 13.6H8', 1.3), a(p(r(po('12.2 0.6 16.6 0.6 16.6 13 14.4 17.8 12.2 13', [1.3, 1.3, 0, 0.4, 0])), 'Y', 1.4), c(r(po('12.85 1.4 15.95 1.4 15.95 3.4 12.85 3.4', [0.6, 0.6, 0, 0])), 'P'), c(r(po('12.9 13.2 15.9 13.2 14.4 16.4')), 'C'), l(r('M12.4 3.6H16.4M12.4 12.8H16.4'), 1.1))])
}
