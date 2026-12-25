// forge/hand/brutal/building.mjs: an office block with lit windows, door and a side wing
import { brutal, p, l, map, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('TBYN', [p(rr(13.6, 9, 7, 12, 1), 'B'), p(rr(3.8, 2.8, 11.4, 18.2, 1.2), 'T'), ...[5.9, 9.9].flatMap((x, i) => [5.6, 9.4, 13.2].map((y, j) => p(rr(x, y, 3, 1.9, 0.2), (i + j) % 2 ? 'W' : 'Y', 1))), l('M18 12.6V13.8M18 16.6V17.8', 1.3), p(rr(7.9, 17.2, 3.2, 3.8, 0), 'N', 1.2)])
}
