// forge/hand/brutal/skip-forward.mjs: triangle against a solid stop bar
import { brutal, p, po, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('VB', [p(rr(17.2, 4.6, 3.4, 14.8, 1), 'B'), p(po('4.2 4.8 4.2 19.2 14.8 12', 1.6), 'V')])
}
