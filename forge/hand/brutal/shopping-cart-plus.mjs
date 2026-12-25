// forge/hand/brutal/shopping-cart-plus.mjs — a shopping cart with a plus on the basket and proper wheels
import { P, T, I, draw, ell, poly } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    T('K', 'M2.3 3.6H3.8A1.6 1.6 0 0 1 5.4 4.9L7.6 16A1.6 1.6 0 0 0 9.2 17.3H18.6', { t: 2.8 }),
    P('O', poly([[5.2, 5.8], [21.8, 5.8], [20, 14.6], [6.9, 14.6]], 1), { w: 1.5 }),
    P('T', ell(9.4, 20, 1.9), { w: 1.3 }), P('T', ell(17.6, 20, 1.9), { w: 1.3 }),
    I('M13.5 7.7V12.7M11 10.2H16', { w: 1.7, cls: 'wm-s' }),
  ], { order: 'OKT' })
}
