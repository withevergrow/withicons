// forge/hand/brutal/layers.mjs: three stacked sheets in three colours
import { brutal, a, p, po } from '../../styles/_brutal-hand-1.mjs'

const L = (y, q) => p(po(`12 ${y - 4.8} 21.4 ${y} 12 ${y + 4.8} 2.6 ${y}`, 1.4), q, 1.4)

export default function render() {
  return brutal('VTY', [a(L(16.2, 'Y'), L(12, 'T')), L(7.8, 'V')])
}
