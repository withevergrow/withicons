// forge/hand/brutal/rewind.mjs: two rounded triangles back
import { brutal, p, po } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('V', [p(po('11 6 11 18 2.8 12', 1.4), 'V'), p(po('20.8 6 20.8 18 12.6 12', 1.4), 'V')])
}
