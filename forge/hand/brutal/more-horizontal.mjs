// forge/hand/brutal/more-horizontal.mjs: three big beads instead of pin-prick dots
import { brutal, p, ci } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('B', [4.2, 12, 19.8].map(x => p(ci(x, 12, 2.6), 'B', 1.4)))
}
