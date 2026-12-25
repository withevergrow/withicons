// forge/hand/brutal/tv.mjs: a retro set with antenna, screen and two knobs
import { brutal, a, p, t, l, ci, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('OTKY', [a(t('M8.4 2.8L12 6.8L15.6 2.8', 'K', 1.3, 1.1)), p(rr(2.6, 6.8, 18.8, 13, 2), 'O'), p(rr(4.9, 9.1, 10.4, 8.4, 1.4), 'T', 1.2), l('M7.4 12.6L9 11', 1, 'W'), p(ci(18.2, 11, 1.1), 'Y', 1), p(ci(18.2, 15, 1.1), 'Y', 1)])
}
