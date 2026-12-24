// forge/hand/brutal/calculator.mjs: display and chunky keys, one orange equals bar
import { brutal, a, p, map, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('KGWO', [p(rr(4.2, 2.6, 15.6, 18.8, 2.2), 'K'), p(rr(6.8, 5.2, 10.4, 3.8, 0.6), 'G', 1.2), a(...[6.7, 10.7].flatMap(x => [11.5, 15.7].map(y => p(rr(x, y, 2.6, 2.8, 0.6), 'W', 1.1))), p(rr(14.7, 11.5, 2.6, 7, 0.6), 'O', 1.1))])
}
