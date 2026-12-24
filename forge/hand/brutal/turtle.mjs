// forge/hand/brutal/turtle.mjs — a tortoise walking right: domed patterned shell, green head, feet and tail
import { P, C, I, draw, box, ell } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('G', 'M4.2 15.6L1.9 17.4C2.8 18.6 4.8 18.4 6 17.2Z', { w: 1.2 }),
    P('G', 'M12.8 16.4C15.4 16 16.2 13.6 16.2 10.6A3 3 0 0 1 22.2 10.2C22.2 13 20.6 13 19.6 15C18.6 17 16.4 18 13.6 18Z'),
    P('G', box(3.8, 15, 4.2, 6.2, 1.2)), P('G', box(11, 15, 4.2, 6.2, 1.2)),
    P('N', 'M2.2 15C2.2 9 5.2 4.6 9.4 4.6C13.6 4.6 16.6 9 16.6 15Z', { w: 1.5, in: [C('O', 'M9.4 7L12 8.6V11.8L9.4 13.2L6.8 11.8V8.6Z'), I('M9.4 7L12 8.6V11.8L9.4 13.2L6.8 11.8V8.6ZM9.4 4.6V7M6.8 8.6L4.4 7.4M12 8.6L14.4 7.4M6.8 11.8L4.8 14.6M12 11.8L14 14.6', { w: 1.05 })] }),
    P('O', box(1.9, 13.8, 15.4, 3, 1.4), { w: 1.3 }),
    I(ell(19.8, 10, 0.9), { f: 1 }),
  ], { order: 'GNO' })
}
