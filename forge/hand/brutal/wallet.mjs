// forge/hand/brutal/wallet.mjs: a leather wallet with cash inside, stitched flap and snap
import { brutal, a, p, l, ci, po, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('NGY', [p(rr(5, 3.4, 13, 8, 1), 'G', 1.4), l('M8 5.8H15', 1.1), p(rr(2.8, 7, 17.4, 14, 2.2), 'N'), a(p(po('14.6 11.4 21.4 11.4 21.4 16.6 14.6 16.6', [2.4, 0.8, 0.8, 2.4]), 'O', 1.4), p(ci(17.2, 14, 0.9), 'Y', 1))])
}
