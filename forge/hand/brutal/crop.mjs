// forge/hand/brutal/crop.mjs: two interlocked L rulers over a picture area
import { brutal, t, c, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('VPL', [c(rr(7.4, 7.4, 9.2, 9.2, 0), 'L'), t('M7 3V17H21', 'V', 2.2, 1.2), t('M3 7H17V21', 'P', 2.2, 1.2)])
}
