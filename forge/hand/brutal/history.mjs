// forge/hand/brutal/history.mjs: a clock face with an arrow winding back round it
import { brutal, p, t, l, s, ci } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('WB', [p(ci(12.6, 12, 8.8), 'W'), l('M12.6 7.2V12.2L16 14.2', 1.6), s(t('M3.6 4.4V9.6H8.8', 'B', 2.1, 1.2))])
}
