// forge/hand/brutal/compass.mjs: a brass compass with a two-tone needle and cardinal marks
import { brutal, a, p, rot, ci, po } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('YWRB', [p(ci(12, 12, 9.4), 'Y'), p(ci(12, 12, 6.8), 'W', 1.2), a(p(rot(po('12 6.6 14.2 12 9.8 12', 0.2), 40), 'R', 1.1), p(rot(po('12 17.4 14.2 12 9.8 12', 0.2), 40), 'B', 1.1))])
}
