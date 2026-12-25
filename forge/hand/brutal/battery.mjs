// forge/hand/brutal/battery.mjs: a cell with three green charge bars
import { brutal, a, p, map, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('KWG', [p(rr(17, 9, 5, 6, 1.2), 'K', 1.4), p(rr(2.4, 6, 16.4, 12, 2.2), 'W'), a(...[4.9, 9.1, 13.3].map(x => p(rr(x, 8.6, 2.9, 6.8, 0.6), 'G', 1.2)))])
}
