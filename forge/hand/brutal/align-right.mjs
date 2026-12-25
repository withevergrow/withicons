// forge/hand/brutal/align-right.mjs: four bars, two lengths
import { brutal, t } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('BT', [t('M4 4H20M4 14.6H20', 'B', 2.1, 1.1), t('M10 9.3H20M10 19.9H20', 'T', 2.1, 1.1)])
}
