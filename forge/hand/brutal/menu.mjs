// forge/hand/brutal/menu.mjs: three thick bars with air between them
import { brutal, t } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('B', [t('M4 5.2H20M4 12H20M4 18.8H20', 'B', 2.5, 1.2)])
}
