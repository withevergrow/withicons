// forge/hand/brutal/drag-handle.mjs: six big beads instead of pin-prick dots
import { brutal, p, ci } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('V', [8, 16].flatMap(x => [4.6, 12, 19.4].map(y => p(ci(x, y, 2.3), 'V', 1.4))))
}
