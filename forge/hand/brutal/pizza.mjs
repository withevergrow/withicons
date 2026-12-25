// forge/hand/brutal/pizza.mjs — a pepperoni slice: puffy crust, molten cheese drips, three pepperoni and basil
import { P, C, I, draw, ell, turn } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('Y', 'M3.6 6.6H20.4L16.6 13.4V15.4A1.3 1.3 0 0 1 14 15.4L12.8 21.1C12.6 22 11.4 22 11.1 21.1L9.4 17.6V18.4A1.3 1.3 0 0 1 6.8 18.4V12.6Z', { in: [
      P('R', ell(8.6, 9.7, 2.15), { w: 1.1, inner: true }), P('R', ell(15, 10.7, 2), { w: 1.1, inner: true }), P('R', ell(11.6, 15.2, 1.8), { w: 1.1, inner: true }),
      C('G', turn(ell(12, 11.8, 1.2, 0.6), -40, 12, 11.8))] }),
    P('N', 'M2.2 5.6C2.2 4.4 3 3.6 4.2 3.3C9.2 2 14.8 2 19.8 3.3C21 3.6 21.8 4.4 21.8 5.6C21.8 7.2 20.6 8 19 7.6C14.4 6.6 9.6 6.6 5 7.6C3.4 8 2.2 7.2 2.2 5.6Z', { in: [I('M7 4.7L8.2 4.5M12.6 4.2H14.2', { w: 1 })] }),
  ], { order: 'YRN' })
}
