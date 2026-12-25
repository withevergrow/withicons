// forge/hand/brutal/wallet-minimal.mjs — a closed wallet: stitched leather, strap and a gold snap
import { art, ci, rr, P, I, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.55, [
  P('N', rr(2.8, 4.8, 18, 15.2, 2.4)),
  F('C', [['M5.6 7.6 H17.8 M5.6 17.2 H17.8', 0.8]]),
  P('Y', 'M15.4 9.4 H21.8 V15.4 H15.4 A3 3 0 0 1 15.4 9.4 Z'),
  I(ci(16.2, 12.4, 1.05)),
], 'NYC')
