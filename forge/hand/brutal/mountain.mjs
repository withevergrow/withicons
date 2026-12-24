// forge/hand/brutal/mountain.mjs: two peaks with snow caps and a sun
import { brutal, p, l, c, ci, po } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('VWBY', [p(ci(18.6, 5.6, 2.2), 'Y', 1.4), p(po('11.6 20.2 17 10.4 22 20.2', [0.8, 0.8, 0.8]), 'B'), p(po('2.2 20.2 9.6 4 17 20.2', [0.9, 0.9, 0.9]), 'V'), c(po('9.6 4.8 13 12.2 11.2 11 9.6 12.8 8 11 6.2 12.2', [0.4, 0, 0, 0, 0, 0]), 'W'), l('M6.2 12.2L8 11L9.6 12.8L11.2 11L13 12.2', 1.2)])
}
