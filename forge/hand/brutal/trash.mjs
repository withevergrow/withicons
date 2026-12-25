// forge/hand/brutal/trash.mjs: a ribbed bin with a proper lid and handle
import { brutal, p, l, po, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('TK', [p(po('5.4 7 18.6 7 17.5 21.2 6.5 21.2', [0, 0, 1.8, 1.8]), 'T'), l('M10 11V17.4M14 11V17.4', 1.4), p(po('9 6 9 3 15 3 15 6', [0, 1.2, 1.2, 0]), 'K', 1.4), p(rr(3.2, 5.2, 17.6, 3.2, 1.2), 'K')])
}
