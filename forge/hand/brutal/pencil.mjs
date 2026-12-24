// forge/hand/brutal/pencil.mjs: hexagon pencil with eraser, ferrule, wood cone and lead
import { brutal, p, l, c, rot, po } from '../../styles/_brutal-hand-1.mjs'

const r = d => rot(d, 45)

export default function render() {
  return brutal('YPKNB', [p(r(po('9 0.8 15 0.8 15 18 12 24.2 9 18', [1.8, 1.8, 0, 0.5, 0])), 'Y'), c(r(po('9.7 1.7 14.3 1.7 14.3 4 9.7 4', [1, 1, 0, 0])), 'P'), c(r(po('9.7 4 14.3 4 14.3 6.4 9.7 6.4')), 'K'), c(r(po('9.7 18.2 14.3 18.2 12 22.8')), 'C'), c(r(po('10.95 21.2 13.05 21.2 12 23.4')), 'I'), l(r('M9.4 4H14.6M9.4 6.6H14.6M9.4 18H14.6'), 1.15)])
}
