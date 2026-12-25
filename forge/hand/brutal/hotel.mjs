// forge/hand/brutal/hotel.mjs — a hotel front: red rooftop sign with an H, lit windows, awning over the door
import { P, I, draw, box } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('R', box(6.2, 1.9, 11.6, 6, 1)),
    I('M10.2 3.6V6.1M13.8 3.6V6.1M10.2 4.85H13.8', { w: 1.2 }),
    P('C', box(3.4, 7.4, 17.2, 13.8, 0.8)),
    I('M2.2 21.2H21.8', { w: 1.5, sil: true }),
    P('T', box(5.6, 9.6, 3.1, 3.4, 0.3), { w: 1, inner: true }), P('T', box(10.45, 9.6, 3.1, 3.4, 0.3), { w: 1, inner: true }), P('T', box(15.3, 9.6, 3.1, 3.4, 0.3), { w: 1, inner: true }),
    P('N', box(8.8, 17.2, 6.4, 4, 0), { w: 1.1, inner: true, cls: 'wm-a', in: [I('M12 17V21', { w: 1 })] }),
    P('Y', 'M8.6 14.8H15.4L16.8 17.6H7.2Z', { w: 1.1, inner: true, in: [I('M10.6 14.8L10.2 17.6M13.4 14.8L13.8 17.6', { w: 0.9 })] }),
  ], { order: 'CRTNY' })
}
