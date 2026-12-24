// forge/hand/brutal/copy-plus.mjs — two stacked sheets, the front one takes a plus
import { art, rr, P, L, S } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.5, [
  P('W', rr(3, 3, 12.6, 12.6, 2.2)),
  P('T', rr(8.4, 8.4, 12.8, 12.8, 2.2)),
  S(L('M14.8 11.4 V18.2 M11.4 14.8 H18.2', 1.6)),
], 'TWG')
