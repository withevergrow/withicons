// forge/hand/brutal/power.mjs: the power sign on a red push button
import { brutal, p, t, ci } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('RW', [p(ci(12, 12, 9.4), 'R'), t('M8.6 8.4A5 5 0 1 0 15.4 8.4M12 6V11.6', 'W', 1.6, 1)])
}
