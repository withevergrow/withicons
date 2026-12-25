// forge/hand/brutal/hand-heart.mjs — an open palm in a blue sleeve offering a red heart
import { P, C, I, draw, box, ell } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('R', 'M13.6 12.4C10.6 10.4 8.6 8.6 8.6 6.2C8.6 2.6 12.4 1.8 13.6 4.4C14.8 1.8 18.6 2.6 18.6 6.2C18.6 8.6 16.6 10.4 13.6 12.4Z', { w: 1.45, cls: 'wm-a', in: [C('W', ell(10.9, 5.6, 0.7, 0.9))] }),
    P('F', 'M6 14H9.4C11 14 12 15.2 13.6 15.2H15.4C16.8 15.2 17.5 16 17.4 17L20 14.9C21.4 13.9 22.8 15.5 21.8 16.7L18.2 20.4C17.4 21.2 16.4 21.6 15.2 21.6H6Z', { in: [I('M12.2 18.3H15.6C16.7 18.3 17.4 17.8 17.4 17', { w: 1.2 })] }),
    P('B', box(2, 12.8, 4.4, 9.4, 1.1)),
  ], { order: 'FRB' })
}
