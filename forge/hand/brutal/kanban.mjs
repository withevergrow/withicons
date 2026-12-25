// forge/hand/brutal/kanban.mjs: a board with three columns of coloured cards
import { brutal, a, p, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('TYPGW', [p(rr(2.6, 2.6, 18.8, 18.8, 2.2), 'T'), a(...[[5, 5.4, 4.6, 'Y'], [5, 11.6, 6.4, 'W'], [10.2, 5.4, 6.4, 'P'], [15.4, 5.4, 4.6, 'W'], [15.4, 11.6, 3.6, 'G']].map(([x, y, h, q]) => p(rr(x, y, 3.6, h, 0.6), q, 1.1)))])
}
