// forge/hand/brutal/align-center.mjs: four bars, two lengths
import { brutal, t } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('BT', [t('M4 4H20M4 14.6H20', 'B', 2.1, 1.1), t('M7.4 9.3H16.6M7.4 19.9H16.6', 'T', 2.1, 1.1)])
}
