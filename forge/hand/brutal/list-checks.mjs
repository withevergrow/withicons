// forge/hand/brutal/list-checks.mjs: two ticks and an open box, each beside its line
import { brutal, a, p, t, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('GVTY', [a(t('M3.4 5L5.4 7L9 3.2M3.4 18.6L5.4 20.6L9 16.8', 'G', 1.7, 1.1)), p(rr(3.5, 9.5, 4.8, 4.8, 1), 'Y', 1.3), t('M14 5.2H20.4M14 12H20.4M14 18.8H20.4', 'V', 2.1, 1.15)])
}
