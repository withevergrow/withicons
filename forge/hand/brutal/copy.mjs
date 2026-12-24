// forge/hand/brutal/copy.mjs: two sheets, one behind the other, both with visible colour
import { brutal, a, p, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('TW', [a(p(rr(3, 3, 12.6, 12.6, 2.2), 'W')), p(rr(8.6, 8.6, 12.6, 12.6, 2.2), 'T')])
}
