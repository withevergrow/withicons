// forge/hand/brutal/door-open.mjs — a panelled door swung out of its frame, blue light in the opening, brass knob
import { P, I, draw, box, ell, poly } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('K', box(4.6, 2.2, 14.8, 19, 1.2)),
    P('T', box(7.4, 5, 9.2, 16.2, 0.2), { inner: true }),
    I('M2 21.2H22', { w: 1.5, sil: true }),
    P('N', poly([[7.4, 5], [14, 7.2], [14, 22.4], [7.4, 21.2]], 0.35), {  cls: 'wm-a', in: [
      I('M9.4 8.4L12 9.2V13L9.4 12.6ZM9.4 15.4L12 15.8V19.6L9.4 19.2Z', { w: 0.95 })] }),
    P('Y', ell(12.4, 14.5, 0.95), { w: 0.9, inner: true, cls: 'wm-a' }),
  ], { order: 'NTY', y: -0.2 })
}
