// forge/hand/brutal/shopping-cart-x.mjs — a loaded trolley cancelled with a cross
import { art, ci, pg, P, T, L, S } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.45, [
  T('K', 'M2.8 3.6 H4 Q5.2 3.6 5.5 4.8 L8 16.2 H18.8', 2.3, { w: 1.2 }),
  P('O', pg('5.6,5.8 21.4,5.8 19.2,14.6 7.6,14.6', 1.2)),
  S(L('M11.3 8 L15.7 12.4 M15.7 8 L11.3 12.4', 1.5)),
  P('R', [ci(9.2, 19.8, 2.1), ci(17.4, 19.8, 2.1)]),
], 'OKR')
