// forge/hand/brutal/underline.mjs: U over its own bar
import { brutal, t } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('PB', [t('M6.6 3.6V9.4C6.6 12.8 8.8 14.8 12 14.8C15.2 14.8 17.4 12.8 17.4 9.4V3.6', 'P', 2.5), t('M4.4 20H19.6', 'B', 2.3)])
}
