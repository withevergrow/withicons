// forge/hand/brutal/donut.mjs — an iced ring doughnut: pink glaze dripping over the dough, coloured sprinkles
import { P, C, draw, box, ell, turn } from '../../styles/_brutal-hand-2.mjs'
const S = [[7.2, 7.4, 40, 'Y'], [12.4, 5.2, -20, 'T'], [17, 8, 60, 'W'], [17.8, 13, 10, 'Y'], [5.6, 12.6, -60, 'W'], [8.4, 16.4, 20, 'T'], [14.8, 17, -40, 'Y']]
export default function render() {
  return draw([
    P('N', ell(12, 12, 9.7), { w: 1.55 }),
    P('P', 'M12 3.6C17 3.6 20.4 7 20.4 11.6C20.4 13.2 19.8 14.8 18.6 14.8C17.4 14.8 17.2 16.2 17 17.4C16.8 18.9 14.8 19.2 14 17.8C13.4 16.8 12.2 17 11.8 18C11.2 19.8 8.8 20 8 18.2C7.6 17.2 7.4 16 6.2 15.8C4.4 15.6 3.6 13.8 3.6 11.8C3.6 7 7 3.6 12 3.6Z', { w: 1.2, inner: true, cls: 'wm-a' }),
    P('W', ell(12, 11.8, 2.8), { w: 1.4, inner: true }),
    S.map(([x, y, a, c]) => C(c, turn(box(x - 1.05, y - 0.5, 2.1, 1, 0.5), a, x, y), { cls: 'wm-a' })),
  ], { order: 'PNYT' })
}
