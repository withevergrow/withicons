// forge/hand/brutal/fast-forward.mjs: two rounded triangles forward
import { brutal, p, po } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('V', [p(po('3.4 6 3.4 18 11.6 12', 1.4), 'V'), p(po('13.2 6 13.2 18 21.4 12', 1.4), 'V')])
}
