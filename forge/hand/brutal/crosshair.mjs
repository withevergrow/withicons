// forge/hand/brutal/crosshair.mjs: a scope ring with four ticks and a red centre
import { brutal, a, p, t, ci } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('BWR', [p(ci(12, 12, 8), 'B'), p(ci(12, 12, 4.7), 'W', 1.3), t('M12 2.8V6.4M12 17.6V21.2M2.8 12H6.4M17.6 12H21.2', 'B', 1.9, 1.2), a(p(ci(12, 12, 1.7), 'R', 1.2))])
}
