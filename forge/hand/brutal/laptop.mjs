// forge/hand/brutal/laptop.mjs: an open laptop with a bright screen and a wide base
import { brutal, p, l, po, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('KB', [p(rr(4.4, 4, 15.2, 12.4, 1.8), 'K'), p(rr(6.8, 6.4, 10.4, 7.6, 0.6), 'B', 1.2), p(po('2.2 16 21.8 16 21.8 17.4 20 20 4 20 2.2 17.4', [0.6, 0.6, 0.8, 1, 1, 0.8]), 'K'), l('M9.8 17.4H14.2', 1.1)])
}
