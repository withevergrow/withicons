// forge/hand/brutal/camera.mjs: a two-tone body with a big lens, flash and shutter button
import { brutal, a, p, l, c, ci, po, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('KVTR', [p(rr(4.8, 4.4, 3.8, 4, 0.8), 'R', 1.4), p(po('2.6 7 8 7 9.6 4 15.4 4 17 7 21.4 7 21.4 20 2.6 20', [1.8, 0.6, 0.8, 0.8, 0.6, 1.8, 1.8, 1.8]), 'K'), a(p(ci(12.4, 13.4, 4.7), 'V', 1.4), p(ci(12.4, 13.4, 2.5), 'T', 1.2), l('M11.5 12.9A1 1 0 0 1 12.2 12.3', 0.8, 'W')), c(ci(18.6, 9.9, 0.9), 'I')])
}
