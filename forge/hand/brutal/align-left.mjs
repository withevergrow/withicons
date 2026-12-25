// forge/hand/brutal/align-left.mjs: four bars, two lengths
import { brutal, t } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('BT', [t('M4 4H20M4 14.6H20', 'B', 2.1, 1.1), t('M4 9.3H14M4 19.9H14', 'T', 2.1, 1.1)])
}
