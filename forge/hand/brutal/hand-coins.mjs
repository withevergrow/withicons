// forge/hand/brutal/hand-coins.mjs — an open palm in a blue sleeve holding a stack of gold coins
import { P, I, draw, box, ell } from '../../styles/_brutal-hand-2.mjs'
const coin = y => [P('Y', `M8.8 ${y}V${y + 2.2}A5 2.1 0 0 0 18.8 ${y + 2.2}V${y}Z`, { cls: 'wm-a' }), P('Y', ell(13.8, y, 5, 2.1), { cls: 'wm-a' })]
export default function render() {
  return draw([
    P('F', 'M6 13.8H9.4C11 13.8 12 15 13.6 15H15.4C16.8 15 17.5 15.8 17.4 16.8L20 14.7C21.4 13.7 22.8 15.3 21.8 16.5L18.2 20.2C17.4 21 16.4 21.4 15.2 21.4H6Z', { in: [I('M12.2 18.1H15.6C16.7 18.1 17.4 17.6 17.4 16.8', { w: 1.2 })] }),
    P('B', box(2, 12.6, 4.4, 9.6, 1.1)),
    coin(9.2), coin(6.6), coin(4),
  ], { w: 1.3, order: 'FYB' })
}
