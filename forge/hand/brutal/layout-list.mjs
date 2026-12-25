// forge/hand/brutal/layout-list.mjs: two thumbnails with their text lines
import { brutal, a, p, t, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('YPBT', [p(rr(2.8, 3.2, 7.4, 7.2, 1.4), 'Y'), p(rr(2.8, 13.8, 7.4, 7.2, 1.4), 'P'), a(t('M15 4.6H20.4M15 15.2H20.4', 'B', 1.9, 1.1), t('M15 9H17.6M15 19.6H17.6', 'T', 1.9, 1.1))])
}
