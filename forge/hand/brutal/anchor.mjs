// forge/hand/brutal/anchor.mjs: a ring, stock, shank and two pointed flukes
import { brutal, p, t, ci, po } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('BY', [t('M12 8V20M7.8 10H16.2', 'B', 2.1, 1.2), t('M4 14.4C4.8 18.2 7.8 20 12 20C16.2 20 19.2 18.2 20 14.4', 'B', 2.1, 1.2), p(po('3.9 10.8 7.2 15.4 1.9 16.2', 0.6), 'B', 1.2), p(po('20.1 10.8 22.1 16.2 16.8 15.4', 0.6), 'B', 1.2), t(ci(12, 5, 2), 'Y', 1.6, 1.15)])
}
