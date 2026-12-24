// forge/hand/brutal/wifi-off.mjs: wifi waves under one red slash
import { brutal, p, t, ci, slash } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('BR', [t('M2.8 9.8C8 4.8 16 4.8 21.2 9.8M6.4 14C9.6 11 14.4 11 17.6 14', 'B', 2.2, 1.2), p(ci(12, 18.6, 1.9), 'B', 1.3), slash('M4 3.4L20.4 20.4')])
}
