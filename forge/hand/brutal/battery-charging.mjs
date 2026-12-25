// forge/hand/brutal/battery-charging.mjs: a green cell with a bolt across it
import { brutal, p, c, s, po, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('GYKW', [p(rr(17, 9, 5, 6, 1.2), 'K', 1.4), p(rr(2.4, 6, 16.4, 12, 2.2), 'W'), c(rr(4.1, 7.7, 9.6, 8.6, 0.8), 'G'), s(p(po('12.6 3 6.2 13 10.2 13 8.8 21 15.4 10.8 11.3 10.8', 0.5), 'Y', 1.4))])
}
