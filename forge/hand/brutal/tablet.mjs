// forge/hand/brutal/tablet.mjs: a wide tablet with app tiles on its screen
import { brutal, p, l, c, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('KBYPG', [p(rr(3.6, 2.4, 16.8, 19.2, 2.4), 'K'), p(rr(5.8, 4.6, 12.4, 13.2, 0.6), 'B', 1.2), ...[[7.9, 6.8, 'Y'], [12.7, 6.8, 'P'], [7.9, 11.8, 'G'], [12.7, 11.8, 'W']].map(([x, y, q]) => c(rr(x, y, 3.4, 3.6, 0.7), q)), l('M11 19.7H13', 1.1)])
}
