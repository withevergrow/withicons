// forge/hand/brutal/truck.mjs: a delivery van: cargo box, cab window, two hubbed wheels
import { brutal, p, l, ci, po, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('RTYK', [p(po('13.4 7.6 17.6 7.6 21.4 12.2 21.4 18 13.4 18', [0, 1.2, 0.8, 1.2, 0]), 'Y'), p(po('15.6 9.6 17 9.6 19.2 12.6 15.6 12.6', 0.3), 'T', 1.2), p(rr(2.6, 4.4, 11.6, 13.6, 1.6), 'R'), l('M5.6 8H9.6M5.6 11H8', 1.3), p(ci(7.2, 18.4, 2.4), 'K', 1.7), p(ci(17, 18.4, 2.4), 'K', 1.7)])
}
