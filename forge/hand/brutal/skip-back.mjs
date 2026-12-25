// forge/hand/brutal/skip-back.mjs: triangle against a solid stop bar
import { brutal, p, po, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('VB', [p(rr(3.4, 4.6, 3.4, 14.8, 1), 'B'), p(po('19.8 4.8 19.8 19.2 9.2 12', 1.6), 'V')])
}
