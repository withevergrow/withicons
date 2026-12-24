// forge/hand/brutal/link.mjs: two chunky chain links, one through the other
import { brutal, t } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('VT', [t('M10 14A4.2 4.2 0 0 0 16 14L19.2 10.8A4.2 4.2 0 0 0 13.2 4.8L11.6 6.4', 'V', 1.9, 1.2), t('M14 10A4.2 4.2 0 0 0 8 10L4.8 13.2A4.2 4.2 0 0 0 10.8 19.2L12.4 17.6', 'T', 1.9, 1.2)])
}
