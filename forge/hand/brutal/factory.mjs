// forge/hand/brutal/factory.mjs — a sawtooth-roof factory with a striped chimney, smoke and lit windows
import { P, C, I, draw, box, poly } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('W', 'M9.2 5.8A1.9 1.9 0 0 1 9.4 2.2A2.6 2.6 0 0 1 14 2.6A1.7 1.7 0 0 1 14.6 5.8Z', { w: 1.2, cls: 'wm-a' }),
    P('K', poly([[16, 20], [16.5, 4.6], [20.3, 4.6], [20.9, 20]], 0.4), { in: [C('R', 'M16.2 7.2H20.6L20.8 10.2H16.1Z'), I('M16 7.2H20.6M16 10.2H20.8', { w: 1 })] }),
    P('O', poly([[2.6, 21.2], [2.6, 12.2], [8, 8.4], [8, 12.2], [13.4, 8.4], [13.4, 12.2], [21.4, 12.2], [21.4, 21.2]], 0.5)),
    P('Y', box(5, 15, 3, 2.8, 0.4), { w: 1.1, inner: true }), P('Y', box(10.5, 15, 3, 2.8, 0.4), { w: 1.1, inner: true }), P('Y', box(16, 15, 3, 2.8, 0.4), { w: 1.1, inner: true }),
  ], { order: 'OYKR', y: 0.4 })
}
