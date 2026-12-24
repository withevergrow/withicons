// forge/hand/brutal/list-ordered.mjs: numbered beads one, two, three beside their lines
import { brutal, a, p, t, l, ci } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('VYPT', [a(p(ci(5.4, 4.9, 2.9), 'Y', 1.2), p(ci(5.4, 12, 2.9), 'P', 1.2), p(ci(5.4, 19.1, 2.9), 'T', 1.2), l('M4.7 4.1L5.6 3.4V6.4M4.4 11.2C4.6 10 6.4 10.1 6.4 11.2C6.4 12 5 12.6 4.4 13.5H6.5M4.5 17.6H6.3L5.3 18.9C6.8 18.9 6.7 20.6 5.4 20.6C5 20.6 4.6 20.5 4.4 20.2', 0.9)), t('M13 4.9H20.4M13 12H20.4M13 19.1H20.4', 'V', 2.1, 1.15)])
}
